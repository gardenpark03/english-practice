'use strict';
// 듣기 단계 정하기: 레벨 테스트와 직접 고르기
const LevelScreens = (() => {
  const { levels, samples, items } = LEVEL_DATA;
  const { createTest, afterVideo, MIN, MAX, ASK_MAX, UP_AFTER, DOWN_AFTER } = Level;
  const { esc, play, button, link } = App;
  const info = n => levels[n - 1];
  const stairs = n => `<span class="stairs" aria-hidden="true">${levels.map(({ level }) =>
    `<i class="${level <= n ? 'on' : ''}" style="height:${level * 20}%"></i>`).join('')}</span>`;
  const english = item => item.lines.map(([, t]) => {
    const at = t.indexOf(item.key);
    return at < 0 ? esc(t) : `${esc(t.slice(0, at))}<mark>${esc(item.key)}</mark>${esc(t.slice(at + item.key.length))}`;
  }).join('<br>');

  // ---------- 직접 고르기 ----------
  App.add('pick', {
    leave: Sound.stop,
    view() {
      const now = Store.level();
      return `<h1 tabindex="-1">들어 보고 고르세요</h1>
        <p class="sub lead">거의 다 알아들은 단계 가운데 가장 높은 것을 고르면 돼요. 헷갈리면 낮은 쪽이 좋아요.</p>
        <section class="card levels">${levels.map(l => {
          const s = samples.find(x => x.level === l.level), mine = now && now.level === l.level;
          return `<div class="level ${mine ? 'mine' : ''}">${play(s.id)}
            <div><h2>${l.level}단계, ${esc(l.name)}</h2><p class="sub">${esc(l.about)}</p></div>
            <button class="btn ${mine ? 'main' : ''}" data-do="choose" data-level="${l.level}" aria-label="${l.level}단계 ${mine ? '지금 단계' : '고르기'}">${mine ? '지금 단계' : '고르기'}</button>
            <details><summary>무슨 말이었는지 보기</summary><p lang="en">${esc(s.lines[0][1])}</p><p class="sub">${esc(s.ko)}</p></details></div>`;
        }).join('')}</section>`;
    },
    on: {
      choose(b) { Store.add('level', { level: Number(b.dataset.level), from: 'self', run: null }); App.show('home'); }
    }
  });

  // ---------- 레벨 테스트 ----------
  let test = null;   // { run, item, order, heard, again, trouble, chosen }
  let result = null; // 방금 끝난 테스트

  function shuffled(n) {
    const a = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function ask() {
    const item = test.run.next();
    if (!item) {
      result = test.run.result();
      Store.add('level', { level: result.level, from: 'test', run: null });
      return App.show('result', 'replaceState');
    }
    Object.assign(test, { item, order: item.fixed ? [0, 1, 2, 3] : shuffled(4), heard: false, again: false, trouble: null, chosen: null });
    App.render(true);
    listen();
  }
  async function listen() {
    const { item } = test;
    const how = await Sound.play(item.id);
    if (!test || test.item !== item || test.heard || how === 'stopped') return;
    if (how === 'ended') test.heard = true; else test.trouble = how;
    App.render(how === 'ended');
  }
  function answer(option) {
    if (!test || !test.heard || test.chosen !== null) return;
    const mine = test;
    Sound.stop();
    mine.chosen = option;
    App.render();
    mine.run.answer(mine.item, option === mine.item.answer);
    setTimeout(() => { if (test === mine) ask(); }, 280);
  }

  App.add('test', {
    once: true,
    stage: () => test && test.heard ? 'rest' : 'listen',
    step: () => test && test.item && [test.run.count / ASK_MAX, `${test.run.count + 1} / 최대 ${ASK_MAX}`],
    enter() { test = { run: createTest(items) }; ask(); },
    leave() { test = null; Sound.stop(); },
    key(e) {
      if (/^[1-4]$/.test(e.key) && test.heard) { answer(test.order[e.key - 1]); return true; }
      if (e.key === '5') { answer(-1); return true; }
    },
    view() {
      if (!test || !test.item) return '';
      if (!test.heard) {
        const text = {
          blocked: '버튼을 누르면 영어가 나와요.',
          missing: '소리를 틀 수 없어요. 크롬이나 사파리에서 열어 주세요.'
        }[test.trouble] || '끝까지 들으면 문제가 나와요.';
        return `<section class="listen">${play(test.item.id, { to: 'listen' })}<h1 tabindex="-1" class="ko">잘 들어 보세요</h1><p class="sub" role="status">${text}</p></section>`;
      }
      return `<div class="question"><h1 tabindex="-1" class="ko">${esc(test.item.q)}</h1>
          <button class="btn" data-do="again" ${test.again ? 'disabled' : ''}>${test.again ? '두 번 들었어요' : '한 번 더 듣기'}</button></div>
        <div class="options">${test.order.map((o, i) => `<button class="option ${test.chosen === o ? 'chosen' : ''}" data-do="answer" data-option="${o}"><b aria-hidden="true">${i + 1}</b>${esc(test.item.options[o])}</button>`).join('')}
        <button class="option unsure ${test.chosen === -1 ? 'chosen' : ''}" data-do="answer" data-option="-1"><b aria-hidden="true">5</b>잘 모르겠어요</button></div>`;
    },
    on: {
      listen,
      again() { if (!test.again) { test.again = true; Sound.play(test.item.id); App.render(); } },
      answer(b) { answer(Number(b.dataset.option)); }
    }
  });

  App.add('result', {
    once: true,
    stage: 'listen',
    leave: Sound.stop,
    view() {
      const l = info(result.level);
      const missed = result.asked.filter(a => !a.correct).map(a => a.item);
      return `${stairs(result.level)}<h1 tabindex="-1">듣기 ${result.level}단계예요</h1>
        <p class="sub lead">${result.asked.length}문제 가운데 ${result.asked.length - missed.length}문제를 알아들었어요.</p>
        <section class="card"><h2>${esc(l.name)}</h2><p>${esc(l.about)}</p><p class="gap">이런 영상이 맞아요: ${esc(l.videos)}</p></section>
        <div class="row">${button('이 단계로 시작하기', 'go', { main: true, to: 'home' })}${link('직접 바꾸기', 'go', { to: 'pick' })}</div>
        <p class="sub note">문제 난이도를 아직 여러 사람으로 확인하지 못해서 한 단계쯤 다를 수 있어요. 영상을 본 뒤의 느낌으로 맞춰 가면 돼요.</p>
        ${missed.length ? `<section class="card gap"><h2>못 알아들은 문장</h2>${missed.map(i =>
          `<div class="missed">${play(i.id)}<div><p lang="en">${english(i)}</p><p class="sub">${esc(i.ko)}</p></div></div>`).join('')}</section>` : ''}`;
    }
  });

  // ---------- 영상을 보고 난 느낌으로 단계 맞추기 ----------
  // 단계를 고치고, 무엇이 달라졌는지 알려 주는 문장을 돌려준다. at 은 방금 듣거나 본 것의 단계다.
  // 내 단계보다 어려운 것을 못 알아들었거나 쉬운 것을 알아들은 것은 당연하므로 단계를 바꾸지 않는다
  function feel(kind, at = Store.level().level) {
    const now = Store.level();
    if (at > now.level && kind !== 'most') return '기록했어요. 내 단계보다 어려운 것이라 단계는 그대로예요.';
    if (at < now.level && kind === 'most') return '기록했어요. 내 단계보다 쉬운 것이라 단계는 그대로예요.';
    const next = afterVideo(now, kind);
    Store.add('level', { level: next.level, from: next.moved ? 'video' : now.from, run: next.run });
    if (next.moved > 0) return `${next.level}단계로 올렸어요.`;
    if (next.moved < 0) return `${next.level}단계로 내렸어요. 더 쉬운 영상부터 봐요.`;
    if (kind === 'most' && now.level === MAX) return '기록했어요. 이미 가장 높은 단계예요.';
    if (kind !== 'most' && now.level === MIN) return '기록했어요. 이미 가장 쉬운 단계예요.';
    if (kind === 'most') return `기록했어요. ‘거의 다’가 ${UP_AFTER - next.run.count}번 더 이어지면 한 단계 올려요.`;
    return `기록했어요. ‘절반쯤’이 ${DOWN_AFTER - next.run.count}번 더 이어지면 한 단계 내려요.`;
  }
  return { feel };
})();

'use strict';
// 퀴즈: 마이크 없이 고르기만 하는 것 셋. 어느 쪽이 자연스러운지(pair), 듣고 뜻 고르기(mean), 숫자 듣기(num).
// 틀린 것은 다음 판에 다시 나온다. 자료는 src/quiz.js 에 있고, 듣고 뜻 고르기는 표현 카드로 만든다
const Quiz = (() => {
  const { esc, play, button, link } = App;
  const P = Practice, ROUND = 10;
  const KINDS = {
    pair: { name: '어느 쪽이 자연스러울까요', pic: 'choose', about: '한국말을 그대로 옮기면 어색해지는 말을 골라내요.' },
    mean: { name: '듣고 뜻 고르기', pic: 'ears', about: '원어민이 하는 말을 듣고, 거기 든 표현의 뜻을 골라요.' },
    num: { name: '숫자 듣기', pic: 'num', about: '값, 시각, 날짜, 큰 수를 듣고 알아맞혀요.' }
  };
  const items = kind => ({ pair: QUIZ.pairs, num: QUIZ.nums, mean: CARDS.cards })[kind];
  const clip = (kind, x) => kind === 'mean' ? `cards/${x.id}-1-line` : `${kind}s/${x.id}`;
  function shuffle(list) {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  }

  // 문제마다 마지막에 맞혔는지
  function known(kind) {
    const out = {};
    for (const e of Store.events) if (e.t === 'quiz' && e.kind === kind) out[e.item] = { ok: e.ok, last: e.at };
    return out;
  }
  // 한 판에 낼 문제. 틀렸던 것 셋까지 → 안 풀어 본 것 → 푼 지 오래된 것
  function round(kind) {
    const k = known(kind), all = P.order(items(kind), Store.topics()), fresh = all.filter(x => !k[x.id]);
    const old = all.filter(x => k[x.id]).sort((a, b) => k[a.id].last - k[b.id].last), wrong = old.filter(x => !k[x.id].ok).slice(0, 3);
    return shuffle([...new Set([...wrong, ...P.turn(fresh, fresh.length === all.length ? P.dayOf(Date.now()) * 7 : 0), ...old])].slice(0, ROUND));
  }
  // 고를 것. [글, 맞는 답인지]
  function choices(kind, x) {
    if (kind === 'pair') return shuffle([[x.good, true], [x.bad, false]]);
    if (kind === 'num') return shuffle([[x.show, true], ...x.not.map(n => [n, false])]);
    const near = CARDS.cards.filter(c => c !== x && c.ko !== x.ko && (x.topic ? c.topic === x.topic : c.kind === x.kind));
    return shuffle([[x.ko, true], ...shuffle(near).slice(0, 3).map(c => [c.ko, false])]);
  }

  // ---------- 고르기 ----------
  const today = () => P.turn(Object.keys(KINDS), P.dayOf(Date.now()))[0];
  const score = kind => { const k = Object.values(known(kind)); return k.length ? `${items(kind).length}문제 가운데 ${k.length}문제를 풀고 ${k.filter(x => x.ok).length}문제를 맞혔어요.` : `${items(kind).length}문제가 있어요.`; };
  function view() {
    const now = today(), t = KINDS[now];
    return `<div class="hub">${App.tile('listen', t.name, `${t.about} 한 판은 ${ROUND}문제예요.`, '한 판 풀기', 'quiz', { pic: t.pic, kind: now })}
        <div class="ways one">${Object.entries(KINDS).map(([k, x]) => App.way(x.pic, x.name, `${x.about} ${score(k)}`, 'quiz', { kind: k })).join('')}</div></div>
      <p class="sub foot">틀린 문제는 다음 판에 다시 나와요. ‘듣고 뜻 고르기’에는 원어민이 실제로 쓰는지 확인한 표현만 나와요. 어색한 쪽은 한국 사람이 자주 하는 실수를 AI가 고른 것이에요.</p>`;
  }

  // ---------- 풀기 ----------
  // q: { kind, list, i, step, all, chosen, wrong, trouble }. step: hear 듣기 → ask 고르기 → look 답 보기 → end
  let q = null;
  const item = () => q.list[q.i];
  function start(kind) {
    q = { kind, list: round(kind), i: -1, wrong: [] };
    if (App.screen === 'quiz') next(); else App.show('quiz');
  }
  function next() {
    Sound.stop();
    q.i++;
    if (q.i >= q.list.length) { q.step = 'end'; return App.render(true); }
    Object.assign(q, { step: q.kind === 'pair' ? 'ask' : 'hear', all: choices(q.kind, item()), chosen: null, trouble: null });
    App.render(true);
    if (q.step === 'hear') listen();
  }
  async function listen() {
    const mine = item();
    q.trouble = null;
    const how = await Sound.play(clip(q.kind, mine));
    if (!q || item() !== mine || q.step !== 'hear' || how === 'stopped') return;
    if (how === 'ended') { q.step = 'ask'; time(); } else q.trouble = how;
    App.render(how === 'ended');
  }
  // 들은 시간은 듣기에 더한다
  const time = () => { const sec = Math.round(Sound.player.duration); if (sec > 0) Store.add('ears', { quiz: q.kind, sec }); };
  function answer(n) {
    if (!q || q.step !== 'ask') return;
    const ok = n >= 0 && q.all[n][1];
    Object.assign(q, { chosen: n, step: 'look', ok });
    if (!ok) q.wrong.push(item());
    Store.add('quiz', { kind: q.kind, item: item().id, ok });
    App.render(true);
    Sound.play(clip(q.kind, item())); // 맞는 말을 소리로 한 번 더 듣는다
  }

  const best = (x, text) => `<section class="card best"><p class="sub">${q.kind === 'pair' ? '자연스러운 말' : '방금 들은 말'}</p><div class="pair"><p lang="en" class="line">${text}</p>${play(clip(q.kind, x))}</div>`;
  const VIEWS = {
    hear: () => `<section class="listen">${play(clip(q.kind, item()), { to: 'listen' })}<h1 tabindex="-1" class="ko">잘 들어 보세요</h1><p class="sub" role="status">${{ blocked: '단추를 누르면 영어가 나와요.', missing: '소리를 불러오지 못했어요. 다시 눌러 주세요.' }[q.trouble] || (q.kind === 'num' ? '숫자를 놓치지 말고 들어 보세요.' : '끝까지 들으면 문제가 나와요.')}</p></section>`,
    ask() {
      const x = item(), pair = q.kind === 'pair';
      return `${pair ? `<p class="sub">어느 쪽이 자연스러울까요?</p><h1 tabindex="-1" class="ko">${esc(x.ko)}</h1>`
        : `<div class="question"><h1 tabindex="-1" class="ko">${q.kind === 'num' ? esc(x.ask) : '방금 나온 말은 어떤 뜻일까요?'}</h1>${button('다시 듣기', 'again')}</div>`}
        <div class="options ${q.kind === 'num' ? 'big' : ''}">${q.all.map(([text], i) => `<button class="option" data-do="answer" data-n="${i}"><b aria-hidden="true">${i + 1}</b><span ${pair ? 'lang="en"' : ''}>${esc(text)}</span></button>`).join('')}
        <button class="option unsure" data-do="answer" data-n="-1"><b aria-hidden="true">${q.all.length + 1}</b>잘 모르겠어요</button></div>`;
    },
    look() {
      const x = item(), title = q.ok ? '맞았어요' : q.chosen < 0 ? '괜찮아요, 이렇게 말해요' : q.kind === 'pair' ? '이쪽이 더 자연스러워요' : '아쉬워요', mine = q.chosen >= 0 && !q.ok ? q.all[q.chosen][0] : '';
      const body = q.kind === 'pair' ? `<p class="sub">${esc(x.ko)}</p>${best(x, esc(x.good))}<p class="sub gap">${esc(x.why)}</p></section><section class="said"><p class="sub">어색하게 들리는 말</p><p lang="en" class="line odd">${esc(x.bad)}</p></section>`
        : q.kind === 'num' ? `<p class="sub">${esc(x.ko)}</p><p class="clock fit" style="--n:${x.show.length}">${esc(x.show)}</p>${mine ? `<p class="sub">내가 고른 답: ${esc(mine)}</p>` : ''}${best(x, esc(x.say))}${x.why ? `<p class="sub gap">${esc(x.why)}</p>` : ''}</section>`
        : `<p class="sub">${esc(x.scenes[0][0])}</p>${best(x, Speak.lit(x, x.scenes[0][2]))}<p class="key"><strong lang="en">${esc(x.key)}</strong> ${esc(x.ko)}</p><p class="sub">${esc(x.note)}</p></section>`;
      return `<h1 tabindex="-1" class="short">${title}</h1>${body}
        <div class="row">${button(q.i === q.list.length - 1 ? '결과 보기' : '다음 문제', 'next', { main: true })}</div>`;
    },
    end() {
      const n = q.list.length, good = n - q.wrong.length, other = Object.keys(KINDS)[(Object.keys(KINDS).indexOf(q.kind) + 1) % 3];
      const row = x => q.kind === 'pair' ? [x.good, x.ko] : q.kind === 'num' ? [x.say, x.show] : [x.scenes[0][2], x.ko];
      return `<h1 tabindex="-1">${n}문제 가운데 ${good}문제를 맞혔어요</h1>
        <p class="sub lead">${q.wrong.length ? '아래 문제는 다음 판에 다시 나와요. 지금 한 번 더 들어 보세요.' : '모두 맞혔어요. 다음 판에는 다른 문제가 나와요.'}</p>
        ${q.wrong.length ? `<section class="card list">${q.wrong.map(x => { const [en, ko] = row(x); return `<div class="missed">${play(clip(q.kind, x))}<div><p lang="en">${esc(en)}</p><p class="sub">${esc(ko)}</p></div></div>`; }).join('')}</section>` : ''}
        <div class="row">${button('한 판 더 풀기', 'more', { main: true })}${link(`이어서 ${KINDS[other].name}`, 'other', { kind: other })}</div>`;
    }
  };
  App.add('quiz', {
    once: true,
    stage: () => q && q.step === 'hear' ? 'listen' : 'rest',
    step: () => q && q.step !== 'end' && [q.i / q.list.length, `${q.i + 1} / ${q.list.length}`],
    enter() { if (q) next(); else App.show('listen', 'replaceState'); },
    leave() { q = null; Sound.stop(); },
    key(e) {
      const n = Number(e.key);
      if (q.step === 'ask' && n >= 1 && n <= q.all.length + 1) { answer(n > q.all.length ? -1 : n - 1); return true; }
      if (q.step === 'look' && (e.key === ' ' || e.key === 'Enter') && e.target.tagName !== 'BUTTON') { next(); return true; }
      return false;
    },
    view: () => q && q.step ? VIEWS[q.step]() : '',
    on: {
      listen, next,
      again() { Sound.play(clip(q.kind, item())); },
      answer(b) { answer(Number(b.dataset.n)); },
      more() { start(q.kind); }, other(b) { start(b.dataset.kind); }
    }
  });

  Listen.part('quiz', '퀴즈', view, { quiz(b) { start(b.dataset.kind); } });
  return { start, today: () => KINDS[today()] };
})();

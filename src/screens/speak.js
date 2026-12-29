'use strict';
// 말하기: 무엇을 연습할지 고르기, 표현 연습, 이야기 두 번 하기, 내 표현
const Speak = (() => {
  const { esc, play, button, link, icon } = App;
  const P = Practice;
  const CALLS = '2,438', PODS = '2,084';
  const audio = (card, scene, part, how = {}) => { // 카드 음성은 파일로 있고, 직접 만든 표현은 그 자리에서 만든다
    const text = card.scenes[scene][part === 'cue' ? 1 : 2];
    return card.mine
      ? { clip: `${card.id}-${scene}-${part}`, src: `api/say?voice=${part === 'cue' ? 'F4' : 'M2'}&text=${encodeURIComponent(text)}`, ...how }
      : { clip: `cards/${card.id}-${scene + 1}-${part}`, ...how };
  };
  const sound = a => Sound.play(a.clip, { src: a.src, rate: a.rate });
  const both = a => `<span class="ears">${play(a.clip, a)}${button('느리게', 'clip', { clip: `${a.clip}?slow`, src: a.src || `audio/${a.clip}.m4a`, rate: 0.75, label: '느리게 듣기' })}</span>`;

  // 핵심 표현에 색을 입힌다. 활용한 꼴(ran, running)도 찾도록 카드의 규칙을 쓴다
  const spot = (card, text) => (card.find ? new RegExp(card.find.source, 'i') : new RegExp(card.look[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '[\\s,]+'), 'i')).exec(text.replace(/’/g, "'"));
  function lit(card, text) {
    const found = spot(card, text);
    return found ? `${esc(text.slice(0, found.index))}<mark>${esc(text.slice(found.index, found.index + found[0].length))}</mark>${esc(text.slice(found.index + found[0].length))}` : esc(text);
  }
  const spoken = t => (t[0].toUpperCase() + t.slice(1)).replace(/\bi\b/g, 'I'); // 받아쓰기에는 대문자가 없다
  const proof = card => card.pods ? `<details class="proof"><summary>미국 개발자 팟캐스트 ${PODS}편 가운데 약 ${card.pods}편에 나온 말이에요</summary>
    ${card.real.map(([en, ko, who, file]) => `<p lang="en">“${esc(en)}”</p><p class="sub">${esc(ko)} <a href="https://github.com/thechangelog/transcripts/blob/master/${file}" target="_blank" rel="noopener">${esc(who)}</a></p>`).join('')}
    <p class="sub">전화 통화 기록에는 드문 요즘 말이라 팟캐스트 The Changelog의 공개 대본(CC BY-SA 4.0)에서 찾았어요. 편 수는 GitHub 검색으로 세어서 실제와 조금 다를 수 있고, 다른 뜻으로 쓰인 것이나 원어민이 아닌 손님이 한 말도 들어 있어요.</p></details>`
    : `<details class="proof"><summary>원어민 통화 ${CALLS}건 가운데 ${card.seen[1].toLocaleString()}건에 나온 말이에요</summary>
    ${card.real.map(([en, ko]) => `<p lang="en">“${esc(spoken(en))}”</p>${ko ? `<p class="sub">${esc(ko)}</p>` : ''}`).join('')}
    <p class="sub">1990년대 초 미국 사람들의 전화 통화를 받아쓴 자료(Switchboard)예요. 말한 그대로라 문법이 어긋난 곳도 있고, 횟수에는 같은 말이 다른 뜻으로 쓰인 것도 들어 있어요.</p></details>`;

  // 한국말을 그대로 옮기면 나오는 말. 통화 기록에 정말 없는지 세어 본 것은 그 수도 보여 준다
  const trap = card => card.trap ? `<p class="trap"><span lang="en" class="odd">${esc(card.trap)}</span>${card.never ? `<span class="sub">원어민 통화 ${CALLS}건에 한 번도 안 나오는 말이에요</span>` : ''}</p>` : '';

  // 받아쓰기에 알려 줄 것: 하려던 문장과 그 안의 핵심 표현. 표현이 안 들렸으면 이 문장을 떠올리며 한 번 더 듣는다
  const aim = (card, scene) => { const [, before, want] = card.scenes[scene], key = spot(card, want); return { before, want, key: key ? key[0] : card.look[0] }; };
  // 다 말한 것으로 볼 때까지 조용히 기다릴 시간(초). 배우는 표현이 나왔으면 바로 넘어가고, 다른 말로 끝맺었으면 조금 더 기다린다
  const soon = card => h => !P.whole(h.text) ? 0 : P.uses(card, h.text) ? 0.9 : 1.9;

  // ---------- 마이크 ----------
  // ready 누르면 시작, on 내가 말하는 중(누르면 끝), hear 상대가 말하는 중, busy 기다리는 중, off 쉬는 중
  const micView = (state, text, to = 'done') => asking && state !== 'off' ? orb('busy', asking === 'prompt' ? '브라우저가 띄운 창에서 마이크를 허용해 주세요' : '마이크를 켜는 중이에요', to) : orb(state, text, to);
  const FAINT = '<p class="sub">소리가 흐려서 잘못 받아썼을 수 있어요. 조용한 곳에서는 더 잘 알아들어요.</p>';
  const WAIT = '받아쓰는 중이에요<small class="late">처음 한 번은 준비하느라 10초쯤 걸릴 수 있어요</small>';
  const orb = (state, text, to) => `<div class="mic ${state}"><button class="dot" data-do="${to}" aria-label="${state === 'ready' ? '말하기 시작' : '다 말했어요'}" ${state === 'on' || state === 'ready' ? '' : 'disabled'}><i></i>${icon(state === 'hear' ? 'wave' : 'mic')}</button><p role="status">${text}</p></div>`;
  // 마이크를 켠다. 처음에는 브라우저가 써도 되는지 물어보므로, 답을 기다리는 동안 화면도 그것을 알려 주고 조명을 끈다
  let asking = false;
  async function openMic() {
    // 영상 화면은 다시 그리면 재생기가 처음으로 돌아가서 건드리지 않는다
    const tell = on => { asking = on; if (App.screen !== 'watch') App.render(); };
    let done = false;
    const slow = setTimeout(async () => { // 이미 허용했으면 컴퓨터가 바빠서 늦는 것이다
      const how = await navigator.permissions.query({ name: 'microphone' }).then(p => p.state, () => 'prompt');
      if (!done) tell(how);
    }, 400);
    try { await Mic.open(); } finally { done = true; clearTimeout(slow); if (asking) tell(false); }
  }
  const calm = tone => asking ? 'rest' : tone;
  // 목소리가 커지면 마이크의 빛과 아래쪽 조명이 같이 밝아진다
  const ring = level => { for (const el of document.querySelectorAll('#light, .mic')) el.style.setProperty('--v', level.toFixed(3)); };
  const MIC = {
    blocked: `마이크를 쓸 수 없어요. ${matchMedia('(display-mode: browser)').matches ? '' : `Chrome 새 탭에서 ${location.host}을 열고, `}주소창 왼쪽의 설정 버튼에서 마이크를 허용한 뒤 다시 눌러 주세요.`,
    none: '마이크를 찾지 못했어요. 마이크가 연결됐는지 확인해 주세요.',
    hear: '받아쓰기에 실패했어요. 다시 해 볼까요?',
    lost: '앱이 꺼져 있어서 받아쓰지 못했어요.'
  };

  // 말한 시간을 재서 기록에 남긴다. 자리를 비운 시간이 섞이지 않게 한 단계에 45초까지만 센다
  let since = 0, sum = 0;
  const lap = () => { if (since) sum += Math.min(45, (Date.now() - since) / 1000); since = Date.now(); };
  function logTime(what) { lap(); if (sum >= 5) Store.add('speak', { sec: Math.round(sum), what }); since = sum = 0; }

  // ---------- 무엇을 연습할지 고르기 ----------
  // [아이콘, 이름, 오늘 할 것, 누르면 할 일, 여는 화면, 기록에 남는 이름]. 기록 이름이 있는 것만 '오늘의 한 판'으로 날마다 돌아간다
  const WAYS = [
    ['act', '상황극', () => Plays.next('act').name, 'go', 'act', 'act'],
    ['choose', '둘 중 하나', () => Plays.next('pick').ko, 'go', 'choose', 'pick'],
    ['around', '돌려 말하기', () => Plays.some('word').map(w => w.ko).join(', '), 'go', 'around', 'word'],
    ['nod', '맞장구치기', () => '친구의 말 다섯 마디에 바로바로 받아쳐요.', 'go', 'nod', 'nod'],
    ['num', '숫자 말하기', () => Plays.some('num').slice(0, 3).map(x => x.show).join(', '), 'go', 'num', 'num'],
    ['shot', '장면 보고 말하기', () => Plays.next('shot').ko, 'go', 'shot', 'shot'],
    ['twice', '이야기 두 번 하기', () => stories()[0], 'go', 'story', 'story'],
    ['ahead', '영상 멈추고 먼저 말하기', () => Listen.talkVideo().title, 'ahead', '', 'ahead'],
    ['talk', 'AI와 대화하기', () => '정해진 말 없이 주고받아요. 고칠 곳은 끝난 뒤에 알려 줘요.', 'go', 'talk'],
    ['korean', '한국어로 말해서 표현 만들기', () => '오늘 있었던 일을 원어민 표현 세 개로 바꿔 드려요.', 'go', 'korean']
  ];
  const PIC = { shot: () => Plays.still(Plays.next('shot')), ahead: () => Listen.thumb(Listen.talkVideo()) }; // 그림을 보고 하는 것은 그림도 보여 준다
  const way = ([pic, name, what, to, where]) => App.way(pic, name, what(), to, { en: pic === 'ahead', ...(PIC[pic] ? { img: PIC[pic]() } : {}), ...(where ? { to: where } : {}) });
  // 오늘의 한 판. 날마다 다른 것이 맨 앞에 오고, 오늘 이미 한 것은 뒤로 간다
  function daily() {
    const day = P.dayOf(Date.now()), did = new Set(Store.events.filter(e => P.dayOf(e.at) === day).map(e => e.t === 'play' ? e.kind : e.t)), list = P.turn(WAYS.filter(w => w[5]), day);
    return [...list.filter(w => !did.has(w[5])), ...list.filter(w => did.has(w[5]))];
  }
  const onward = () => { const [, name, , to, where] = daily()[0]; return link(`이어서 ${name}`, to, where ? { to: where } : {}); };
  const left = () => P.today(Store.cards(), P.progress(Store.events), Date.now(), Store.topics());
  // 오늘 할 표현으로 들어가는 판. 첫 화면과 말하기 화면에 같이 놓는다. 표현을 다 하면 오늘의 한 판으로 바뀐다
  function tile() {
    const { review, fresh } = left();
    if (!review.length && !fresh.length) {
      const [pic, name, what, to, where] = daily()[0];
      return App.tile('speak', name, `오늘 할 표현은 다 했어요. 이걸로 이어 가 보세요.<br>${esc(what())}`, '시작하기', to, { pic, ...(where ? { to: where } : {}) });
    }
    const what = [review.length && `다시 물을 표현 ${review.length}개`, fresh.length && `새 표현 ${fresh.length}개`].filter(Boolean).join(', ');
    return App.tile('speak', `표현 ${review.length + fresh.length}개를 말할 차례예요`, what, '표현 연습 시작', 'go', { pic: 'mic', to: 'cards' });
  }
  // 첫 화면에서 판 아래에 놓는 것. 판이 이미 오늘의 한 판이면 그다음 것을 놓는다
  const extra = () => { const { review, fresh } = left(); return way(daily()[review.length || fresh.length ? 0 : 1]); };
  App.add('speak', {
    enter() { if (Store.online) Store.post('api/warm', {}).catch(() => {}); App.render(); }, // 고르는 동안 받아쓰기를 준비해 둔다
    view: () => `<div class="head"><h1 tabindex="-1">말하기</h1>${App.gauge('speak', P.spent(Store.events, P.dayOf(Date.now())).speak, P.GOAL)}</div>
      <div class="hub"><div class="side">${tile()}${App.way('mark', '표현 골라서 연습하기', `표현 ${Store.cards().length}개를 쓰임새와 분야로 나눠 두었어요.`, 'go', { to: 'book' })}</div><div class="ways">${WAYS.map(w => way(w)).join('')}</div></div>`,
    on: { ahead: Listen.ahead }
  });

  // ---------- 표현 연습 ----------
  // step: cue 상대 말 듣기 → say 말하기 → wait 받아쓰기 → look 견주기 → swap 자리 바꾸기 → (다시 cue …)
  let s = null;
  let group = null; // 표현 화면에서 골라 온 묶음
  // 골라 온 묶음에서 할 것: 안 배운 것 네 개까지. 모자라면 본 지 오래된 것을 덤으로 더한다. 덤은 다시 묻는 날을 바꾸지 않는다
  function chosen(cards, state) {
    const fresh = cards.filter(c => !state[c.id]).slice(0, P.NEW_PER_DAY), old = cards.filter(c => state[c.id]).sort((a, b) => state[a.id].last - state[b.id].last);
    return { fresh, review: old.slice(0, P.NEW_PER_DAY - fresh.length) };
  }

  function start() {
    const state = P.progress(Store.events), extra = !!group;
    const { review, fresh } = group ? chosen(group, state) : P.today(Store.cards(), state, Date.now(), Store.topics());
    const count = Object.keys(state).length;
    group = null;
    const list = [
      ...review.map(card => ({ card, scene: P.nextScene(card, state[card.id]), fresh: false, extra })),
      // 새 표현은 먼저 말하고 배우기와 먼저 듣고 배우기를 번갈아 한다. 분야마다 고르게 나뉘도록 카드의 자리로 정한다
      ...fresh.map((card, i) => ({ card, scene: 0, fresh: true, arm: P.armFor(card.mine ? count + i : CARDS.cards.indexOf(card)) }))
    ];
    s = { list, i: -1, results: [] };
    next();
  }
  function next() {
    if (s.i >= 0) logTime('cards');
    s.i++;
    Object.assign(s, { ...s.list[s.i], round: 1, how: null, heard: null, first: null, saved: false, trouble: null, rec: null, showCue: false });
    if (s.i >= s.list.length) { s.step = 'end'; Mic.close(); return App.render(true); }
    since = Date.now();
    if (s.arm === 'hear') { s.step = 'meet'; App.render(true); return meet(); }
    ask();
  }
  const still = (mine, step) => s === mine.s && s.i === mine.i && s.step === step;
  const here = () => ({ s, i: s.i });

  async function meet() {
    const me = here();
    if (await sound(audio(s.card, s.scene, 'cue')) !== 'ended' || !still(me, 'meet')) return;
    await sound(audio(s.card, s.scene, 'line'));
  }

  // 상대 말을 틀고, 끝나자마자 마이크를 켠다
  async function ask() {
    const me = here();
    lap();
    Object.assign(s, { step: 'cue', trouble: null, heard: null });
    App.render(true);
    try { await openMic(); } catch (e) { if (still(me, 'cue')) { s.trouble = e.message; App.render(); } return; }
    if (!still(me, 'cue')) return;
    const how = await sound(audio(s.card, s.scene, 'cue'));
    if (!still(me, 'cue')) return;
    if (how !== 'ended') { s.trouble = 'sound'; return App.render(); }
    s.step = 'say';
    const about = aim(s.card, s.scene);
    s.take = Mic.record({ hush: 3.2, onLevel: ring, ask: about, enough: soon(s.card) });
    App.render();
    const rec = await s.take.done;
    if (!rec || !still(me, 'say')) return;
    if (!rec.spoke) return settle({ text: '', start: null });
    s.step = 'wait';
    s.rec = Mic.url(rec);
    App.render();
    let heard;
    try { heard = await Mic.hear(rec, about); } catch (e) { if (still(me, 'wait')) { s.step = 'cue'; s.trouble = e.message; App.render(); } return; }
    if (still(me, 'wait')) settle(heard);
  }
  function settle(heard) {
    const how = heard.text ? P.judge(s.card, heard) : 'miss';
    s.heard = heard;
    if (s.round === 1 && !s.how) s.how = how; // 첫 번에 나왔는지만 기록한다. 바로 따라 말한 것은 실력으로 치지 않는다
    s.now = how;
    s.step = 'look';
    lap();
    App.render(true);
    if (s.round === 1) sound(audio(s.card, s.scene, 'line'));
  }
  // 첫 번 결과를 남긴다. 다시 말하기를 하다가 그만둬도 처음에 말한 것은 남아야 다음에 이어서 묻는다
  function save() {
    if (s.saved) return;
    s.saved = true;
    Store.add('say', { card: s.card.id, scene: s.scene, how: s.how, start: s.first ? s.first.start : null, text: s.first ? s.first.text : null, ...(s.fresh ? { new: true, arm: s.arm } : s.extra ? { extra: true } : {}) });
  }
  function finish() {
    save();
    s.results.push({ card: s.card, how: s.how, fresh: s.fresh, cue: s.card.scenes[s.scene][1], text: s.first && s.first.text });
    next();
  }
  function forward() {
    if (s.step === 'look' && s.round === 1) {
      s.first = s.heard;
      save();
      if (!s.fresh && s.how === 'good') return finish();
      if (s.fresh) return swap();
      s.round = 2;
      return ask();
    }
    if (s.step === 'look') return finish();
    if (s.step === 'meet') return swap();
    if (s.step === 'swap') { s.round = 2; return ask(); }
  }
  // 자리 바꾸기: 내가 상대 말을 읽으면 원어민이 내 자리에서 대답한다
  async function swap() {
    const me = here();
    lap();
    Object.assign(s, { step: 'swap', read: false });
    App.render(true);
    try { await openMic(); } catch { return; } // 마이크가 없으면 '읽었어요'를 누르면 된다
    if (!still(me, 'swap')) return;
    s.take = Mic.record({ wait: 12, hush: 0.9, onLevel: ring });
    const rec = await s.take.done;
    if (rec && rec.spoke && still(me, 'swap') && !s.read) answer();
  }
  function answer() {
    s.read = true;
    App.render();
    sound(audio(s.card, s.scene, 'line'));
  }

  const TITLE = { good: '바로 나왔어요', slow: '나왔는데 조금 걸렸어요', miss: '이 표현은 안 나왔어요' };
  const views = {
    cue: () => `${situation()}${s.trouble
      ? `<section class="card gap"><p role="alert">${MIC[s.trouble] || '소리를 틀 수 없었어요.'}</p><div class="row">${button('다시 하기', 'retry', { main: true })}</div></section>`
      : micView('hear', '상대가 말하고 있어요')}${skip()}`,
    say: () => `${situation()}${micView('on', '말해 보세요<small>다 말했으면 <kbd>스페이스</kbd></small>')}${skip()}`,
    wait: () => `${situation()}${micView('busy', WAIT)}`,

    look() {
      const { card, heard, now, round } = s;
      const line = card.scenes[s.scene][2];
      const late = heard.start !== null && now !== 'miss' ? `${heard.start.toFixed(1)}초 만에 시작` : '';
      const said = heard.text ? `<p lang="en" class="line">${esc(heard.text)}</p>` : `<p class="sub">말소리가 안 들렸어요.</p>`;
      const diff = round === 2 && heard.text ? P.compare(line, heard.text) : null;
      const off = diff && diff.some(([, ok]) => !ok);
      const other = round === 1 && now === 'miss' && heard.text;
      return `${situation(true)}
        <section class="said"><p class="sub">내 말${late && `<span>${late}</span>`}</p><div class="pair">${said}${s.rec && heard.text ? play('mine', { src: s.rec, label: '내 목소리 듣기' }) : ''}</div>${heard.text && heard.clear === false ? FAINT : ''}</section>
        <section class="card best"><p class="sub">원어민이라면</p><div class="pair"><p lang="en" class="line">${diff
          ? diff.map(([w, ok]) => ok ? esc(w) : `<span class="missed-word">${esc(w)}</span>`).join(' ') : lit(card, line)}</p>${both(audio(card, s.scene, 'line'))}</div>
          ${diff ? `<p class="sub">${off ? '밑줄 친 낱말은 다르게 들렸어요. 다른 말로 했거나 발음이 흐렸던 곳이에요.' : '낱말이 모두 또렷하게 들렸어요.'}</p>` : about(card)}</section>
        <div class="row">${button(round === 1 && s.fresh ? '자리 바꿔 말하기' : round === 1 && now !== 'good' ? '이 표현으로 다시 말하기' : last() ? '마치기' : '다음 표현', 'forward', { main: true })}${round === 2 ? link('한 번 더 말하기', 'again') : ''}${other ? link('이 표현을 썼는데 잘못 받아썼어요', 'used') : ''}</div>`;
    },
    meet: () => `${situation(true)}
      <section class="card best"><p class="sub">원어민이라면</p><div class="pair"><p lang="en" class="line">${lit(s.card, s.card.scenes[s.scene][2])}</p>${both(audio(s.card, s.scene, 'line'))}</div>${about(s.card)}</section>
      <div class="row">${button('자리 바꿔 말하기', 'forward', { main: true })}</div>
      <p class="sub note">이 표현은 먼저 듣고 시작해요. 먼저 말해 보기와 먼저 듣기 가운데 어느 쪽이 더 오래 남는지 번갈아 하며 재고 있어요.</p>`,
    swap() {
      const [, cue, line] = s.card.scenes[s.scene];
      return `<h1 tabindex="-1" class="short">자리를 바꿔요</h1><p class="sub">상대가 했던 말을 소리 내어 읽으면, 원어민이 내 자리에서 대답해요.</p>
        <section class="said"><p class="sub">내가 읽을 말</p><p lang="en" class="line">${esc(cue)}</p></section>
        ${s.read ? `<section class="card best"><p class="sub">원어민의 대답</p><div class="pair"><p lang="en" class="line">${lit(s.card, line)}</p>${both(audio(s.card, s.scene, 'line'))}</div></section>
            <div class="row">${button('이제 내 차례, 글 없이 말하기', 'forward', { main: true })}</div>`
          : `${micView('on', '읽어 보세요')}<div class="row">${link('읽었어요', 'read')}</div>`}`;
    },
    end() {
      const n = s.results.length, good = s.results.filter(r => r.how === 'good').length;
      return `<h1 tabindex="-1">${n ? `표현 ${n}개를 말했어요` : '오늘 할 표현을 다 했어요'}</h1>
        <p class="sub lead">${n ? `처음부터 바로 나온 것은 ${good}개예요. 나머지는 며칠 안에 다른 상황으로 다시 물어볼게요.` : '다음 표현은 내일 다시 나와요.'}</p>
        ${n ? `<section class="card list">${s.results.map(r => `<p><span><strong lang="en">${esc(r.card.key)}</strong> <span class="sub">${esc(r.card.ko)}</span></span><span class="tag ${r.how || 'new'}">${{ good: '바로 나옴', slow: '조금 걸림', miss: '아직' }[r.how] || '새로 배움'}</span></p>`).join('')}</section>` : ''}
        <div class="row">${button('마치기', 'close', { main: true })}${s.results.some(r => r.text) ? link('고쳐 말할 곳 찾기', 'fix') : ''}${onward()}${link('AI와 대화하기', 'go', { to: 'talk' })}</div>`;
    }
  };
  // 배우는 표현과 뜻, 쓰임새, 유래
  const about = card => `<p class="key"><strong lang="en">${esc(card.key)}</strong> ${esc(card.ko)}</p>${trap(card)}<p class="sub">${esc(card.note)}</p>${proof(card)}`;
  const last = () => s.i === s.list.length - 1;
  const skip = () => `<div class="row">${link('모르겠어요', 'giveUp')}${s.showCue ? '' : link('상대 말 글로 보기', 'showCue')}</div>`;
  const situation = short => {
    const [ko, cue] = s.card.scenes[s.scene];
    return `${short ? '' : `<p class="sub">${s.fresh ? '새 표현' : '다시 묻기'}${s.card.topic ? `, ${TOPICS[s.card.topic]}` : ''}</p>`}
      <h1 tabindex="-1" class="${short ? 'short' : 'ko'}">${short ? (s.step === 'meet' ? '새 표현이에요' : s.now === 'miss' && !s.heard.text ? '괜찮아요, 이렇게 말해요' : s.round === 2 && s.now === 'miss' ? '다시 들어 보세요' : TITLE[s.now]) : esc(ko)}</h1>
      ${short ? `<p class="sub">${esc(ko)}</p>` : ''}
      ${short || s.showCue ? `<div class="cue">${play(audio(s.card, s.scene, 'cue').clip, audio(s.card, s.scene, 'cue'))}<p lang="en">${esc(cue)}</p></div>` : ''}`;
  };
  // 지금 누구 차례인가. 조명의 색과 자리가 이것을 따라간다
  const tone = () => !s ? 'rest' : s.trouble ? 'rest' : { cue: 'listen', meet: 'listen', say: 'speak', swap: s.read ? 'listen' : 'speak' }[s.step] || 'rest';

  App.add('cards', {
    once: true,
    stage: () => calm(tone()),
    step: () => s && s.step !== 'end' && [s.i / s.list.length, `${s.i + 1} / ${s.list.length}`],
    enter() { if (Store.online) { Store.post('api/warm', {}).catch(() => {}); start(); } else App.show('home', 'replaceState'); },
    leave() {
      if (s && s.step === 'look' && s.round === 1) { s.first = s.heard; save(); }
      if (s && s.step !== 'end') logTime('cards');
      s = null; Sound.stop(); Mic.close();
    },
    view: () => s ? views[s.step]() : '',
    key(e) {
      if (e.key !== ' ' && e.key !== 'Enter') return false;
      if (s.step === 'say') s.take.stop();
      else if (s.step === 'swap' && !s.read) answer();
      else if (['look', 'meet', 'swap'].includes(s.step) && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'SUMMARY') forward();
      else return false;
      return true;
    },
    on: {
      forward, retry: ask,
      done() { if (s.step === 'say') s.take.stop(); else if (s.step === 'swap') answer(); },
      read: answer,
      again: ask,
      giveUp() { Sound.stop(); const was = s.step; s.step = 'skip'; if (was === 'say') s.take.stop(); s.rec = null; settle({ text: '', start: null }); },
      showCue() { s.showCue = true; App.render(); },
      fix() { Talk.fix(s.results.filter(r => r.text).flatMap(r => [{ who: 'ai', text: r.cue }, { who: 'me', text: r.text }])); },
      ahead: Listen.ahead,
      used() { s.now = s.how = s.heard.start <= P.QUICK ? 'good' : 'slow'; App.render(); }
    }
  });

  // ---------- 이야기 두 번 하기 ----------
  let t = null; // { list, i, video, step, round, takes: [{ text, wpm, pauses, words, url }] }. video 가 있으면 그 영상을 이야기한다
  let handed = null; // 영상 보기에서 넘겨받은 영상
  const LONG = [60, 45];
  function stories() {
    const told = new Set(Store.events.filter(e => e.t === 'story').map(e => e.topic));
    const all = P.order(CARDS.stories, Store.topics()).map(x => x.ko), rest = all.filter(x => !told.has(x)); // 안 해 본 이야기부터
    return P.turn(rest.length ? rest : all, P.dayOf(Date.now()));
  }
  function newStory(video = null) { t = { list: stories(), i: 0, video, step: 'ready', round: 0, takes: [], trouble: null }; }
  const topic = () => t.video ? '영상의 내용을 아직 안 본 친구에게 전해 주세요. 무엇이 가장 기억에 남나요?' : t.list[t.i];
  const title = () => t.video ? `<p lang="en" class="sub">${esc(t.video.title)}</p>` : '';
  async function tell() {
    const mine = t;
    since = since || Date.now(); lap();
    t.trouble = null;
    try { await openMic(); } catch (e) { if (t === mine) { t.trouble = e.message; App.render(); } return; }
    if (t !== mine) return;
    t.step = 'on';
    const most = LONG[t.round];
    t.take = Mic.record({ wait: most, hush: 12, most, onLevel: ring });
    App.render(true);
    const began = Date.now();
    const clock = setInterval(() => App.fill('#left', String(Math.max(0, Math.ceil(most - (Date.now() - began) / 1000)))), 250);
    const rec = await t.take.done;
    clearInterval(clock);
    if (!rec || t !== mine) return;
    if (!rec.spoke) { t.step = 'ready'; t.trouble = 'quiet'; return App.render(true); }
    t.step = 'wait';
    sum += Math.max(0, rec.sec - 45); // 한 단계 45초 제한에 걸린 만큼 더해 준다
    App.render(true);
    try {
      const h = await Mic.hear(rec, { before: t.video ? t.video.title : '' });
      if (t !== mine) return;
      const words = P.words(h.text).length;
      t.takes.push({ text: h.text, words, pauses: h.pauses, wpm: words ? Math.round(words / Math.max(5, h.end - h.start) * 60) : 0, url: Mic.url(rec) });
      t.round++;
      t.step = 'read';
      if (t.round === 2) { logTime('story'); Store.add('story', { topic: topic(), ...(t.video && t.video.id ? { video: t.video.id } : {}), takes: t.takes.map(({ url, ...k }) => k) }); Mic.close(); }
    } catch (e) { if (t !== mine) return; t.step = 'ready'; t.trouble = e.message; }
    App.render(true);
  }
  const take = (k, i) => `<section class="${i ? 'card best' : 'said'}"><p class="sub">${i ? '두 번째' : '첫 번째'}<span>분당 ${k.wpm}단어, 1초 넘게 멈춘 곳 ${k.pauses}번</span></p>
    <div class="pair"><p lang="en">${esc(k.text)}</p>${play(`story${i}`, { src: k.url, label: '내 목소리 듣기' })}</div></section>`;

  App.add('story', {
    stage: () => t && t.step === 'on' ? 'speak' : 'rest',
    step: () => t && t.round < 2 && [(t.round + (t.step === 'ready' ? 0 : 0.5)) / 2, t.round ? '두 번째' : '첫 번째'],
    enter() {
      if (!Store.online) return App.show('home', 'replaceState');
      Store.post('api/warm', {}).catch(() => {});
      newStory(handed);
      handed = null;
      since = sum = 0;
      App.render(true);
    },
    leave() { if (t && t.round < 2) logTime('story'); t = null; Sound.stop(); Mic.close(); },
    key(e) {
      if (!t || e.target.tagName === 'BUTTON') return false;
      const busy = t.step === 'on' || t.step === 'wait';
      if (e.key === ' ' && t.step === 'on') t.take.stop();
      else if (e.key === ' ' && !busy && t.round < 2) tell();
      return e.key === ' ' || (busy && e.key === 'Escape'); // 한창 말하다가 잘못 눌러 닫히지 않게 한다
    },
    view() {
      if (!t) return '';
      const trouble = t.trouble ? `<p class="gap" role="alert">${t.trouble === 'quiet' ? '말소리가 안 들렸어요. 마이크를 확인하고 다시 해 보세요.' : MIC[t.trouble]}</p>` : '';
      if (t.step === 'on') return `<h1 tabindex="-1" class="ko">${esc(topic())}</h1>${title()}
        <p class="clock" aria-hidden="true"><span id="left">${LONG[t.round]}</span></p>${micView('on', '막히면 쉬운 말로 돌려서 계속해 보세요')}
        <div class="row">${link('다 말했어요', 'done')}</div>`;
      if (t.step === 'wait') return `<h1 tabindex="-1" class="ko">${esc(topic())}</h1>${title()}${micView('busy', WAIT)}`;
      const video = t.video ? null : Listen.lately();
      if (t.round === 0) return `<p class="sub">오늘의 이야깃거리</p><h1 tabindex="-1" class="ko">${esc(topic())}</h1>${title()}
        <p class="sub">같은 이야기를 1분 동안 하고, 45초 안에 한 번 더 해요. 두 번째에는 할 말이 이미 있어서 더 빨리 이어져요.</p>${trouble}
        ${micView('ready', '누르면 1분 말하기를 시작해요', 'tell')}
        <div class="row">${link('다른 이야깃거리', 'other')}${video ? link('최근에 본 영상 이야기하기', 'video') : ''}</div>`;
      if (t.round === 1) return `<h1 tabindex="-1">같은 이야기를 45초 안에</h1>
        <p class="sub lead">아래를 읽고 막혔던 곳을 떠올려 보세요. 그다음 글을 보지 않고 다시 말해요.</p>
        ${take(t.takes[0], 0)}${trouble}<div class="row">${button('45초 말하기 시작', 'tell', { main: true, pic: 'mic' })}</div>`;
      const [a, b] = t.takes, faster = b.wpm - a.wpm;
      return `<h1 tabindex="-1">${faster > 3 ? `분당 ${faster}단어 빨라졌어요` : '두 번 다 말했어요'}</h1>
        <p class="sub lead">${b.pauses < a.pauses ? `1초 넘게 멈춘 곳도 ${a.pauses}번에서 ${b.pauses}번으로 줄었어요.` : '받아쓴 글이 실제로 한 말과 조금 다를 수 있어요.'}</p>
        ${t.takes.map(take).join('')}
        <div class="row">${button('고쳐 말할 곳 찾기', 'fix', { main: true })}${link('다른 이야기 하기', 'more')}</div>`;
    },
    on: {
      tell, done() { t.take.stop(); },
      other() { t.i = t.video ? 0 : (t.i + 1) % t.list.length; t.video = null; App.render(); },
      video() { t.video = Listen.lately(); App.render(); },
      more() { newStory(); since = sum = 0; App.render(true); },
      fix() { Talk.fix(t.takes.map(k => ({ who: 'me', text: k.text }))); }
    }
  });

  // ---------- 내 표현 ----------
  let gone = null; // 방금 뺀 표현. 잘못 눌렀으면 되돌릴 수 있게 한다
  App.add('mine', {
    leave() { gone = null; Sound.stop(); },
    view() {
      const state = P.progress(Store.events), cards = Store.cards();
      const known = cards.filter(c => state[c.id]), done = known.filter(c => state[c.id].done), day = P.dayOf(Date.now()), arms = P.arms(state), usd = P.usd(Store.events, Date.now());
      const learning = known.filter(c => !state[c.id].done).sort((a, b) => state[a.id].due - state[b.id].due); // 곧 다시 물을 것부터
      const when = x => x.done ? '졸업' : x.due <= day ? '오늘 다시' : x.due - day === 1 ? '내일 다시' : `${x.due - day}일 뒤 다시`;
      const list = some => `<section class="card list">${some.map(c => `<details><summary><span><strong lang="en">${esc(c.key)}</strong> <span class="sub">${esc(c.ko)}</span></span><span class="tag ${state[c.id].due <= day && !state[c.id].done ? 'due' : ''}">${when(state[c.id])}</span></summary>
            <div class="pair"><p lang="en" class="line">${lit(c, c.scenes[0][2])}</p>${both(audio(c, 0, 'line'))}</div><p class="sub">${esc(c.note)}</p>${c.mine ? `<div class="row">${link('이 표현 빼기', 'drop', { card: c.id })}</div>` : ''}</details>`).join('')}</section>`;
      const pct = a => `${a.asked}개 가운데 ${a.good}개`;
      return `<div class="book"><header><h1 tabindex="-1">내 표현</h1>
        <dl class="sum"><div><dt>배우는 중</dt><dd>${learning.length}</dd></div><div><dt>졸업</dt><dd>${done.length}</dd></div><div><dt>아직 안 배움</dt><dd>${cards.length - known.length}</dd></div></dl>${link('표현 모두 보기', 'go', { to: 'book' })}</header>
        <div>${gone ? `<p class="notice" role="status"><span><strong lang="en">${esc(gone.key)}</strong> 표현을 뺐어요.</span>${link('되돌리기', 'back')}</p>` : ''}
        ${known.length ? '' : '<section class="card"><p>아직 배운 표현이 없어요. 표현 연습을 하면 여기에 쌓여요.</p></section>'}
        ${learning.length ? list(learning) : ''}
        ${done.length ? `<details class="gap"><summary>졸업한 표현 ${done.length}개</summary>${list(done)}</details>` : ''}
        ${arms.say.asked + arms.hear.asked >= 6 ? `<section class="card gap"><h2>어떻게 배운 것이 더 잘 나왔을까</h2>
          <p>먼저 말해 보고 배운 표현: 다음 복습에서 ${pct(arms.say)}가 나왔어요.</p><p>먼저 듣고 배운 표현: ${pct(arms.hear)}가 나왔어요.</p>
          <p class="sub">각각 20개쯤 쌓여야 차이를 믿을 만해요.</p></section>` : ''}
        ${usd ? `<p class="sub foot">이번 달 Claude 비용은 약 ${Math.max(usd, 0.01).toFixed(2)}달러예요. 주고받은 글의 양으로 계산한 값이에요.</p>` : ''}</div></div>`;
    },
    on: {
      drop(b) { gone = Store.cards().find(c => c.id === b.dataset.card); Store.add('drop', { card: gone.id }); App.render(); App.find('[data-do="back"]').focus(); },
      back() { Store.add('drop', { card: gone.id, back: true }); gone = null; App.render(); App.find('h1').focus(); }
    }
  });

  // 직접 만든 표현의 유래도 같은 모양으로 보여 주도록 다른 화면에 빌려준다
  return { tile, extra, retell(video) { handed = video; App.show('story'); }, practice(cards) { group = cards; App.show('cards'); }, micView, openMic, calm, ring, lit, trap, proof, both, soon, WAIT, FAINT, MIC, timer: { begin() { since = Date.now(); sum = 0; }, lap, log: logTime } };
})();

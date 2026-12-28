'use strict';
// 대화: 둘이 주고받는 짧은 말. 글 없이 듣고(listen) → 무슨 이야기였는지 맞히고(ask) → 글을 보며 다시 듣는다(read).
// 이어 듣기(all)에서는 묻지 않고 다음 대화로 넘어간다. 화면이 잠겨도 끊기지 않게 여러 대화가 한 파일에 들어 있다.
// 자료는 src/duos.js 에, 어느 파일 몇 초에 있는지(DUO_PLAN)는 src/tracks.js 에 있다
const Duo = (() => {
  const { esc, play, button, link, icon } = App;
  const P = Practice, a = Sound.player;
  const plan = d => DUO_PLAN[d.id]; // [audio/tracks 의 파일, [말마다 시작하는 때], 끝나는 때]
  const about = d => `${d.level}단계, ${TOPICS[d.topic] || '매일 쓰는 말'}`;
  const long = d => Math.round((plan(d)[2] - plan(d)[1][0]) / 5) * 5; // 5초 단위로 어림한 길이

  // 들은 대화와 맞혔는지. 이어 듣기로 들은 것은 맞혔는지가 없다
  function heard() {
    const out = {};
    for (const e of Store.events) if (e.t === 'duo') out[e.duo] = { last: e.at, ok: 'ok' in e ? e.ok : (out[e.duo] || {}).ok };
    return out;
  }
  // 들을 차례. 안 들은 것부터, 내 단계에 가까운 것부터. 분야는 골고루 섞는다
  function lineup() {
    const h = heard(), now = Listen.level(), far = d => Math.abs(d.level - now);
    const near = [...new Set(DUOS.map(far))].sort((x, y) => x - y).flatMap(n => P.order(DUOS.filter(d => far(d) === n), Store.topics()));
    return [...near.filter(d => !h[d.id]), ...near.filter(d => h[d.id]).sort((x, y) => h[x.id].last - h[y.id].last)];
  }

  // ---------- 고르기 ----------
  function view() {
    const h = heard(), [d] = lineup(), now = Listen.level(), n = Object.keys(h).length;
    const levels = [...new Set(DUOS.map(x => x.level))].sort((x, y) => Math.abs(x - now) - Math.abs(y - now) || x - y);
    const row = x => `<button class="ep ${h[x.id] ? 'done' : ''}" data-do="duo" data-id="${x.id}"><span><b>${esc(x.name)}</b><span class="sub">${esc(x.ko)}</span></span><span class="tag">${!h[x.id] ? `${long(x)}초` : h[x.id].ok === false ? '다시 듣기' : '들었어요'}</span></button>`;
    return `${App.tile('listen', esc(d.name), `${esc(d.ko)} ${long(d)}초 동안 글 없이 듣고, 무슨 이야기였는지 맞혀 보세요.`, '듣기 시작', 'duo', { pic: 'ears', id: d.id })}
      <div class="row">${link('묻지 않고 쭉 이어 듣기', 'duoAll')}<span class="sub">${n ? `${DUOS.length}편 가운데 ${n}편을 들었어요` : `모두 ${DUOS.length}편이 있어요`}</span></div>
      ${levels.map(l => `<section class="shelf"><div class="head"><h2>${l}단계${l === now ? '<span class="sub">, 내 단계</span>' : ''}</h2></div><section class="card list half">${P.order(DUOS.filter(x => x.level === l), Store.topics()).map(row).join('')}</section></section>`).join('')}
      <p class="sub foot">대화는 AI가 쓰고, 목소리는 컴퓨터가 만들었어요(Supertonic). 말이 또렷해서 진짜 대화보다 알아듣기 쉬워요. 단계는 말의 빠르기와 낱말로 어림한 것이에요.</p>`;
  }

  // ---------- 듣기 ----------
  // step: listen 듣기 → ask 묻기 → read 글 보기. all 이어 듣기, text 글을 보며 듣는 중, i 몇 번째 말, open 해석을 편 말, sec 아직 기록에 안 남긴 시간
  let e = null;
  function start(d, all = false) {
    const here = App.screen === 'duo';
    if (here && e) save();
    e = { d, all, step: 'listen', text: false, i: 0, open: new Set(), sec: 0, t: 0, trouble: null, chosen: null };
    if (here) tune(); else App.show('duo');
  }
  const on = {
    timeupdate: follow, play: () => App.render(), pause() { save(); App.render(); },
    ended() { if (e.all) next(); else over(); }, // 파일의 마지막 대화
    error() { e.trouble = 'missing'; App.render(); }
  };
  let tied = false;
  const tie = yes => { if (yes === tied) return; tied = yes; for (const k in on) a[yes ? 'addEventListener' : 'removeEventListener'](k, on[k]); };
  function tune(from = 0) {
    Sound.stop();
    const [file, at] = plan(e.d), t = Math.max(0, at[from] - .15);
    Object.assign(e, { step: 'listen', i: from, t, trouble: null });
    tie(true);
    a.src = `audio/tracks/${file}.m4a#t=${t.toFixed(2)}`;
    a.defaultPlaybackRate = a.playbackRate = 1;
    a.play().catch(x => { if (e && x.name === 'NotAllowedError') { e.trouble = 'blocked'; App.render(); } });
    App.render(true);
    tell();
  }
  function save() {
    if (e.sec >= 3) Store.add('ears', { duo: e.d.id, sec: Math.round(e.sec) });
    e.sec = 0;
  }
  function follow() {
    const t = a.currentTime, [, at, end] = plan(e.d);
    if (t > e.t && t - e.t < 3) e.sec += t - e.t;
    e.t = t;
    if (t >= end + .1) return e.all ? next() : over();
    const i = Math.max(0, at.findLastIndex(x => x <= t + .1));
    if (i === e.i) return App.frame();
    e.i = i;
    if (!e.text) return App.frame();
    App.render();
    const now = App.find('.say.now');
    if (now) now.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  // 한 편이 끝났다
  function over() {
    a.pause();
    tie(false);
    save();
    if (e.text) { if (e.chosen === null) Store.add('duo', { duo: e.d.id }); e.step = 'read'; } else e.step = 'ask';
    App.render(true);
  }
  // 이어 듣기: 같은 파일에 이어져 있으면 그대로 흘러가게 두고 글만 바꾼다. skip 은 듣다가 건너뛸 때다
  function next(skip) {
    save();
    if (!skip) Store.add('duo', { duo: e.d.id });
    const [file, , end] = plan(e.d), after = DUOS.find(d => plan(d)[0] === file && plan(d)[1][0] > end);
    if (after) { Object.assign(e, { d: after, i: 0, open: new Set() }); if (skip) hop(0); App.render(); return tell(); }
    const files = [...new Set(DUOS.map(d => plan(d)[0]))], to = files[(files.indexOf(file) + 1) % files.length];
    e.d = DUOS.filter(d => plan(d)[0] === to).sort((x, y) => plan(x)[1][0] - plan(y)[1][0])[0];
    tune();
  }
  function again() { e.trouble ? tune(e.i) : hop(e.t - plan(e.d)[1][e.i] > 1.5 ? 0 : -1); }
  function hop(by) {
    const at = plan(e.d)[1];
    if (e.i + by >= at.length) return e.all ? next(true) : over(); // 마지막 말에서 더 넘기면 끝난 것이다
    a.currentTime = Math.max(0, at[Math.max(0, e.i + by)] - .1);
    a.play().catch(() => {});
  }
  function pause() {
    if (e.trouble) return tune(e.i);
    if (a.paused) a.play().catch(() => {}); else a.pause();
  }
  const media = navigator.mediaSession, KEYS = { previoustrack: () => again(), nexttrack: () => e.all ? next(true) : hop(1) };
  function tell() {
    if (media && window.MediaMetadata) media.metadata = new MediaMetadata({ title: e.d.name, artist: e.d.ko, album: '영어 연습', artwork: [{ src: 'src/icon-512.png', sizes: '512x512', type: 'image/png' }] });
  }
  function answer(n) {
    if (e.step !== 'ask') return;
    e.chosen = n;
    e.step = 'read';
    Store.add('duo', { duo: e.d.id, ok: n === e.d.ask.answer });
    App.render(true);
  }

  // ---------- 화면 ----------
  const TROUBLE = { blocked: '아래 단추를 누르면 소리가 나와요.', missing: '소리를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.' };
  // 주고받은 말. 두 사람이 왼쪽과 오른쪽에 선다. 해석은 눌러서 펴 본다
  const bubbles = d => `<div class="talkers">${d.lines.map(([who, en, ko], i) => `<div class="say ${who ? 'you' : ''} ${e.step === 'listen' && i === e.i ? 'now' : ''}">${i && d.lines[i - 1][0] === who ? '' : `<p class="sub">${esc(d.who[who][1])}</p>`}
    <div class="pair"><button data-do="ko" data-i="${i}" aria-expanded="${e.open.has(i)}"><span lang="en">${esc(en)}</span>${e.open.has(i) ? `<span class="sub">${esc(ko)}</span>` : ''}</button>${e.step === 'read' ? play(`duos/${d.id}-${i + 1}`) : ''}</div></div>`).join('')}</div>`;
  const found = d => Store.cards().filter(c => c.find && d.lines.some(([, en]) => P.uses(c, en))).slice(0, 6); // 이 대화에 나온 배울 표현
  const VIEWS = {
    listen() {
      const { d } = e, still = a.paused || e.trouble;
      return `<p class="sub">${about(d)}</p><h1 tabindex="-1" class="ko">${esc(d.ko)}</h1>
        ${e.trouble ? `<p class="sub" role="alert">${TROUBLE[e.trouble]}</p>` : e.text ? '' : `<p class="lead">${e.all ? esc(d.name) : '무슨 이야기인지 짐작하면서 끝까지 들어 보세요.'}</p>`}
        ${e.text ? bubbles(d) : ''}
        <div class="deck ${e.text ? 'low' : ''}"><button class="play" data-do="again" aria-label="방금 한 말 다시 듣기">${icon('back')}</button><button class="play big" data-do="pause" aria-label="${still ? '이어 듣기' : '멈추기'}">${icon(still ? 'play' : 'pause')}</button><button class="play" data-do="skip" aria-label="${e.all ? '다음 대화' : '다음 말'}">${icon('next')}</button></div>
        <div class="row">${e.text ? '' : link('글 보면서 듣기', 'text')}</div>`;
    },
    ask: () => `<div class="question"><h1 tabindex="-1" class="ko">${esc(e.d.ask.q)}</h1>${button('다시 듣기', 'whole')}</div>
      <div class="options">${e.d.ask.options.map((o, i) => `<button class="option" data-do="answer" data-n="${i}"><b aria-hidden="true">${i + 1}</b>${esc(o)}</button>`).join('')}
      <button class="option unsure" data-do="answer" data-n="-1"><b aria-hidden="true">${e.d.ask.options.length + 1}</b>잘 모르겠어요</button></div>`,
    read() {
      const { d, chosen } = e, cards = found(d), right = d.ask.options[d.ask.answer];
      return `<h1 tabindex="-1" class="short">${chosen === null ? esc(d.name) : chosen === d.ask.answer ? '잘 알아들었어요' : '글로 다시 확인해 보세요'}</h1>
        <p class="sub">${chosen === null || chosen === d.ask.answer ? esc(d.ko) : `${esc(d.ask.q)} ${esc(right)}`}</p>
        ${bubbles(d)}
        ${cards.length ? `<section class="card gap"><h2>여기 나온 표현</h2>${cards.map(c => `<p class="key"><strong lang="en">${esc(c.key)}</strong> <span class="sub">${esc(c.ko)}</span></p>`).join('')}</section>` : ''}
        <div class="row">${button('다음 대화', 'following', { main: true, pic: 'play' })}${Store.online ? link('이 대화에서 한 사람이 되어 말하기', 'role') : ''}${link('글 없이 다시 듣기', 'whole')}</div>`;
    }
  };
  App.add('duo', {
    once: true,
    stage: () => e && e.step === 'listen' ? 'listen' : 'rest',
    step() { const n = e && e.d.lines.length; return e && e.step === 'listen' && [(e.i + 1) / n, `${e.i + 1} / ${n}`]; },
    enter() {
      if (!e) return App.show('listen', 'replaceState');
      if (media) for (const k in KEYS) media.setActionHandler(k, KEYS[k]);
      tune();
    },
    leave() {
      if (!e) return;
      tie(false);
      Sound.stop();
      save();
      if (media) { for (const k in KEYS) media.setActionHandler(k, null); media.metadata = null; }
      e = null;
    },
    key(x) {
      const n = Number(x.key);
      if (e.step === 'ask' && n >= 1 && n <= e.d.ask.options.length + 1) { answer(n > e.d.ask.options.length ? -1 : n - 1); return true; }
      if (e.step !== 'listen' || (x.key === ' ' && x.target.tagName === 'BUTTON')) return false;
      if (x.key === ' ') pause(); else if (x.key === 'ArrowLeft') again(); else if (x.key === 'ArrowRight') hop(1); else return false;
      return true;
    },
    view: () => e ? VIEWS[e.step]() : '',
    on: {
      pause, again,
      skip() { if (e.all) next(true); else hop(1); },
      text() { e.text = true; App.render(true); },
      whole() { Object.assign(e, { text: false, chosen: null }); tune(); },
      answer(b) { answer(Number(b.dataset.n)); },
      ko(b) { const i = Number(b.dataset.i); if (!e.open.delete(i)) e.open.add(i); App.render(); },
      following() { start(lineup().find(d => d !== e.d)); },
      role() { Plays.role(e.d); }
    }
  });

  Listen.part('duo', '대화', view, { duo(b) { start(DUOS.find(d => d.id === b.dataset.id)); }, duoAll() { start(lineup()[0], true); } });
  return { next: () => lineup()[0], start };
})();

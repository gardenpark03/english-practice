'use strict';
// 팟캐스트: 방송 고르기(듣기 화면의 한 갈래), 방송 하나의 편 목록(show), 듣기(pod). 목록은 src/pods.js 와 src/episodes.js 에 있다.
// 소리는 방송을 만든 곳에서 바로 튼다. 앱은 어디까지 들었는지만 기록한다
const Pods = (() => {
  const { esc, button, link, icon } = App;
  const P = Practice, a = Sound.player;
  const { shows } = PODS, FROM = { US: '미국', UK: '영국', CA: '캐나다' };
  const byId = Object.fromEntries(shows.map(s => [s.id, s]));
  const fresh = {}; // 이번에 새로 읽은 편 목록
  const list = s => fresh[s.id] || EPISODES[s.id] || [];
  const typical = s => { const m = list(s).map(e => e[2]).sort((x, y) => x - y); return m[m.length >> 1] || 0; };
  const about = s => `${s.level}단계, ${FROM[s.accent]}${typical(s) ? `, 한 편 ${typical(s)}분쯤` : ''}`;
  const clock = t => { const s = Math.max(0, Math.round(t)), h = Math.floor(s / 3600); return `${h ? `${h}:` : ''}${String(Math.floor(s / 60) % 60).padStart(h ? 2 : 1, '0')}:${String(s % 60).padStart(2, '0')}`; };

  // 편마다 어디까지 들었는지. 주소는 바뀔 수 있어서 제목으로 알아본다
  function heard() {
    const out = {};
    for (const e of Store.events) if (e.pod) {
      const k = `${e.pod}|${e.ep}`, was = out[k] || {};
      if (e.t === 'ears') out[k] = { pos: e.pos, last: e.at, done: e.end || was.done || false };
      if (e.t === 'feel') out[k] = { ...was, pos: 0, last: e.at, done: true };
    }
    return out;
  }
  const state = (s, ep, h = heard()) => h[`${s.id}|${ep[0]}`];
  const left = (ep, st) => st && st.done ? '들었어요' : st && st.pos > 30 ? `${Math.max(1, Math.round(ep[2] - st.pos / 60))}분 남음` : `${ep[2]}분`;

  // 표지. 그림이 없거나 못 불러오면 이름으로 그린다
  const cover = (s, more = '') => `<span class="cover ${more}">${s.art ? `<img src="${esc(s.art)}" alt="" loading="lazy" referrerpolicy="no-referrer" data-name="${esc(s.name)}">` : `<b lang="en">${esc(s.name)}</b>`}</span>`;
  document.getElementById('app').addEventListener('error', ({ target: img }) => {
    if (img.parentElement && img.parentElement.classList.contains('cover')) img.parentElement.innerHTML = `<b lang="en">${esc(img.dataset.name)}</b>`;
  }, true);

  // ---------- 고르기 ----------
  const liked = s => s.topics.some(t => Store.topics().includes(t));
  // 지금 들을 만한 한 편: 듣던 것 → 좋아하는 분야에서 내 단계에 가깝고 30분이 안 되는 안 들은 것. 방송은 날마다 돌아간다
  function pick() {
    const h = heard(), all = shows.flatMap(s => list(s).map(ep => [s, ep]));
    const half = all.filter(([s, ep]) => { const st = state(s, ep, h); return st && !st.done && st.pos > 30; }).sort((x, y) => state(...y, h).last - state(...x, h).last)[0];
    if (half) return half;
    const now = Listen.level(), day = P.dayOf(Date.now()), far = s => Math.abs(s.level - now);
    for (const some of [shows.filter(s => liked(s) && far(s) <= 1), shows.filter(s => far(s) <= 1), shows]) {
      for (const s of P.turn(some, day)) { const ep = list(s).find(e => e[2] <= 30 && !(state(s, e, h) || {}).done); if (ep) return [s, ep]; }
    }
    return [shows[0], list(shows[0])[0]];
  }
  let topic = null; // 고른 분야. 고르기 전에는 모두 보여 준다
  const row = s => `<button class="show" data-do="program" data-id="${s.id}">${cover(s)}<span class="what"><b lang="en">${esc(s.name)}</b><span class="sub">${about(s)}</span><span class="sub why">${esc(s.why)}</span></span></button>`;
  function view() {
    const on = Store.topics(), now = Listen.level(), [s, ep] = pick(), st = state(s, ep);
    const topics = [...on, ...Object.keys(TOPICS).filter(t => !on.includes(t))].filter(t => shows.some(x => x.topics.includes(t)));
    const some = shows.filter(x => !topic || x.topics.includes(topic)).sort((x, y) => liked(y) - liked(x));
    const levels = [...new Set(some.map(x => x.level))].sort((x, y) => Math.abs(x - now) - Math.abs(y - now) || x - y); // 내 단계부터
    return `${App.tile('listen', `<span lang="en">${esc(ep[0])}</span>`, `${esc(s.name)}, ${left(ep, st)}<br>걷거나 버스를 탈 때 듣기 좋은 진짜 방송이에요.`, st && !st.done ? '이어 듣기' : '듣기 시작', 'episode', { pic: 'ears', art: cover(s, 'big'), id: s.id, ep: ep[0] })}
      <div class="pick"><div class="chips" role="group" aria-label="분야"><button data-do="podTopic" data-topic="" aria-pressed="${!topic}">모두</button>${topics.map(t =>
        `<button data-do="podTopic" data-topic="${t}" aria-pressed="${t === topic}">${TOPICS[t]}</button>`).join('')}</div></div>
      ${levels.map(l => `<section class="shelf"><div class="head"><h2>${l}단계${l === now ? '<span class="sub">, 내 단계</span>' : ''}</h2></div><div class="shows">${some.filter(x => x.level === l).map(row).join('')}</div></section>`).join('')}
      <p class="sub foot">방송은 만든 곳의 서버에서 바로 틀어요. 그래서 그곳에서는 누군가 이 편을 들었다는 것과 이 기기의 인터넷 주소를 알 수 있어요. 단계는 어림이에요.</p>`;
  }

  // ---------- 새 편 읽기 ----------
  // 노트북에서는 서버가 대신 읽어 주고, 휴대폰에서는 바로 읽을 수 있게 열어 둔 방송만 읽는다. 새 편은 앞쪽에 있어서 앞부분만 받고 끊는다
  const tried = new Set();
  async function refresh(s) {
    const url = Store.online ? `api/feed?id=${s.id}` : s.live ? s.feed : null;
    if (!url || tried.has(s.id)) return;
    tried.add(s.id);
    try {
      const stop = new AbortController(), late = setTimeout(() => stop.abort(), 12e3);
      const r = await fetch(url, { signal: stop.signal, referrerPolicy: 'no-referrer', credentials: 'omit' });
      if (!r.ok) throw new Error(r.status);
      const from = r.body.getReader(), read = new TextDecoder();
      let text = '';
      for (;;) { const { done, value } = await from.read(); if (value) text += read.decode(value, { stream: true }); if (done || text.length > 5e5) break; }
      clearTimeout(late);
      stop.abort();
      const got = PODS.parse(text, s);
      if (!got.length || JSON.stringify(got) === JSON.stringify(list(s))) return;
      fresh[s.id] = got;
    } catch { tried.delete(s.id); return; /* 적어 둔 목록을 그대로 보여 준다 */ }
    if (open === s && App.screen === 'show') App.fill('#eps', rows(s));
  }

  // ---------- 방송 하나 ----------
  let open = null;
  const day = d => new Date(`${d}T12:00`).toLocaleDateString('ko-KR', { ...(d.slice(0, 4) === String(new Date().getFullYear()) ? {} : { year: 'numeric' }), month: 'long', day: 'numeric' });
  const rows = s => { const h = heard(); return list(s).map(ep => { const st = state(s, ep, h); return `<button class="ep ${st && st.done ? 'done' : ''}" data-do="episode" data-id="${s.id}" data-ep="${esc(ep[0])}"><span><b lang="en">${esc(ep[0])}</b><span class="sub">${day(ep[1])}, ${left(ep, st)}</span></span>${icon('play')}</button>`; }).join(''); };
  App.add('show', {
    enter() { if (open) refresh(open); else App.show('listen', 'replaceState'); },
    view: () => open ? `<header class="program">${cover(open, 'big')}<div><h1 tabindex="-1" class="short" lang="en">${esc(open.name)}</h1><p class="sub">${about(open)}</p><p class="gap">${esc(open.why)}</p>
        <div class="row"><a class="link" href="${esc(open.site)}" target="_blank" rel="noopener noreferrer">방송 홈페이지</a></div></div></header>
      <section class="card list" id="eps">${rows(open)}</section>` : '',
    on: { episode }
  });

  // ---------- 듣기 ----------
  let e = null; // { show, ep, heard, t, trouble, lost, slow, rate, ended, asking, feel }. heard 는 아직 기록에 안 남긴 시간(초)
  const from = document.querySelector('meta[name=referrer]'), POLICY = from.content; // 듣는 동안에는 이 앱의 주소를 방송 서버에 알리지 않는다
  function episode(b) {
    const s = byId[b.dataset.id];
    start(s, list(s).find(x => x[0] === b.dataset.ep));
  }
  function start(show, ep) {
    open = show;
    const now = { show, ep, heard: 0, t: 0, rate: 1 };
    if (App.screen === 'pod') { shut(); e = now; tune(); } else { e = now; App.show('pod'); }
  }
  const still = () => a.paused || !!e.trouble;
  const long = () => Number.isFinite(a.duration) ? a.duration : e.ep[2] * 60;
  function tune() {
    const st = state(e.show, e.ep), at = st && !st.done && st.pos > 30 ? st.pos - 5 : 0;
    Object.assign(e, { trouble: null, t: at, ended: false, asking: false, feel: null });
    a.src = `${e.ep[3]}${at ? `#t=${at}` : ''}`;
    a.defaultPlaybackRate = a.playbackRate = e.rate;
    a.play().catch(x => { if (e && x.name === 'NotAllowedError') { e.trouble = 'blocked'; App.render(); } });
    App.render(true);
    tell();
  }
  // 20초마다, 그리고 멈출 때마다 어디까지 들었는지 남긴다
  function save(end) {
    if (e.heard >= 5 || end) Store.add('ears', { pod: e.show.id, ep: e.ep[0], sec: Math.round(e.heard), pos: end ? 0 : Math.round(e.t), ...(end ? { end: true } : {}) });
    e.heard = 0;
  }
  function follow() {
    const t = a.currentTime;
    if (t > e.t && t - e.t < 3) e.heard += (t - e.t) / (a.playbackRate || 1);
    e.t = t;
    if (e.heard >= 20) save();
    if (e.slow && t > e.slow) { e.slow = null; a.playbackRate = e.rate; }
    paint();
  }
  function paint() {
    const bar = App.find('#at');
    if (!bar) return;
    if (!bar.matches(':active')) { bar.max = Math.round(long()); bar.value = e.t; bar.style.setProperty('--part', `${Math.min(100, e.t / long() * 100)}%`); }
    App.find('#gone').textContent = clock(e.t);
    App.find('#left').textContent = `-${clock(long() - e.t)}`;
    if (App.find('#help')) App.find('#help').innerHTML = helpText();
  }
  function hop(by) { if (!e.trouble) { a.currentTime = Math.max(0, Math.min(long() - 1, a.currentTime + by)); e.t = a.currentTime; paint(); } }
  function pause() {
    if (e.trouble) return tune();
    if (a.paused) a.play().catch(() => {}); else a.pause();
  }
  // 같은 곳을 또 못 들으면 5초 뒤로 → 느리게 → 10초 앞부터 느리게
  const HELP = [['못 들었어요', '5초 뒤로'], ['그래도 못 들었어요', '같은 곳을 느리게'], ['아직 모르겠어요', '조금 앞부터 느리게']];
  const nth = () => e.lost && Date.now() - e.lost.when < 45e3 && Math.abs(e.t - e.lost.at) < 15 ? Math.min(e.lost.step, 2) : 0;
  const helpText = () => { const [ask, does] = HELP[nth()]; return `<b>${ask}</b><span>${does}</span>`; };
  function help() {
    if (e.trouble) return tune();
    const step = nth(), at = step ? e.lost.at : a.currentTime, from = Math.max(0, at - [5, 5, 12][step]);
    e.lost = { at, step: step + 1, when: Date.now() };
    if (step) { a.playbackRate = .8; e.slow = at + 1; }
    a.currentTime = from;
    e.t = from;
    a.play().catch(() => {});
    paint();
  }
  const SPEEDS = [.8, .9, 1, 1.2];
  const on = {
    timeupdate: follow,
    play: () => App.render(), playing() { if (e.trouble) { e.trouble = null; App.render(); } },
    pause() { save(); App.render(); },
    ended() { save(true); e.ended = true; App.render(true); },
    error() { e.trouble = 'missing'; App.render(); }
  };
  const TROUBLE = { blocked: '아래 단추를 누르면 소리가 나와요.', missing: '이 편을 불러오지 못했어요. 인터넷을 확인하거나 다른 편을 골라 주세요.' };
  // 잠긴 화면에서도 멈추고 되감을 수 있게 한다
  const media = navigator.mediaSession, KEYS = { previoustrack: () => hop(-15), nexttrack: () => hop(15), seekbackward: () => hop(-15), seekforward: () => hop(15) };
  function tell() {
    if (!media || !window.MediaMetadata) return;
    media.metadata = new MediaMetadata({ title: e.ep[0], artist: e.show.name, album: '영어 연습', artwork: [{ src: e.show.art || 'src/icon-512.png' }] });
  }
  function shut() { if (!e.ended) save(); }
  // 다음에 들을 것: 같은 방송의 안 들은 다음 편, 없으면 오늘의 한 편
  function next() {
    const h = heard(), more = list(e.show).find(x => x !== e.ep && !(state(e.show, x, h) || {}).done);
    if (more) start(e.show, more); else start(...pick());
  }

  App.add('pod', {
    once: true,
    stage: 'listen',
    art: () => e && e.show.art,
    step() { const sec = P.spent(Store.events, P.dayOf(Date.now())).listen + (e ? e.heard : 0); return [sec / P.GOAL, `오늘 ${App.minutes(sec)} / 20분`]; },
    enter() {
      if (!e) return App.show('listen', 'replaceState');
      Sound.stop();
      from.content = 'no-referrer';
      for (const k in on) a.addEventListener(k, on[k]);
      if (media) for (const k in KEYS) media.setActionHandler(k, KEYS[k]);
      tune();
    },
    leave() {
      for (const k in on) a.removeEventListener(k, on[k]);
      shut();
      a.pause();
      a.removeAttribute('src'); // 나간 뒤에도 뒤에서 계속 받지 않게 한다
      a.load();
      from.content = POLICY;
      if (media) { for (const k in KEYS) media.setActionHandler(k, null); media.metadata = null; }
      e = null;
    },
    key(x) {
      if (!e || e.ended || e.asking || /^(BUTTON|INPUT|A)$/.test(x.target.tagName) && x.key === ' ') return false;
      if (x.key === ' ') pause(); else if (x.key === 'ArrowLeft') help(); else if (x.key === 'ArrowRight') hop(15); else return false;
      return true;
    },
    view() {
      if (!e) return '';
      const name = `<div class="program">${cover(e.show, 'big')}<div><p class="sub" lang="en">${esc(e.show.name)}</p><h1 tabindex="-1" class="short" lang="en">${esc(e.ep[0])}</h1></div></div>`;
      if (e.feel) return `${name}<p class="lead" role="status">${esc(e.feel)}</p><div class="row">${button('다음 편 듣기', 'next', { main: true, pic: 'play' })}${Store.online ? link('들은 내용을 영어로 이야기하기', 'retell') : ''}${link('이 방송의 다른 편', 'go', { to: 'show' })}</div>`;
      if (e.ended || e.asking) return `${name}<h2 class="gap">얼마나 알아들었나요?</h2><p class="sub">대답에 따라 다음에 권할 단계를 맞춰요.</p>
        <div class="feels">${[['most', '거의 다'], ['half', '절반쯤'], ['little', '거의 못']].map(([k, t]) => button(t, 'feel', { feel: k })).join('')}</div>`;
      return `${name}${e.trouble ? `<p class="sub gap" role="alert">${TROUBLE[e.trouble]}</p>` : ''}
        <div class="seek"><input type="range" id="at" min="0" max="${Math.round(long())}" value="${e.t}" step="1" aria-label="들을 곳" style="--part:${Math.min(100, e.t / long() * 100)}%"><span id="gone">${clock(e.t)}</span><span id="left">-${clock(long() - e.t)}</span></div>
        <div class="deck"><button class="play" data-do="back15" aria-label="15초 뒤로">${icon('back15')}</button><button class="play big" data-do="pause" aria-label="${still() ? '이어 듣기' : '멈추기'}">${icon(still() ? 'play' : 'pause')}</button><button class="play" data-do="on15" aria-label="15초 앞으로">${icon('on15')}</button></div>
        <button class="btn main help" data-do="help" id="help">${helpText()}</button>
        <div class="row"><div class="seg rates" role="group" aria-label="빠르기">${SPEEDS.map(r => `<button data-do="rate" data-rate="${r}" aria-pressed="${r === e.rate}">${r === 1 ? '보통' : `${r}배`}</button>`).join('')}</div>${link('여기까지 듣고 마치기', 'stop')}</div>`;
    },
    on: {
      pause, help, next, episode,
      back15() { hop(-15); }, on15() { hop(15); },
      rate(b) { e.rate = Number(b.dataset.rate); e.slow = null; a.playbackRate = a.defaultPlaybackRate = e.rate; App.render(); },
      stop() { a.pause(); e.asking = true; App.render(true); },
      feel(b) {
        Store.add('feel', { pod: e.show.id, ep: e.ep[0], feel: b.dataset.feel });
        e.feel = Store.level() ? LevelScreens.feel(b.dataset.feel, e.show.level) : '기록했어요.';
        e.ended = true;
        App.render(true);
      },
      retell() { Speak.retell({ title: `${e.show.name}: ${e.ep[0]}`, heard: true }); }
    }
  });
  // 막대를 밀어서 옮기기
  document.getElementById('app').addEventListener('input', x => { if (x.target.id === 'at' && e) { x.target.style.setProperty('--part', `${x.target.value / x.target.max * 100}%`); App.find('#gone').textContent = clock(x.target.value); } });
  document.getElementById('app').addEventListener('change', x => { if (x.target.id === 'at' && e && !e.trouble) { a.currentTime = Number(x.target.value); e.t = a.currentTime; paint(); } });

  Listen.part('pod', '팟캐스트', view, {
    episode, podTopic(b) { topic = b.dataset.topic || null; App.render(); },
    program(b) { open = byId[b.dataset.id]; App.show('show'); }
  });
  return { line() { const [s, ep] = pick(); return `${s.name}, ${left(ep, state(s, ep))}`; } };
})();

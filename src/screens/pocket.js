'use strict';
// 서버가 없는 휴대폰에서 쓰는 화면. 소리 내어 말하는 대신 표현을 눈으로 보고(book) 이어서 듣는다(ears).
// 화면이 잠겨도 끊기지 않게, 한 편이 통째로 든 긴 음성을 튼다. 음성과 차례표(TRACKS)는 tools/make_tracks.py 가 만든다
const Pocket = (() => {
  const { esc, button, play } = App;
  const P = Practice, a = Sound.player;
  const byId = Object.fromEntries(CARDS.cards.map(c => [c.id, c]));
  const topic = t => t === 'daily' ? '매일 쓰는 말' : TOPICS[t];
  const of = t => TRACKS.filter(x => x.topic === t);
  const name = t => topic(t.topic) + (of(t.topic).length > 1 ? ` ${t.part}편` : '');

  // 어디까지 들었는지. now 는 듣던 편, at 은 편마다 듣던 자리(초)
  const KEY = 'english.ears';
  let mem = { now: null, at: {} };
  try { mem = { ...mem, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* 처음부터 듣는다 */ }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch { /* 이 창에서만 기억한다 */ } };

  // 들을 차례. 매일 쓰는 말, 고른 분야, 그 밖의 분야를 한 편씩 돌아간다
  function lineup() {
    const on = Store.topics(), rest = Object.keys(TOPICS).filter(t => !on.includes(t));
    return P.weave([of('daily'), P.weave(on.map(of)), P.weave(rest.map(of))]);
  }
  const now = () => TRACKS.find(t => t.id === mem.now) || lineup()[0];
  const tile = (t = now()) => App.tile('listen', name(t), `표현 ${t.cards.length}개, ${Math.round(t.sec / 60)}분. 상대 말을 듣고 속으로 먼저 대답해 보세요. 3초 뒤에 대답이 나와요.`,
    mem.at[t.id] ? '이어 듣기' : '듣기 시작', 'hear', { pic: 'ears', track: t.id });
  function hear(b) { mem.now = b.dataset.track; App.show('ears'); }
  const note = '<p class="sub foot">영어 목소리는 사람이 아니라 컴퓨터가 만들었고(Supertonic), 예문은 AI가 썼어요. 공부한 기록은 이 휴대폰에만 남아요.</p>';

  // ---------- 이어 듣기 ----------
  let e = null; // { track, i, say, t, heard, trouble }. i 는 몇 번째 장면인지, say 는 대답이 나왔는지, heard 는 아직 기록에 안 남긴 시간(초)
  const TROUBLE = { blocked: '아래 단추를 누르면 소리가 나와요.', missing: '소리를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.' };
  const row = () => e.track.plan[e.i];
  const now3 = () => { const [i, scene] = row(), card = byId[e.track.cards[i]]; return [card, ...card.scenes[scene]]; };

  function tune(track) {
    const at = mem.at[track.id] || 0;
    Object.assign(e, { track, i: Math.max(0, track.plan.findLastIndex(r => r[2] <= at + .05)), say: false, t: at, trouble: null });
    mem.now = track.id;
    keep();
    a.src = `audio/tracks/${track.id}.m4a#t=${at}`;
    a.playbackRate = a.defaultPlaybackRate = 1;
    a.play().catch(x => { if (e && x.name === 'NotAllowedError') { e.trouble = 'blocked'; App.render(); } });
    App.render();
    tell();
  }
  // 소리가 나아가는 대로 화면의 글을 바꾼다
  function follow() {
    const t = a.currentTime, i = Math.max(0, e.track.plan.findLastIndex(r => r[2] <= t + .05)), say = t >= e.track.plan[i][3];
    if (t > e.t && t - e.t < 3) e.heard += t - e.t;
    e.t = t;
    if (i === e.i && say === e.say) return;
    Object.assign(e, { i, say });
    mem.at[e.track.id] = row()[2];
    keep();
    App.render();
    tell();
  }
  function after() {
    const list = lineup();
    delete mem.at[e.track.id];
    tune(list[(list.indexOf(e.track) + 1) % list.length]);
  }
  function hop(by) {
    if (e.i + by >= e.track.plan.length) return after();
    const at = e.track.plan[Math.max(0, e.i + by)][2];
    if (!e.trouble) { a.currentTime = at; return; }
    mem.at[e.track.id] = at;
    tune(e.track);
  }
  const still = () => a.paused || !!e.trouble; // 소리를 못 불러와도 브라우저는 트는 중이라고 한다
  function pause() {
    if (e.trouble) return tune(e.track);
    if (!a.paused) return a.pause();
    a.play().catch(() => {});
  }
  function log() {
    if (e.heard >= 5) Store.add('ears', { track: e.track.id, sec: Math.round(e.heard) });
    e.heard = 0;
  }
  // 잠긴 화면에 지금 장면을 보여 주고, 거기 있는 단추로도 넘길 수 있게 한다
  const media = navigator.mediaSession;
  function tell() {
    if (!media || !window.MediaMetadata) return;
    const [card, ko] = now3();
    media.metadata = new MediaMetadata({ title: e.say ? card.key : ko, artist: e.say ? card.ko : '속으로 먼저 대답해 보세요', album: name(e.track), artwork: [{ src: 'src/icon-512.png', sizes: '512x512', type: 'image/png' }] });
  }
  const KEYS = { previoustrack: () => hop(a.currentTime - row()[2] > 2 ? 0 : -1), nexttrack: () => hop(1) };
  const on = {
    timeupdate: follow, ended: after,
    play: () => App.render(),
    pause() { log(); App.render(); },
    error() { e.trouble = 'missing'; App.render(); }
  };

  App.add('ears', {
    enter() {
      e = { heard: 0 };
      Sound.stop();
      for (const k in on) a.addEventListener(k, on[k]);
      if (media) for (const k in KEYS) media.setActionHandler(k, KEYS[k]);
      tune(now());
    },
    leave() {
      for (const k in on) a.removeEventListener(k, on[k]);
      a.pause();
      log();
      if (media) { for (const k in KEYS) media.setActionHandler(k, null); media.metadata = null; }
      e = null;
    },
    stage: 'listen',
    step: () => e && e.track && [(e.i + 1) / e.track.plan.length, `${e.i + 1} / ${e.track.plan.length}`],
    view() {
      if (!e || !e.track) return '';
      const [card, ko, cue, line] = now3();
      return `${e.trouble ? `<p class="sub" role="alert">${TROUBLE[e.trouble]}</p>` : `<p class="sub">${name(e.track)}</p>`}<h1 tabindex="-1" class="ko">${esc(ko)}</h1>
        <section class="said"><p class="sub">상대</p><p lang="en" class="line">${esc(cue)}</p></section>
        <section class="card best hear ${e.say ? '' : 'veiled'}"><p class="sub">원어민이라면</p><p lang="en" class="line">${Speak.lit(card, line)}</p><p class="key"><strong lang="en">${esc(card.key)}</strong> ${esc(card.ko)}</p>${e.say ? '' : '<p class="line quiet">속으로 먼저 대답해 보세요</p>'}</section>
        <div class="row">${button('다시', 'again')}${button(still() ? '이어 듣기' : '멈추기', 'pause', { main: true, pic: still() ? 'play' : 'pause' })}${button('다음', 'skip')}</div>`;
    },
    on: { pause, again() { hop(0); }, skip() { hop(1); } }
  });

  // ---------- 표현 보기 ----------
  let shown = null; // 고른 편. 고르기 전에는 듣던 편을 보여 준다
  const one = c => `<details><summary><span><strong lang="en">${esc(c.key)}</strong> <span class="sub">${esc(c.ko)}</span></span></summary>
    <p class="sub">${esc(c.note)}</p>
    ${c.scenes.map(([ko, cue, line], i) => `<div class="scene"><p class="sub">${esc(ko)}</p>
      <div class="pair"><p lang="en">${esc(cue)}</p>${play(`cards/${c.id}-${i + 1}-cue`, { label: '상대 말 듣기' })}</div>
      <div class="pair"><p lang="en"><b>${Speak.lit(c, line)}</b></p>${play(`cards/${c.id}-${i + 1}-line`, { label: '대답 듣기' })}</div></div>`).join('')}</details>`;

  App.add('book', {
    leave: Sound.stop,
    view() {
      const t = shown || now(), all = of(t.topic), mine = Store.topics();
      return `<h1 tabindex="-1">표현</h1>
        <div class="pick"><div class="chips" role="group" aria-label="분야">${['daily', ...mine, ...Object.keys(TOPICS).filter(k => !mine.includes(k))].map(k =>
          `<button data-do="topic" data-topic="${k}" aria-pressed="${k === t.topic}">${topic(k)}</button>`).join('')}</div>
        ${all.length > 1 ? `<div class="seg" role="group" aria-label="편">${all.map(x => `<button data-do="part" data-track="${x.id}" aria-pressed="${x === t}">${x.part}편</button>`).join('')}</div>` : ''}</div>
        ${tile(t)}
        <section class="card list gap">${t.cards.map(id => one(byId[id])).join('')}</section>${note}`;
    },
    on: {
      hear,
      topic(b) { const all = of(b.dataset.topic); shown = all.find(t => t.id === mem.now) || all.find(t => mem.at[t.id]) || all[0]; Sound.stop(); App.render(); },
      part(b) { shown = TRACKS.find(t => t.id === b.dataset.track); Sound.stop(); App.render(); }
    }
  });

  return { tile, hear, note };
})();

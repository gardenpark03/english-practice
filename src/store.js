'use strict';
// 기록. 있었던 일을 하나씩 쌓기만 하고, 화면에 보일 숫자는 Practice 가 그때그때 계산한다.
// 앱으로 열면 app/data/log.jsonl 에, 서버 없이 열면(휴대폰, 파일로 열기) 이 브라우저에 저장한다.
const Store = (() => {
  const KEY = 'english.log';          // 서버 없이 쌓은 기록, 또는 서버에 아직 못 보낸 기록
  const OLD = 'english.listening';    // 처음 버전이 듣기 단계를 저장하던 자리
  const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* 저장이 막힌 브라우저에서는 이 창에서만 기억한다 */ } };
  let events = [], unsent = [], online = false, lost = false;

  async function load() {
    const local = read(KEY) || [];
    try {
      if (!/^(127\.0\.0\.1|localhost)$/.test(location.hostname)) throw new Error('web'); // 서버는 이 맥 안에만 있다. 웹에 올린 화면에서는 찾지 않는다
      const r = await fetch('api/state');
      if (!r.ok) throw new Error(r.status);
      events = (await r.json()).events;
      online = true;
      const known = new Set(events.map(e => e.id));
      unsent = local.filter(e => !known.has(e.id));
      events.push(...unsent);
      send();
      setInterval(async () => { // 화면이 열려 있는 동안 서버가 꺼지지 않게 한다
        try { await fetch('api/ping'); alive(true); send(); } catch { alive(false); }
      }, 60e3);
    } catch { events = local; }
    const old = read(OLD);
    if (!level() && old && old.level >= Level.MIN && old.level <= Level.MAX) add('level', { level: old.level, from: old.from, run: old.run });
  }

  function alive(yes) {
    if (lost === !yes) return;
    lost = !yes;
    document.getElementById('lost').hidden = yes;
  }
  async function send() {
    const now = unsent.slice();
    if (!now.length) return;
    try {
      const r = await fetch('api/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(now), keepalive: true });
      if (!r.ok) throw new Error(r.status);
      const sent = new Set(now.map(e => e.id));
      unsent = unsent.filter(e => !sent.has(e.id));
      write(KEY, unsent);
      alive(true);
    } catch (e) { if (e instanceof TypeError) alive(false); /* 브라우저에 남아 있어서 다음에 다시 보낸다 */ }
  }
  function add(t, data) {
    const e = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), t, at: Date.now(), ...data };
    events.push(e);
    if (t === 'topics') chosen = null;
    if (online) unsent.push(e);
    write(KEY, online ? unsent : events);
    if (online) send();
    return e;
  }

  const last = t => { for (let i = events.length - 1; i >= 0; i--) if (events[i].t === t) return events[i]; return null; };
  const level = () => last('level');
  // 고른 분야. 손대기 전에는 처음에 말해 준 관심사로 시작한다. 영상마다 물어보므로 한 번 찾은 것을 기억해 둔다
  let chosen = null;
  const topics = () => chosen = chosen || (last('topics') || { on: ['fit', 'ai', 'dev'] }).on;
  // 직접 만든 표현은 기록에서 꺼낸다. 새로 만든 것을 먼저 배운다
  function cards() {
    const gone = new Set();
    for (const e of events) if (e.t === 'drop') { if (e.back) gone.delete(e.card); else gone.add(e.card); } // back 은 뺀 것을 되돌린 것이다
    const mine = events.filter(e => e.t === 'card').map(e => ({ ...e.card, id: e.id, mine: true }));
    return [...mine, ...CARDS.cards].filter(c => !gone.has(c.id));
  }

  async function post(path, body) {
    let r;
    try { r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); }
    catch { alive(false); throw new Error('lost'); }
    const out = await r.json();
    if (!r.ok) throw new Error(out.error || 'fail');
    return out;
  }

  // 화면에서 난 잘못을 서버에 적어 둔다. 휴대폰에는 적을 곳이 없다
  function oops(screen, why) { if (online) fetch('api/oops', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ screen, why }), keepalive: true }).catch(() => {}); }

  return {
    load, add, level, topics, cards, post, alive, oops,
    get events() { return events; },
    get online() { return online; }
  };
})();

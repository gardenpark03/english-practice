'use strict';
// 소리 틀기
const Sound = (() => {
  const player = new Audio();
  let playing = null, settle = null;

  // 끝까지 나오면 'ended', 멈추면 'stopped', 브라우저가 막으면 'blocked', 파일이 없으면 'missing' 을 돌려준다
  function play(clip, { src, rate = 1 } = {}) {
    stop();
    return new Promise(done => {
      const mine = how => {
        if (settle !== mine) return;
        settle = playing = null;
        paint();
        done(how);
      };
      settle = mine;
      playing = clip;
      player.onended = () => mine('ended');
      player.onerror = () => mine('missing');
      player.src = src || `audio/${clip}.m4a`;
      player.defaultPlaybackRate = player.playbackRate = rate;
      player.play().catch(e => { if (e.name !== 'AbortError') mine(e.name === 'NotAllowedError' ? 'blocked' : 'missing'); });
      paint();
    });
  }
  function stop() {
    player.pause();
    if (settle) settle('stopped');
  }
  function toggle(b) {
    const { clip, src, rate } = b.dataset;
    if (playing === clip) stop(); else play(clip, { src, rate: Number(rate) || 1 });
  }
  function paint() {
    for (const b of document.querySelectorAll('[data-clip]')) {
      const on = b.dataset.clip === playing;
      b.classList.toggle('on', on);
      b.setAttribute('aria-label', on ? '멈추기' : b.dataset.label);
    }
  }
  // 아이폰은 손가락이 닿은 바로 그때 튼 적이 있는 재생기만 나중에도 소리를 내게 해 준다. 화면이 바뀐 뒤에 틀면 늦으므로 처음 누를 때 조용한 소리를 한 번 튼다
  let open = false;
  function unlock() {
    if (open || !player.paused) return;
    open = true;
    player.src = Mic.url({ pcm: new Float32Array(2400), rate: 24000 });
    player.play().catch(e => { if (e.name === 'NotAllowedError') open = false; });
  }
  return { play, stop, toggle, paint, unlock, player };
})();

// 마이크
const Mic = (() => {
  let ctx = null, stream = null, take = null, opening = null, wanted = false;

  // 허락을 받고 마이크를 연다. 실패하면 'blocked' 나 'none' 을 던진다
  function open() {
    wanted = true;
    return opening = opening || begin().finally(() => { opening = null; });
  }
  async function begin() {
    if (stream && stream.active && ctx.state !== 'closed') { if (ctx.state === 'suspended') await ctx.resume(); return; }
    let got;
    try {
      got = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    } catch (e) { throw new Error(e.name === 'NotFoundError' ? 'none' : 'blocked'); }
    if (!wanted) { got.getTracks().forEach(t => t.stop()); throw new Error('closed'); } // 허락을 기다리는 동안 화면을 나갔다
    stream = got;
    ctx = new AudioContext();
    await ctx.audioWorklet.addModule('src/mic-worklet.js');
    if (!ctx) throw new Error('closed');
    const node = new AudioWorkletNode(ctx, 'take', { numberOfOutputs: 0 });
    node.port.onmessage = e => { if (take) take(e.data); };
    ctx.createMediaStreamSource(stream).connect(node);
  }
  function close() {
    wanted = false;
    if (take) take(null);
    if (stream) stream.getTracks().forEach(t => t.stop());
    if (ctx) ctx.close();
    stream = ctx = null;
  }

  // 녹음한다. 말을 하고 hush 초 조용하면, 또는 wait 초 동안 말이 없으면 저절로 멈춘다(초 단위).
  // ask 와 enough 를 주면 말이 끊길 때마다 뒤에서 미리 받아써 본다. enough(받아쓴 것) 는 몇 초 조용하면 다 말한 것으로 볼지를 돌려준다. 그래서 다 말했으면
  // 빨리 넘어가고, 할 말을 고르느라 멈춘 것이면 hush 까지 기다린다.
  // done 은 { pcm, rate, spoke, sec, heard } 를 돌려준다. spoke 는 말소리가 있었는지, heard 는 미리 받아쓴 것. 닫아서 끝났으면 null
  const EARLY = 0.6;
  function record({ wait = 10, hush = 2.5, most = 40, onLevel = () => {}, ask = null, enough = null } = {}) {
    const rate = ctx.sampleRate, chunks = [];
    let n = 0, floor = 0.01, run = 0, spoke = false, quietAt = 0, early = null, finish;
    const done = new Promise(r => { finish = r; });
    const all = () => {
      const pcm = new Float32Array(n);
      let at = 0;
      for (const c of chunks) { pcm.set(c, at); at += c.length; }
      return { pcm, rate, spoke, sec: n / rate };
    };
    const end = closed => {
      take = null;
      onLevel(0);
      finish(closed ? null : { ...all(), heard: early && early.at === quietAt ? early.heard : null }); // 미리 받아쓴 뒤에 말을 더 했으면 쓰지 않는다
    };
    function peek() {
      const mine = early = { at: quietAt, heard: hear(all(), ask), soon: hush, busy: true };
      mine.heard.then(h => { mine.soon = enough(h) || hush; if (!h.text && quietAt === mine.at) spoke = false; }, () => {}).then(() => { mine.busy = false; }); // 말이 아니라 자판이나 기침 소리였으면 말하기를 계속 기다린다
    }
    take = chunk => {
      if (!chunk) return end(true);
      chunks.push(chunk);
      n += chunk.length;
      let sum = 0;
      for (const v of chunk) sum += v * v;
      const level = Math.sqrt(sum / chunk.length), now = n / rate;
      floor = Math.min(level + 0.0005, floor * 1.004); // 주변 소음. 조용해지면 바로 내려가고 천천히 올라간다
      if (level > Math.max(0.006, floor * 3)) { run++; if (run >= 3) { spoke = true; quietAt = now; } } else run = 0;
      onLevel(Math.min(1, level * 9));
      const quiet = now - quietAt, known = early && early.at === quietAt;
      if (now > most || (spoke ? quiet > (known ? early.soon : hush) : now > wait)) return end();
      if (enough && spoke && !known && !(early && early.busy) && quiet > EARLY) peek(); // 한 번에 하나만 받아쓴다. 밀리면 정작 다 말한 뒤에 오래 기다린다
    };
    return { done, stop: () => { if (take) end(); } };
  }

  // 받아쓴다. before 는 상대가 바로 앞에 한 말, want 는 하려던 문장, key 는 그 안의 핵심 표현이다(server/voice.py 의 _listen).
  // 고른 분야와, 전에 잘못 들려서 고쳐 준 말도 같이 알려 준다. 그래야 이름과 전문 용어를 제대로 적는다. bare 면 아무것도 알려 주지 않는다
  async function hear(rec, { lang = 'en', before = '', want = '', key = '', bare = false } = {}) {
    if (rec.heard) { const h = await rec.heard.catch(() => null); if (h) return h; }
    const about = new URLSearchParams(lang !== 'en' || bare ? { lang } : { lang, before, want, key, topics: Store.topics().join(), own: JSON.stringify(Practice.names(Store.events)) });
    let r;
    try {
      r = await fetch(`api/hear?${about}`, { method: 'POST', headers: { 'Content-Type': 'application/octet-stream', 'X-Rate': String(rec.rate) }, body: rec.pcm });
    } catch { Store.alive(false); throw new Error('lost'); }
    if (!r.ok) throw new Error('hear');
    return r.json();
  }

  // 녹음을 재생 버튼에 넣을 수 있는 주소로 바꾼다
  function url({ pcm, rate }) {
    const out = new DataView(new ArrayBuffer(44 + pcm.length * 2));
    const text = (at, s) => [...s].forEach((c, i) => out.setUint8(at + i, c.charCodeAt(0)));
    text(0, 'RIFF'); out.setUint32(4, 36 + pcm.length * 2, true); text(8, 'WAVEfmt ');
    out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true);
    out.setUint32(24, rate, true); out.setUint32(28, rate * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true);
    text(36, 'data'); out.setUint32(40, pcm.length * 2, true);
    pcm.forEach((v, i) => out.setInt16(44 + i * 2, Math.max(-1, Math.min(1, v)) * 32767, true));
    return URL.createObjectURL(new Blob([out], { type: 'audio/wav' }));
  }
  return { open, close, record, hear, url };
})();

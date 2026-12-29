'use strict';
// 휴대폰 웹에서 인터넷이 끊겼을 때. 앱은 저절로 받아 두어서 그냥 열리고(tools/sw.js), 표현 듣기는 단추를 누르면 다음 세 편을 받아 둔다.
// 노트북 앱은 이 맥 안의 서버에서 열리므로 아무 일도 하지 않는다
const Offline = (() => {
  const MANY = 3, BOX = 'sound', KB = 5.8; // KB: 소리 1초의 크기
  let ready = false, kept = new Set(), busy = 0, failed = false;
  const full = t => new URL(Pocket.file(t), location.href).href;
  const next = () => { const all = Pocket.lineup(), at = all.indexOf(Pocket.now()); return [...all.slice(at), ...all.slice(0, at)].slice(0, MANY); };
  const paint = () => { if (App.screen === 'home') App.render(); };

  // 다음 세 편을 받고, 지나간 편은 지워서 자리를 비운다
  async function save() {
    if (busy) return;
    const want = next();
    failed = false;
    try {
      const box = await caches.open(BOX);
      for (const t of want) {
        busy++;
        paint();
        if (!kept.has(full(t))) { await box.add(full(t)); kept.add(full(t)); }
      }
      for (const old of await box.keys()) if (!want.some(t => full(t) === old.url)) { await box.delete(old); kept.delete(old.url); }
    } catch { failed = true; }
    busy = 0;
    paint();
  }
  function row() {
    if (!ready) return '';
    if (busy) return `<p class="sub keep" role="status">받는 중이에요. ${busy} / ${MANY}</p>`;
    const rest = next().filter(t => !kept.has(full(t)));
    if (!rest.length) return '<p class="sub keep">다음 세 편은 받아 두어서 인터넷이 없어도 들을 수 있어요.</p>';
    if (!navigator.onLine) return '';
    return `${failed ? '<p class="sub keep" role="alert">다 받지 못했어요. 인터넷이 잘 되는 곳에서 다시 눌러 주세요.</p>' : ''}${App.link(`인터넷 없이 듣게 ${rest.length < MANY ? `${['', '한', '두'][rest.length]} 편 더` : '세 편'} 받아 두기 (${Math.round(rest.reduce((n, t) => n + t.sec, 0) * KB / 1000)}MB)`, 'save')}`;
  }
  const off = () => !Store.online && !navigator.onLine;
  const note = () => `<p class="notice gap" role="status">${kept.has(full(Pocket.now())) ? '인터넷이 끊겨 있어요. 받아 둔 편은 그대로 들을 수 있어요.' : '인터넷이 끊겨 있어요. 표현 메뉴에서 글로는 볼 수 있어요.'}</p>`;

  async function start() {
    if (Store.online || !navigator.serviceWorker || !window.caches) return;
    const worker = navigator.serviceWorker, had = !!worker.controller, born = Date.now();
    let reg, fresh = false;
    // 새 판은 다 받은 채로 기다린다(tools/sw.js). 메뉴를 보고 있을 때만 갈아 끼우고, 듣거나 보는 중이면 다음에 열 때 바뀐다
    const renew = () => { if (!App.idle()) return; if (fresh) location.reload(); else reg?.waiting?.postMessage('now'); };
    const watch = next => next?.addEventListener('statechange', () => { if (next.state === 'installed' && Date.now() - born < 15e3) renew(); });
    worker.addEventListener('controllerchange', () => { fresh = had; renew(); });
    window.addEventListener('online', paint);
    window.addEventListener('offline', paint);
    try {
      reg = await worker.register('sw.js', { updateViaCache: 'none' });
      watch(reg.installing);
      reg.addEventListener('updatefound', () => watch(reg.installing));
      renew();
      document.addEventListener('visibilitychange', () => { if (!document.hidden) { renew(); reg.update().catch(() => {}); } });
      kept = new Set((await (await caches.open(BOX)).keys()).map(r => r.url));
      ready = true;
      paint();
    } catch { /* 받아 둘 수 없는 브라우저에서는 인터넷이 있을 때만 쓴다 */ }
  }
  return { start, save, row, off, note };
})();

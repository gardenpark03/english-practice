'use strict';
// 화면 틀. screens/ 의 파일마다 App.add 로 화면을 등록한다.
//   view()   화면의 HTML. 상태가 바뀌면 App.render() 로 다시 그린다
//   on       버튼. <button data-do="이름"> 을 누르면 on.이름(버튼) 이 불린다
//   enter, leave, key   들어올 때(닫고 돌아온 것이면 true 를 받는다), 나갈 때, 글쇠를 누를 때
//   stage    연습하는 화면. 메뉴가 사라지고 어두워진다. 들을 차례는 'listen'(위에서 파란 빛), 말할 차례는 'speak'(아래에서 주황 빛),
//            둘 다 아니면 'rest'. 하다가 차례가 바뀌는 화면은 함수로 준다
//   step     위쪽 막대에 보일 [얼마나 왔는지(0~1), 글]. 없으면 막대도 없다
//   art      어두운 화면 뒤에 은은하게 깔 그림의 주소
//   alone    참이면 메뉴를 감춘다 (단계를 정하기 전의 첫 화면)
//   once     끝나면 되돌아올 수 없는 화면. 뒤로 가기로 오면 첫 화면으로 보낸다
const App = (() => {
  const [root, light, bar, tabs] = ['app', 'light', 'bar', 'tabs'].map(id => document.getElementById(id));
  const html = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)');
  const screens = {}, places = {}; // places: 메뉴 화면마다 어디까지 내려 봤는지
  let now = 'home', tab = 'home';  // tab: 마지막으로 본 메뉴 화면. 연습을 닫으면 여기로 돌아온다
  let door = null;                 // 연습을 열 때 누른 것. 닫으면 그 자리로 줄어든다

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
    .replace(/~(?=[가-힣])/g, '~\u2060'); // '~하는 편이야' 가 물결표에서 갈라져 줄이 바뀌지 않게 보이지 않는 이음표를 넣는다
  const mark = el => el && root.contains(el) && el.dataset.do ? JSON.stringify(el.dataset) : null;
  const same = what => what && [...root.querySelectorAll('[data-do]')].find(el => mark(el) === what);

  // 직접 그린 아이콘. f 는 속을 채운 모양
  const ICONS = {
    today: '<circle class="f" cx="12" cy="12" r="4.6"/><path d="M12 2.6v2M12 19.4v2M2.6 12h2M19.4 12h2M5.4 5.4l1.4 1.4M17.2 17.2l1.4 1.4M5.4 18.6l1.4-1.4M17.2 6.8l1.4-1.4"/>',
    ears: '<path d="M4.2 15v-2.4a7.8 7.8 0 0 1 15.6 0V15"/><rect class="f" x="2.9" y="13.4" width="5" height="7.4" rx="2.3"/><rect class="f" x="16.1" y="13.4" width="5" height="7.4" rx="2.3"/>',
    mic: '<rect class="f" x="8.4" y="2.4" width="7.2" height="12" rx="3.6"/><path d="M5.2 11.2a6.8 6.8 0 0 0 13.6 0M12 18v3.4M8.9 21.4h6.2"/>',
    mark: '<path class="f" d="M7 2.8h10A2.2 2.2 0 0 1 19.2 5v15.3c0 .8-.9 1.2-1.5.7L12 16.4 6.3 21c-.6.5-1.5.1-1.5-.7V5A2.2 2.2 0 0 1 7 2.8z"/>',
    close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    back: '<path d="M14.6 5.2L7.8 12l6.8 6.8"/>',
    next: '<path d="M9.4 5.2l6.8 6.8-6.8 6.8"/>',
    twice: '<path d="M4 11.2V9.6A3.6 3.6 0 0 1 7.6 6H19M16.2 3l3 3-3 3M20 12.8v1.6a3.6 3.6 0 0 1-3.6 3.6H5M7.8 15l-3 3 3 3"/>',
    ahead: '<rect x="2.6" y="4.6" width="18.8" height="14.8" rx="4"/><path d="M9.9 9.2v5.6M14.1 9.2v5.6"/>',
    talk: '<path class="f" d="M5 3.4h7.6A2.9 2.9 0 0 1 15.5 6.3v3.8A2.9 2.9 0 0 1 12.6 13H8.3l-3.2 2.5c-.4.3-1 .1-1-.5v-2.2A2.9 2.9 0 0 1 2.1 10.1V6.3A2.9 2.9 0 0 1 5 3.4z"/><path d="M18.6 9.4h.2a3 3 0 0 1 3 3v3.3a3 3 0 0 1-2 2.8v2.3l-2.8-2.2h-4.6a3 3 0 0 1-2.4-1.2"/>',
    korean: '<path d="M6 3.8h12a3 3 0 0 1 3 3v7.6a3 3 0 0 1-3 3h-6.2L7.6 20.8v-3.4H6a3 3 0 0 1-3-3V6.8a3 3 0 0 1 3-3z"/><path d="M7.6 7.7h3.5c0 2.8-1.2 4.7-3.6 5.8M14.7 7v7.2M14.7 10.4h2"/>',
    play: '<path class="f" d="M7.2 4.3v15.4c0 1 1.1 1.6 2 1.1l12-7.7c.8-.5.8-1.7 0-2.2l-12-7.7c-.9-.5-2 .1-2 1.1z"/>',
    pause: '<rect class="f" x="6" y="4.2" width="4.3" height="15.6" rx="1.5"/><rect class="f" x="13.7" y="4.2" width="4.3" height="15.6" rx="1.5"/>',
    wave: '<path d="M4 10v4M8 6.5v11M12 3.5v17M16 6.5v11M20 10v4"/>',
    act: '<circle class="f" cx="8" cy="9.4" r="3.5"/><path class="f" d="M1.8 20.6a6.2 6.2 0 0 1 12.4 0z"/><path d="M14.4 3.2h5a2.2 2.2 0 0 1 2.2 2.2v2.8a2.2 2.2 0 0 1-2.2 2.2h-1.5l-2.6 2v-2"/>',
    choose: '<rect class="f" x="2.6" y="4.6" width="8.6" height="14.8" rx="2.8"/><rect x="12.8" y="4.6" width="8.6" height="14.8" rx="2.8"/>',
    around: '<circle class="f" cx="10.8" cy="16.6" r="3"/><path d="M3 18.4v-3.6a7.8 7.8 0 0 1 15.6 0v3.4M15.2 15.6l3.4 3.4 3.4-3.4"/>',
    shot: '<rect x="2.6" y="4.4" width="18.8" height="15.2" rx="3.8"/><circle class="f" cx="8.2" cy="9.4" r="1.9"/><path d="M3.4 17.4l4.7-4.4 3.5 3.2 4-4.6 5 5.4"/>',
    pod: '<circle class="f" cx="12" cy="9.8" r="2.7"/><path class="f" d="M10.4 14.6h3.2c.5 0 .8.4.7.9l-.8 5c-.1.5-.5.9-1 .9h-1c-.5 0-.9-.4-1-.9l-.8-5c-.1-.5.2-.9.7-.9z"/><path d="M7.7 14.2a6.1 6.1 0 1 1 8.6 0M5.2 17.2a10 10 0 1 1 13.6 0"/>',
    quiz: '<rect x="3" y="3" width="18" height="18" rx="5.4"/><path d="M8 12.3l2.9 2.9L16.4 9"/>',
    nod: '<path d="M6 3.8h12a3 3 0 0 1 3 3v7.6a3 3 0 0 1-3 3h-6.2L7.6 20.8v-3.4H6a3 3 0 0 1-3-3V6.8a3 3 0 0 1 3-3z"/><circle class="f" cx="9" cy="8.8" r=".5"/><circle class="f" cx="15" cy="8.8" r=".5"/><path d="M8.5 11.8c1.9 2.1 5.1 2.1 7 0"/>',
    num: '<path d="M9.8 3.8L7.4 20.2M16.6 3.8l-2.4 16.4M4.6 9h15.8M3.6 15h15.8"/>',
    back15: '<path d="M8.4 5.6a8.4 8.4 0 1 1-4 4.2"/><path class="f" d="M9.8 2.6v6L5 5.6z"/><text x="12.2" y="16" text-anchor="middle">15</text>',
    on15: '<path d="M15.6 5.6a8.4 8.4 0 1 0 4 4.2"/><path class="f" d="M14.2 2.6v6L19 5.6z"/><text x="11.8" y="16" text-anchor="middle">15</text>'
  };
  const icon = (name, more = '') => `<svg class="icon ${more}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

  // ---------- 메뉴, 닫기 단추, 조명 ----------
  // 화면을 다시 그려도 그대로 남아서, 고른 자리와 막대가 미끄러지듯 움직인다
  const TABS = [['home', '오늘', 'today'], ['listen', '듣기', 'ears'], ['speak', '말하기', 'mic'], ['mine', '내 표현', 'mark']];
  const POCKET = [TABS[0], TABS[1], ['book', '표현', 'mark']]; // 서버가 없는 휴대폰에서는 보고 듣기만 한다
  let menu = TABS;
  const place = name => menu.findIndex(([n]) => n === name);
  bar.innerHTML = '<button class="round" data-do="close"></button><div class="bar" aria-hidden="true"><i></i></div><p></p>';
  function frame() {
    const s = screens[now], at = place(now), step = s.step && s.step(), art = s.art && s.art(), [x, line, text] = bar.children;
    html.dataset.mode = s.stage ? 'stage' : 'page';
    html.dataset.tone = (typeof s.stage === 'function' ? s.stage() : s.stage) || '';
    light.className = art ? 'art' : '';
    if (art) light.style.setProperty('--art', `url("${art}")`);
    tabs.hidden = at < 0 || !!(s.alone && s.alone());
    if (at >= 0) tabs.style.setProperty('--at', at);
    [...tabs.querySelectorAll('button')].forEach((b, i) => { if (i === at) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    bar.hidden = at >= 0;
    const pic = s.stage ? 'close' : 'back';
    if (x.dataset.pic !== pic) { x.dataset.pic = pic; x.innerHTML = icon(pic); x.setAttribute('aria-label', s.stage ? '닫기' : '돌아가기'); }
    line.hidden = text.hidden = !step;
    if (step) { line.firstChild.style.width = `${Math.min(100, Math.round(step[0] * 100))}%`; text.textContent = step[1]; }
    document.querySelector('meta[name=theme-color]').content = getComputedStyle(html).backgroundColor;
  }

  function render(fresh) {
    const was = mark(document.activeElement);
    frame();
    root.className = [screens[now].wide && 'wide', fresh && 'fresh'].filter(Boolean).join(' ');
    const slid = [...root.querySelectorAll('.chips')].map(el => el.scrollLeft);
    root.innerHTML = screens[now].view();
    // 휴대폰에서 옆으로 미는 줄(분야)은 민 자리를 지킨다. 처음 열 때나 고른 것이 잘려 보일 때만 가운데로 데려온다
    root.querySelectorAll('.chips').forEach((el, i) => {
      const on = el.scrollWidth > el.clientWidth && el.querySelector('[aria-pressed="true"]');
      if (!on) return;
      if (!fresh) el.scrollLeft = slid[i] || 0;
      const at = on.getBoundingClientRect(), box = el.getBoundingClientRect();
      if (fresh || at.left < box.left || at.right > box.right) el.scrollLeft += at.left + at.width / 2 - box.left - box.width / 2;
    });
    if (fresh) window.scrollTo(0, 0);
    // 화면을 다시 그려도 키보드 위치를 잃지 않게 한다
    const to = fresh ? root.querySelector('h1') : same(was);
    if (to) to.focus({ preventScroll: true });
    Sound.paint();
  }
  function remember(how, name) {
    try { history[how]({ screen: name }, '', name === 'home' ? '#' : `#${name}`); } catch { /* 주소를 바꿀 수 없는 미리보기 창에서는 뒤로 가기만 안 된다 */ }
  }
  function show(name, how = 'pushState', back = false) {
    if (place(now) >= 0) places[now] = window.scrollY;
    if (screens[now].leave && name !== now) screens[now].leave();
    if (how && name !== now) remember(how, name);
    now = name;
    if (place(name) >= 0) tab = name;
    render(true);
    if (screens[name].enter) screens[name].enter(back);
    if (back) window.scrollTo(0, places[name] || 0);
  }
  const close = () => show(tab, 'pushState', true);
  const open = name => screens[name] && !screens[name].once && (place(name) >= 0 || !TABS.some(([n]) => n === name)) ? name : 'home';

  let moving = null; // 화면이 바뀌는 중이면 그 움직임
  // 누른 것이 그대로 커지며 다음 화면이 된다. 영상 그림은 재생기가 되고 어두운 판은 연습 화면이 된다. 닫으면 거꾸로 줄어든다
  function soft(act, b) {
    if (!document.startViewTransition || still.matches) return act();
    const was = html.dataset.mode, named = [];
    html.dataset.by = '';
    const name = el => { // 두 화면에서 같은 이름을 가진 것은 브라우저가 하나로 이어서 움직인다
      const it = el && (el.classList.contains('tile') ? el : el.querySelector('.thumb'));
      if (it) { html.dataset.by = it.style.viewTransitionName = it === el ? 'stage' : 'film'; named.push(it); }
    };
    if (was === 'page') { door = mark(b); name(b); }
    const move = moving = document.startViewTransition(() => {
      act();
      const is = html.dataset.mode;
      html.dataset.move = was === is ? 'same' : is === 'stage' ? 'open' : 'close';
      if (is === 'page' && was === 'stage') name(same(door));
    });
    move.ready.catch(() => {}); // 도중에 창 크기가 바뀌면 움직임만 건너뛴다
    move.finished.finally(() => { named.forEach(el => { el.style.viewTransitionName = ''; }); if (moving === move) moving = null; });
  }
  // 움직이는 동안에는 브라우저가 단추를 알아보지 못한다. 그때 누른 것은 움직임을 끝낸 뒤에 대신 눌러 준다. 두 번 누르기 버릇으로 누른 것은 뺀다
  let blind = null; // 누르기 시작할 때의 움직임. 손을 떼기 전에 움직임이 끝나도 브라우저는 그 단추를 누른 것으로 치지 않는다
  html.addEventListener('pointerdown', () => { blind = moving; }, true);
  html.addEventListener('click', e => {
    if (!blind || e.target !== html || e.detail > 1) return;
    blind.finished.then(() => { const el = document.elementFromPoint(e.clientX, e.clientY), b = el && el.closest('[data-do]'); if (b) b.click(); });
    blind.skipTransition();
  });

  // ---------- 생각지 못한 잘못 ----------
  // 화면이 말없이 멈춰 있지 않게, 무슨 일인지 알리고 다시 열 길을 준다. 무엇이 잘못됐는지는 app/data/errors.log 에 남는다
  const told = new Set();
  function fall(e) {
    const why = String((e && e.stack) || e);
    console.error(e);
    if (!told.has(why)) { told.add(why); Store.oops(now, why); }
    try { if (screens[now].leave) screens[now].leave(); } catch { /* 접다가 또 잘못되면 그냥 둔다 */ }
    Sound.stop();
    Mic.close();
    html.dataset.tone = '';
    root.innerHTML = `<h1 tabindex="-1">잠시 문제가 생겼어요</h1><p class="sub lead" role="alert">지금까지 한 기록은 그대로 있어요. 다시 열면 이어서 할 수 있어요.</p>
      <div class="row"><button class="btn main" data-do="reload">다시 열기</button></div>`;
    root.querySelector('h1').focus();
  }
  // 인터넷이 끊긴 것이나 브라우저가 소리를 막은 것은 화면마다 따로 알려 주므로 여기서는 우리 코드의 잘못만 본다
  const ours = e => e instanceof Error && !(e instanceof DOMException) && !/fetch|load failed|network/i.test(e.message);
  window.addEventListener('error', e => { if (ours(e.error)) fall(e.error); });
  window.addEventListener('unhandledrejection', e => { if (ours(e.reason)) fall(e.reason); });

  document.body.addEventListener('click', e => {
    const b = e.target.closest('[data-do]');
    if (!b || b.disabled) return;
    const to = b.dataset.do;
    if (to === 'reload') return location.reload();
    if (!Store.online) Sound.unlock();
    if (to === 'clip') return Sound.toggle(b);
    const act = () => { if (to === 'go') show(b.dataset.to); else if (to === 'close') close(); else screens[now].on[to](b); };
    // 연습하는 동안이나, 같은 화면에서 고르는 단추(분야, 단계)는 바로바로 바뀐다
    if (to === 'go' || to === 'close' || !(screens[now].stage || b.hasAttribute('aria-pressed'))) soft(act, b); else act();
  });
  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (screens[now].key && screens[now].key(e)) e.preventDefault();
    else if (e.key === 'Escape' && place(now) < 0) soft(close, bar);
  });
  // 큰 그림이 없는 영상은 유튜브가 작은 회색 그림을 준다. 그때는 늘 있는 그림으로 바꾼다
  root.addEventListener('load', ({ target: img }) => {
    if (!img.dataset || !img.dataset.or) return;
    if (img.naturalWidth <= 120) img.src = img.dataset.or;
    delete img.dataset.or;
  }, true);
  window.addEventListener('popstate', e => show(open((e.state && e.state.screen) || 'home'), null, true));
  window.addEventListener('pagehide', () => { if (screens[now].leave) screens[now].leave(); });
  window.addEventListener('pageshow', e => { if (e.persisted) show(open(now), null); }); // 다른 곳에 갔다가 돌아오면, 떠날 때 접은 화면을 다시 연다

  // 아이폰을 눕히면 유튜브가 카메라 구멍을 피하느라 영상을 옆으로 밀어서 끝이 잘린다. 그래서 눕혔을 때는 구멍을 뺀 안쪽에만 그린다
  const lying = matchMedia('(orientation: landscape)');
  const fit = () => { document.querySelector('meta[name=viewport]').content = `width=device-width, initial-scale=1${lying.matches ? '' : ', viewport-fit=cover'}`; };
  lying.addEventListener('change', fit);
  fit();

  const data = more => Object.entries(more).map(([k, v]) => `data-${k}="${esc(v)}"`).join(' ');
  return {
    esc, render, show, close, icon, frame,
    add(name, screen) { screens[name] = { on: {}, ...screen }; },
    fill(selector, html) { const el = root.querySelector(selector); if (el) { el.innerHTML = html; Sound.paint(); } },
    find: selector => root.querySelector(selector),
    get screen() { return now; },
    idle: () => place(now) >= 0 && Sound.player.paused, // 메뉴를 보고 있고 소리도 안 나는가
    start() {
      menu = Store.online ? TABS : POCKET;
      tabs.innerHTML = `<i></i>${menu.map(([name, label, pic]) => `<button data-do="go" data-to="${name}">${icon(pic)}<span>${label}</span></button>`).join('')}`;
      tabs.style.setProperty('--n', menu.length);
      now = open(location.hash.slice(1));
      if (place(now) >= 0) tab = now;
      remember('replaceState', now);
      render();
      if (screens[now].enter) screens[now].enter();
    },

    // ---------- 여러 화면이 같이 쓰는 조각 ----------
    // 재생 버튼. clip 은 audio/ 의 파일 이름, src 를 주면 그 주소를 튼다. to 를 주면 트는 대신 그 이름의 on 을 부른다
    play: (clip, { src = '', rate = '', label = '듣기', to = 'clip' } = {}) => `<button class="play" data-do="${to}" ${data({ clip, src, rate, label })} aria-label="${label}">${icon('play', 'tri')}${icon('pause', 'bars')}</button>`,
    button: (label, to, { main, wide, off, pic, ...more } = {}) => `<button class="btn ${main ? 'main' : ''} ${wide ? 'wide' : ''}" data-do="${to}" ${data(more)} ${off ? 'disabled' : ''}>${pic ? icon(pic) : ''}${label}</button>`,
    link: (label, to, more = {}) => `<button class="link" data-do="${to}" ${data(more)}>${label}</button>`,
    // 연습으로 들어가는 어두운 판. tone 은 비출 빛이고, 누르면 이 판이 커져서 연습 화면이 된다
    tile: (tone, title, text, label, to, { pic, art = '', ...more } = {}) => `<button class="tile" data-tone="${tone}" data-do="${to}" ${data(more)}>${art}<strong>${title}</strong><span>${text}</span><span class="btn main">${icon(pic)}${label}</span></button>`,
    // 갈 곳 한 줄. 아이콘과 이름, 무엇인지. img 를 주면 오른쪽에 작은 그림이 붙는다
    way: (pic, name, text, to, { img, en, ...more } = {}) => `<button class="way" data-do="${to}" ${data(more)}>${icon(pic)}<span class="what"><b>${name}</b><span class="sub" ${en ? 'lang="en"' : ''}>${esc(text)}</span></span>${img ? `<span class="thumb"><img src="${esc(img)}" alt=""></span>` : ''}</button>`,
    // 오늘 한 시간. 목표를 채우면 고리가 닫힌다
    gauge(tone, sec, goal) {
      const min = Math.floor(sec / 60), part = Math.min(100, sec / goal * 100);
      return `<div class="gauge" data-tone="${tone}" role="img" aria-label="오늘 ${min}분, 목표 ${goal / 60}분"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"/>${part >= 1 ? `<circle class="on" cx="18" cy="18" r="15" pathLength="100" stroke-dasharray="${part.toFixed(1)} 100"/>` : ''}</svg><span><b>${min}</b> / ${goal / 60}분</span></div>`;
    },
    day: at => new Date(at).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' }),
    minutes: sec => Math.floor(sec / 60)
  };
})();

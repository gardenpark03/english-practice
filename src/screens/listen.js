'use strict';
// 듣기: 영상, 팟캐스트, 대화, 퀴즈로 나뉜 화면과, 단계에 맞는 영상 고르기와 보기, 막힌 표현을 진짜 영상에서 듣기.
// 팟캐스트는 pods.js, 대화는 duo.js, 퀴즈는 quiz.js, 영상을 멈추고 먼저 말하는 연습은 ahead.js
const Listen = (() => {
  const { esc, button, link } = App;
  const P = Practice;
  const all = VIDEOS.flatMap(c => c.videos.map(v => ({ topics: c.topics, talk: c.talk, accent: c.accent, ...v, channel: c.channel, level: c.level })));
  const byId = Object.fromEntries(all.map(v => [v.id, v]));
  const level = () => (Store.level() || {}).level || 3;
  const thumb = v => `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`; // 위아래의 검은 띠는 화면에서 잘려 나간다
  const poster = v => `<img src="https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg" data-or="https://i.ytimg.com/vi/${v.id}/sddefault.jpg" alt="">`;
  const seen = () => P.watched(Store.events);
  const left = (v, w) => w && !w.done && w.pos > 20 ? `${Math.max(1, Math.round(v.minutes - w.pos / 60))}분 남음` : `${Math.round(v.minutes)}분`;

  const seenLine = (v, w) => w && !w.done && w.pos > 20 ? `<i style="--seen:${Math.min(100, w.pos / v.minutes / 0.6).toFixed()}%"></i>` : ''; // 어디까지 봤는지

  const TERMS = ['https://www.youtube.com/t/terms', 'https://policies.google.com/privacy'].map((u, i) => `<a href="${u}" target="_blank" rel="noopener">${['유튜브 약관', '구글 개인정보처리방침'][i]}</a>`).join(', ');

  // ---------- 분야 ----------
  // 관심 분야(Store.topics)는 기록에 남고, 지금 볼 분야(focus)는 앱을 닫을 때까지만 간다. 고르기 전에는 관심 분야를 돌아간다
  let focus = null;
  const wants = t => focus ? t === focus : !Store.topics().length || Store.topics().includes(t); // 관심 분야가 하나도 없으면 모두 좋아하는 것으로 친다
  const liked = v => v.topics.some(wants);
  const topicOf = v => v.topics.find(wants) || v.topics[0];
  // 고르지 않은 분야 가운데 오늘 권할 것. 날마다 바뀐다
  const other = () => P.turn(Object.keys(TOPICS).filter(t => !Store.topics().includes(t)), P.dayOf(Date.now()))[0];
  // 분야를 돌아가며 고른다. 본 지 가장 오래된 분야의 첫 영상
  function rotate(list) {
    const w = seen(), some = list.filter(liked);
    const last = t => Math.max(0, ...all.filter(v => w[v.id] && topicOf(v) === t).map(v => w[v.id].last));
    const [topic] = [...new Set(some.map(topicOf))].sort((a, b) => last(a) - last(b));
    return some.find(v => topicOf(v) === topic);
  }

  // 이어서 볼 영상. 같은 채널의 다음 것 → 보던 것 → 좋아하는 분야에서 안 본 것(내 단계, 한 단계 아래) → 내 단계에 가까운 것
  function pickNext(after) {
    const w = seen(), now = level();
    const open = v => v !== after && !(w[v.id] && w[v.id].done);
    if (after) {
      const same = all.filter(v => v.channel === after.channel);
      const rest = same.slice(same.indexOf(after) + 1).find(v => open(v) && v.topics.some(t => after.topics.includes(t)));
      if (rest && rest.level === now) return rest;
    }
    const half = all.filter(v => w[v.id] && open(v) && w[v.id].pos > 20 && (!focus || liked(v))).sort((a, b) => w[b.id].last - w[a.id].last)[0];
    const at = n => all.filter(v => v.level === n && open(v)), near = all.filter(open).sort((a, b) => Math.abs(a.level - now) - Math.abs(b.level - now));
    return half || rotate(at(now)) || rotate(at(now - 1)) || (focus && near.find(liked)) || near[0] || all.find(v => v.level === now);
  }
  // 새 소식을 올리는 채널. 내 단계에 가장 가까운 것을 날마다 돌아가며 고른다
  function news() {
    const topic = ['ai', 'dev'].find(wants), far = c => Math.abs(c.level - level());
    const some = VIDEOS.filter(c => c.fresh && c.topics.includes(topic)), near = some.filter(c => far(c) === Math.min(...some.map(far)));
    return topic && { topic, channel: near[P.dayOf(Date.now()) % near.length] };
  }
  // 채널에 최근 올라온 영상. UULF 는 짧은 세로 영상(Shorts)을 뺀 목록이다
  const recent = c => open({ list: `UULF${c.channelId.slice(2)}`, channel: c.channel, title: `${c.channel}의 최근 영상`, level: c.level });

  // 먼저 말하기는 주고받는 말이 있는 영상이 좋다. 말하기는 듣기보다 어려워서 내 단계보다 높은 영상은 고르지 않는다
  function pickTalk() {
    const w = seen(), last = Store.events.findLast(e => e.t === 'ahead');
    const good = all.filter(v => v.talk && v.level <= level() && !(w[v.id] && w[v.id].done)).sort((a, b) => liked(b) - liked(a) || b.level - a.level);
    return good.find(v => last && v.id === last.video) || good[0] || pickNext();
  }

  // 오늘의 모음. 날마다 다른 주제로, 분야를 가리지 않고 내 단계와 바로 옆 단계에서 고른다. 넷이 안 되면 다음 주제로 넘어간다
  const MIXES = [
    ['5분 안에 끝나는 영상', '짬이 날 때 하나씩 보세요.', v => v.minutes < 5.5],
    ['둘이 주고받는 말', '묻고 대답하는 말을 들을 수 있어요.', v => v.talk],
    ['미국 밖의 영어', '영국과 호주처럼 미국과 다른 발음에 귀를 열어요.', v => /UK|AU|NZ|IE/.test(v.accent)],
    ['처음 보는 분야', '아직 한 편도 안 본 분야에서 골랐어요.', (v, met) => !v.topics.some(t => met.has(t))],
    ['웃고 싶을 때', '웃긴 말은 여러 번 들어도 질리지 않아요.', v => v.topics.includes('fun')],
    ['영화와 음악', '좋아하는 작품 이야기는 영어로도 귀에 잘 들어와요.', v => v.topics.some(t => t === 'film' || t === 'music')],
    ['길게 한 편', '한 사람의 말을 오래 들으면 귀가 익어요.', v => v.minutes >= 15],
    ['동물이 나오는 영상', '눈앞에 보이는 것을 말해 줘서 모르는 낱말도 짐작할 수 있어요.', v => v.topics.includes('wild')],
    ['한국이 나오는 영상', '아는 이야기라 말이 더 잘 들려요.', v => /korea|seoul/i.test(v.title)],
    ['손으로 만드는 사람들', '지금 하는 일을 말로 풀어 줘서 따라가기 쉬워요.', v => v.topics.includes('make')],
    ['한 사람의 이야기', '살아온 이야기에는 자주 쓰는 말이 많이 나와요.', v => v.topics.includes('people')],
    ['게임과 놀이', '규칙이나 화면을 알고 보면 말이 더 잘 들려요.', v => v.topics.includes('game')]
  ];
  function mix() {
    const w = seen(), now = level(), met = new Set(all.filter(v => w[v.id]).flatMap(v => v.topics)), far = v => Math.abs(v.level - now), day = P.dayOf(Date.now());
    for (const [name, why, fits] of P.turn(MIXES, day)) {
      const good = all.filter(v => far(v) <= 1 && !(w[v.id] && w[v.id].done) && fits(v, met)).sort((a, b) => far(a) - far(b));
      const by = P.weave([...new Set(good.map(v => v.channel))].map(c => P.turn(good.filter(v => v.channel === c), day))); // 채널마다 하나씩 돌아가며
      if (by.length >= 4) return { name, why, videos: by.slice(0, 10) };
    }
    return null;
  }

  // 요 며칠 말하다 막힌 표현
  function stuck() {
    const day = P.dayOf(Date.now()), out = new Map(), cards = Store.cards();
    for (const e of Store.events) if (e.t === 'say' && day - P.dayOf(e.at) <= 2) {
      if (e.how === 'miss' || e.how === 'slow') out.set(e.card, true); else if (e.how === 'good') out.delete(e.card);
    }
    return [...out.keys()].map(id => cards.find(c => c.id === id)).filter(Boolean).slice(-6);
  }

  // ---------- 듣기의 갈래 ----------
  // 갈래마다 파일이 따로 있고, 여기에 이름과 내용(view), 단추(on)를 넣는다. 고른 갈래는 앱을 닫을 때까지 간다
  const parts = [], on = {};
  let kind = 'video';
  function part(id, name, view, does) { parts.push({ id, name, view }); Object.assign(on, does); }
  const go = id => { kind = id; App.show('listen'); };

  // ---------- 영상 고르기 ----------
  // 분야 단추. 하나를 누르면 그 분야로 바뀐다
  const chips = (topics, now) => `<div class="chips" role="group" aria-label="분야">${topics.map(t => `<button data-do="focus" data-topic="${t}" aria-pressed="${t === now}">${TOPICS[t]}</button>`).join('')}</div>`;
  const aim = b => { focus = b.dataset.topic; App.render(); };
  let shown = null, editing = false; // 보고 있는 단계, 관심 분야를 고치는 중인가
  function videos() {
    const w = seen(), hard = stuck(), mine = Store.topics(), topic = focus || topicOf(pickNext());
    const has = l => all.some(v => v.level === l && v.topics.includes(topic)), from = shown || level();
    const n = [1, 2, 3, 4, 5].filter(has).sort((a, b) => Math.abs(a - from) - Math.abs(b - from))[0]; // 그 단계에 이 분야의 영상이 없으면 가장 가까운 단계를 보여 준다
    const done = v => w[v.id] && w[v.id].done;
    const item = (v, more = '', why = '') => `<button class="video ${done(v) ? 'done' : ''}" data-do="watch" data-id="${v.id}"><span class="thumb"><img src="${thumb(v)}" alt="" loading="lazy">${seenLine(v, w[v.id])}</span>
      <b lang="en">${esc(v.title)}</b><span class="sub">${more}${done(v) ? '봤어요' : left(v, w[v.id])}</span>${why && `<span class="sub why">${esc(why)}</span>`}</button>`, today = mix();
    // 채널마다 한 줄. 안 본 영상부터 보이고 옆으로 밀면 더 나온다
    const own = c => { const list = all.filter(v => v.channel === c.channel && v.topics.includes(topic)); return [...list.filter(v => !done(v)), ...list.filter(done)]; };
    const here = VIDEOS.filter(c => c.level === n).map(c => [c, own(c)]).filter(([, list]) => list.length);
    const shelf = ([c, list]) => `<section class="shelf"><div class="head"><h2>${esc(c.channel)}</h2>${link(c.fresh ? '최근 소식 보기' : '최근 영상 보기', 'more', { channel: c.channel })}</div><p class="sub">${esc(c.why)}</p>
        <div class="films">${list.map(v => item(v)).join('')}</div></section>`;
    // 한두 편뿐인 채널이 여럿이면 한데 모은다. 소개는 영상 밑에 채널마다 한 번 적는다
    let few = here.filter(([c, list]) => list.length < 3 && !c.fresh);
    if (few.length < 2) few = [];
    return `${today ? `<section class="shelf mix"><div class="head"><h2>오늘의 모음: ${today.name}</h2></div><p class="sub">${today.why}</p>
        <div class="films">${today.videos.map(v => item(v, `${esc(v.channel)}, `)).join('')}</div></section>` : ''}
      <div class="pick">${chips([...mine, ...Object.keys(TOPICS).filter(t => !mine.includes(t))], topic)}
        <div class="seg" role="group" aria-label="단계">${[1, 2, 3, 4, 5].map(l => `<button data-do="level" data-level="${l}" aria-pressed="${l === n}" ${has(l) ? '' : 'disabled'}>${l}단계${l === level() ? '<span>내 단계</span>' : ''}</button>`).join('')}</div></div>
      ${hard.length ? `<section class="card stuck"><h2>말하다 막힌 표현, 진짜 영상에서 듣기</h2><div class="chips">${hard.map(c => `<button data-do="scenes" data-card="${c.id}" lang="en">${esc(c.key)}</button>`).join('')}</div></section>` : ''}
      ${here.filter(x => !few.includes(x)).map(shelf).join('')}
      ${few.length ? `<section class="shelf few"><div class="head"><h2>여러 채널에서 한두 편씩</h2></div><p class="sub">영상 밑에 그 채널이 어떤 곳인지 적어 두었어요.</p>
        <div class="films">${few.flatMap(([c, list]) => list.map((v, i) => item(v, `${esc(c.channel)}, `, i ? '' : c.why))).join('')}</div></section>` : ''}
      <section class="card tune"><h2>나에게 맞추기</h2>
        <div class="row">${link('레벨 테스트 다시 하기', 'go', { to: 'test' })}${link('내 단계 직접 고르기', 'go', { to: 'pick' })}</div>
        <details ${editing ? 'open' : ''}><summary>관심 분야 바꾸기</summary><p class="sub">고른 분야의 영상과 표현, 이야깃거리가 먼저 나와요. 여러 개를 골라도 돼요.</p>
          <div class="chips many" role="group" aria-label="관심 분야">${Object.entries(TOPICS).map(([t, name]) => `<button data-do="topic" data-topic="${t}" aria-pressed="${mine.includes(t)}">${name}</button>`).join('')}</div></details></section>
      <p class="sub foot">자막 없이 보다가 놓치면 ‘못 들었어요’를 누르면 돼요. 거의 다 알아듣는 영상을 많이 보는 것이 가장 빨라요. 영상의 단계는 대부분 어림이라 보고 나서 고르는 느낌에 따라 맞춰 가요.<br>영상은 유튜브 재생기로 틀어요. ${TERMS}</p>`;
  }
  part('video', '영상', videos, {
    level(b) { shown = Number(b.dataset.level); App.render(); },
    focus: aim,
    watch(b) { open(byId[b.dataset.id]); },
    topic(b) {
      const mine = Store.topics(), t = b.dataset.topic;
      Store.add('topics', { on: Object.keys(TOPICS).filter(k => k === t ? !mine.includes(k) : mine.includes(k)) });
      editing = true;
      App.render();
    },
    more(b) { recent(VIDEOS.find(c => c.channel === b.dataset.channel)); },
    scenes(b) { scene = Store.cards().find(c => c.id === b.dataset.card); App.show('scenes'); }
  });

  App.add('listen', {
    enter(back) { if (!back) { shown = level(); editing = false; App.render(); } },
    view: () => `<h1 tabindex="-1">듣기</h1>
      <div class="seg kinds" role="group" aria-label="들을 것">${parts.map(p => `<button data-do="kind" data-kind="${p.id}" aria-pressed="${p.id === kind}">${p.name}</button>`).join('')}</div>${parts.find(p => p.id === kind).view()}`,
    on: Object.assign(on, { kind(b) { kind = b.dataset.kind; App.render(); } })
  });

  // ---------- 영상 보기 ----------
  let player = null, v = null; // v: 보고 있는 영상 { id, title, … } 또는 채널 { list, … }
  let state = {};              // { captions, count, clock, lost, step, slowUntil, ended, trouble, feel, turn }. turn 은 먼저 말하기를 하는 동안만 있다
  let talkFirst = false;       // 다음에 여는 영상을 먼저 말하기로 시작한다
  let api = null;
  function loadApi() {
    if (window.YT && YT.Player) return Promise.resolve();
    return api = api || new Promise((ok, no) => {
      window.onYouTubeIframeAPIReady = ok;
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = () => { api = null; s.remove(); no(new Error('offline')); };
      document.head.append(s);
    });
  }
  function open(video, first = false) {
    talkFirst = first;
    if (location.protocol === 'file:') return window.open(video.list ? `https://www.youtube.com/playlist?list=${video.list}` : `https://www.youtube.com/watch?v=${video.id}`, '_blank', 'noopener');
    const here = App.screen === 'watch';
    if (here) close();
    v = video;
    if (here) enter(); else App.show('watch');
  }
  // 보던 영상을 접는다
  function close() {
    save();
    if (state.turn) state.turn.leave();
    clearInterval(state.clock);
    state = {};
  }
  async function enter() {
    if (!v) return App.show('listen', 'replaceState');
    const mine = v, was = v.id && seen()[v.id];
    state = { captions: false, count: 0, lost: null, last: null, ended: false };
    App.render(true);
    App.find('#player').onmouseleave = keys;
    if (talkFirst) ahead();
    try { await loadApi(); } catch { if (v === mine) { state.trouble = 'offline'; paint(); } return; }
    if (v !== mine) return;
    put(was && !was.done && was.pos > 20 ? Math.max(0, was.pos - 5) : 0);
    state.clock = setInterval(tick, 1000);
  }
  // 재생기를 만든다. 자막은 만들 때만 정할 수 있어서, 켜고 끌 때 같은 자리에서 새로 만든다.
  // hl 을 영어로 두는 까닭: 유튜브는 한국어로 보는 사람에게 한국어 더빙을 먼저 틀어 주는 영상이 있다
  function put(at, list) {
    if (player) player.destroy();
    App.fill('#player', '<div id="yt"></div>');
    player = new YT.Player('yt', {
      ...(v.list ? {} : { videoId: v.id }),
      width: '100%', height: '100%',
      playerVars: {
        autoplay: 1, playsinline: 1, rel: 0, hl: 'en', origin: location.origin, start: Math.floor(at),
        ...(v.list ? { listType: 'playlist', list: v.list, index: list || 0 } : {}),
        ...(state.captions ? { cc_load_policy: 1, cc_lang_pref: 'en' } : {})
      },
      events: {
        onReady() { state.ready = true; paint(); },
        onApiChange() { if (!state.hushed) hush(); },
        onStateChange(e) {
          if (state.turn || !document.fullscreenElement) keys(); // 그냥 볼 때 전체 화면에서는 유튜브의 글쇠를 그대로 쓴다
          if (e.data === YT.PlayerState.PLAYING) {
            state.ended = false;
            state.trouble = null;
            state.begun = true;
            if (v.list && player.getVideoData) App.fill('#title', esc(player.getVideoData().title || v.title)); // 목록으로 볼 때는 지금 나오는 영상의 제목을 보여 준다
            if (state.hushed !== videoNow()) { hush(); state.hushed = videoNow(); }
          }
          if (e.data === YT.PlayerState.PAUSED) save();
          if (e.data === YT.PlayerState.ENDED && !v.list) { state.ended = true; save(true); }
          if (state.turn) state.turn.moved(e.data);
          paint();
        },
        onError(e) { state.trouble = [100, 101, 150].includes(e.data) ? 'video' : 'slow'; paint(); }
      }
    });
    state.ready = false;
    state.hushed = null; // 자막을 끈 영상
    state.begun = false;
    state.wait = state.still = 0;
  }
  // 영상을 만지면 글쇠가 유튜브 안으로 들어가서 스페이스가 이 화면에 오지 않는다. 영상이 움직이거나 마우스가 영상에서 나오면 되찾는다
  function keys() {
    const el = document.activeElement;
    if (el && el.tagName === 'IFRAME') el.blur();
  }
  // 유튜브는 켜지 않아도 자막을 띄우곤 한다. 처음부터 끄는 설정이 없어서, 재생기가 준비되면 자막을 비운다
  function hush() {
    if (!state.captions && player.setOption) player.setOption('captions', 'track', {});
  }
  const videoNow = () => v.list ? (/[?&]v=([\w-]{11})/.exec(player.getVideoUrl()) || [])[1] : v.id;
  function tick() {
    if (state.ready && !state.begun && ++state.still === 2) paint(); // 휴대폰은 영상을 직접 눌러야 시작한다. 그래서 어디를 누를지 알려 준다
    if (!state.begun && ++state.wait === 12 && !state.trouble) { state.trouble = 'slow'; paint(); } // 12초가 지나도 시작하지 않으면 알려 준다
    if (!state.ready || !player.getPlayerState) return;
    const at = player.getCurrentTime();
    if (player.getPlayerState() === 1) {
      state.count++;
      if (state.slowUntil && at > state.slowUntil) { state.slowUntil = null; player.setPlaybackRate(1); }
      if (state.count >= 20) save();
      App.frame();
    } else if (state.turn) state.turn.tick();
  }
  function save(end) {
    if (!state.ready || (!state.count && !end)) return;
    const video = videoNow();
    if (video) Store.add('watch', { video, sec: state.count, pos: end ? 0 : Math.round(player.getCurrentTime()), ...(end ? { end: true } : {}) });
    state.count = 0;
  }

  // 같은 곳을 또 못 들으면 5초 뒤로 → 느리게 → 영어 자막 순서로 도와준다
  const NEXT = ['못 들었어요', '그래도 못 들었어요', '아직 모르겠어요'], DOES = ['5초 뒤로', '같은 곳을 느리게', '영어 자막 켜기'];
  function helpStep() {
    const l = state.lost;
    return l && state.ready && Date.now() - l.when < 45e3 && Math.abs(player.getCurrentTime() - l.at) < 15 ? Math.min(l.step, 2) : 0;
  }
  function help() {
    if (!state.ready) return;
    const step = helpStep(), at = player.getCurrentTime();
    const from = step ? state.lost.from : Math.max(0, at - 5), to = step ? state.lost.at : at;
    state.lost = { from, at: to, step: step + 1, when: Date.now() };
    if (step === 0) Store.add('lost', { video: videoNow(), pos: Math.round(at) });
    if (step === 2 && !state.captions) return captions(true, from);
    if (step >= 1) { player.setPlaybackRate(0.75); state.slowUntil = to + 1; }
    player.seekTo(from, true);
    player.playVideo();
    paint();
  }
  function captions(on, at = player.getCurrentTime()) {
    save();
    state.captions = on;
    put(at, v.list ? player.getPlaylistIndex() : 0);
    paint();
  }

  // 위쪽 막대에는 오늘 들은 시간을, 먼저 말하기를 하는 동안에는 몇 번째 장면인지를 보인다
  function step() {
    if (state.turn) return state.turn.part();
    const sec = P.spent(Store.events, P.dayOf(Date.now())).listen + (state.count || 0);
    return [sec / P.GOAL, `오늘 ${App.minutes(sec)} / 20분`];
  }
  function ahead() {
    talkFirst = false;
    Store.post('api/warm', {}).catch(() => {});
    state.lost = null;
    state.turn = Ahead.start({
      player: () => player, paint, video: videoNow, title: () => (byId(videoNow()) || {}).title || '', text: () => state.captions, captions,
      quit() { state.turn = null; paint(); if (!state.ended) player.playVideo(); }
    });
    paint();
    if (state.ready && player.getPlayerState() !== 1) player.playVideo();
  }
  // 재생기는 그대로 두고 아래쪽만 다시 그린다
  function paint() {
    if (App.screen !== 'watch') return;
    document.getElementById('app').classList.toggle('turn', !!state.turn);
    App.fill('#panel', panel());
    App.fill('#tip', tip());
    App.frame();
  }
  const TROUBLE = {
    offline: '유튜브에 연결할 수 없어요. 인터넷을 확인해 주세요.',
    video: '이 영상은 여기서 틀 수 없어요. 올린 사람이 막아 두었거나 지운 영상이에요.',
    slow: '영상이 아직 안 나와요. 가운데에 재생 단추가 보이면 눌러 주세요. 그래도 안 나오면 유튜브가 잠시 막은 것일 수 있어요. 다른 영상을 보거나 조금 뒤에 다시 열어 주세요.'
  };
  function panel() {
    if (state.trouble) return `<p role="alert">${TROUBLE[state.trouble]}</p>
      <div class="row">${button('다른 영상 보기', 'next', { main: true })}${v.id ? `<a class="btn" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">유튜브에서 보기</a>` : ''}</div>`;
    if (state.turn) return state.turn.view();
    if (state.feel) { const n = pickNext(v); return `<button class="up" data-do="next"><span class="thumb"><img src="${thumb(n)}" alt=""></span><span><span class="sub">다음 영상</span><b lang="en">${esc(n.title)}</b></span>${App.icon('play')}</button>
      <div class="row">${Store.online ? link('이 영상을 영어로 이야기하기', 'retell') : ''}${v.list ? '' : link('이 채널의 최근 영상 보기', 'more')}</div>`; }
    if (state.ended || state.asking) return `<h2>자막 없이 얼마나 알아들었나요?</h2><p class="sub">대답에 따라 다음에 볼 영상의 단계를 맞춰요.</p>
      <div class="feels">${[['most', '거의 다'], ['half', '절반쯤'], ['little', '거의 못']].map(([k, t]) => button(t, 'feel', { feel: k })).join('')}</div>`;
    const step = helpStep();
    return `<button class="btn main help" data-do="help" ${state.ready ? '' : 'disabled'}><b>${NEXT[step]}</b><span>${DOES[step === 2 && state.captions ? 1 : step]}</span></button>
      <div class="row">${state.captions ? link('영어 자막 끄기', 'plain') : ''}${Store.online && state.ready ? link('멈추고 먼저 말하기', 'ahead') : ''}${v.list ? (Store.online && state.begun ? link('이 영상을 영어로 이야기하기', 'retell') : '') : link('여기까지 보고 마치기', 'stop')}</div>`;
  }
  // 제목 아래의 한 줄. 볼 때는 글쇠를, 느낌을 고른 뒤에는 단계가 어떻게 되는지를 알려 준다
  const tip = () => state.feel ? esc(state.feel) : state.still >= 2 && !state.begun ? '영상 가운데의 재생 단추를 누르면 시작해요.' : '<span class="keys"><kbd>스페이스</kbd> 멈추기 <kbd>←</kbd> 못 들었어요</span>';
  const next = () => open(pickNext(v.id ? v : null));

  App.add('watch', {
    once: true,
    wide: true,
    stage: () => state.turn ? state.turn.tone() : 'listen',
    step, art: () => v && v.id && thumb(v),
    enter,
    leave() { close(); if (player) player.destroy(); player = v = null; },
    key(e) {
      if (e.key !== ' ' && e.key !== 'ArrowLeft') return false;
      if (e.target.tagName === 'BUTTON' && e.key === ' ') return false;
      if (state.ready && state.turn) return state.turn.key(e);
      if (!state.ready || state.ended || state.asking) return false;
      if (e.key === 'ArrowLeft') help();
      else if (player.getPlayerState() === 1) player.pauseVideo(); else player.playVideo();
      return true;
    },
    view: () => v ? `<div id="player" class="player" ${v.id ? `style="--art:url(${thumb(v)})"` : ''}></div>
      <div class="under"><div class="name"><h1 tabindex="-1" class="short" lang="en" id="title">${esc(v.title)}</h1><p class="sub">${esc(v.channel)}</p><p id="tip" class="sub" role="status">${tip()}</p></div>
      <div id="panel">${panel()}</div></div>` : '',
    on: {
      help, next, ahead,
      more() { recent(VIDEOS.find(c => c.channel === v.channel)); },
      retell() { Speak.retell(v.list ? { id: videoNow(), title: App.find('#title').textContent } : v); },
      turn(b) { if (state.turn) state.turn.on[b.dataset.what || 'voice'](b); }, // 이름이 없는 것은 재생 단추다
      done() { if (state.turn) state.turn.on.done(); },
      plain() { captions(false); },
      stop() { if (state.ready) player.pauseVideo(); state.asking = true; paint(); },
      feel(b) {
        if (player.pauseVideo) player.pauseVideo();
        const lost = Store.events.filter(e => e.t === 'lost' && e.video === v.id).length;
        Store.add('feel', { video: v.id, feel: b.dataset.feel });
        state.feel = (Store.level() ? LevelScreens.feel(b.dataset.feel, v.level) : '기록했어요.') + (lost ? ` 이 영상에서 ${lost}번 놓쳤어요.` : '');
        paint();
      }
    }
  });

  // ---------- 막힌 표현을 진짜 영상에서 듣기 (유글리시) ----------
  let scene = null, widget = null, yg = null, at = null, slow = null; // at: { now, total, late }
  function loadYg() {
    if (window.YG) return Promise.resolve();
    return yg = yg || new Promise((ok, no) => {
      window.onYouglishAPIReady = ok;
      const s = document.createElement('script');
      s.src = 'https://youglish.com/public/emb/widget.js';
      s.onerror = () => { yg = null; s.remove(); no(new Error('offline')); };
      document.head.append(s);
    });
  }
  App.add('scenes', {
    once: true,
    wide: true,
    stage: 'listen',
    async enter() {
      const mine = scene;
      const keys = on => ['forward', 'replay'].forEach(k => { App.find(`[data-do=${k}]`).disabled = !on; });
      at = null;
      keys(false); // 재생기가 준비되기 전에 누르면 유글리시 안에서 오류가 난다
      try { await loadYg(); } catch { return App.fill('#found', '유글리시에 연결할 수 없어요. 인터넷을 확인해 주세요.'); }
      if (App.screen !== 'scenes' || scene !== mine) return;
      const say = late => App.fill('#found', at.total ? `${at.total.toLocaleString()}개 장면 가운데 ${at.now}번째${late ? '. 영상이 안 나오면 다음 장면을 눌러 주세요.' : ''}` : '이 표현이 나오는 영상을 찾지 못했어요.');
      const box = App.find('.yg'), room = innerHeight - box.getBoundingClientRect().top - 150; // 150 은 영상 아래 속도와 자막 자리
      const width = Math.min(box.clientWidth, Math.max(320, Math.round(room / 0.45)));
      box.style.width = `${width}px`; // 옆에 빈 흰 자리가 남지 않게 상자를 재생기에 맞춘다
      widget = new YG.Widget('yg', {
        width, captionSize: 28,
        components: 8 + 16, autoStart: 1, // 8 자막, 16 속도. 넘기는 단추는 우리 것을 쓴다
        captionColor: '#1d1d1f', markerColor: '#b5dcff', textColor: '#69696e', linkColor: '#0b62d6',
        events: {
          onFetchDone(e) { at = { now: 1, total: e.totalResult }; say(); },
          onPlayerReady() { if (widget) keys(true); },
          onVideoChange(e) {
            if (!at) return;
            at.now = e.trackNumber;
            say();
            clearTimeout(slow);
            slow = setTimeout(() => say(true), 8000);
          },
          onPlayerStateChange(e) { if (e.state === 1 && at) { clearTimeout(slow); say(); } }
        }
      });
      widget.fetch(scene.look[0], 'english', 'us');
    },
    leave() { clearTimeout(slow); if (widget && widget.close) widget.close(); widget = null; },
    view: () => scene ? `<div class="head"><div><h1 tabindex="-1" class="short" lang="en">${esc(scene.key)}</h1><p class="sub">${esc(scene.ko)}</p></div>
        <div class="row">${button('다시 듣기', 'replay')}${button('다음 장면', 'forward', { main: true })}</div></div>
      <div class="yg"><div id="yg"></div></div>
      <p id="found" class="sub" role="status">장면을 찾는 중이에요</p>
      <p class="sub foot">원어민이 이 말을 하는 유튜브 장면이에요. 다섯 장면쯤 들어 보세요. 한국어 자막이 나오면 영상 위쪽의 자막 단추로 꺼 주세요. 장면은 <a href="https://youglish.com" target="_blank" rel="noopener">YouGlish</a>가 유튜브에서 찾아 줘요. 자막 아래의 말하기 칸은 유글리시의 광고라서 이 앱에서는 마이크를 막아 두었어요. ${TERMS}</p>` : '',
    on: { forward() { if (widget) widget.next(); }, replay() { if (widget) widget.replay(); } }
  });

  // 어제나 오늘 2분 넘게 본 영상 가운데 마지막 것. 이야기와 AI 대화에서 쓴다
  function lately() {
    const w = seen(), day = P.dayOf(Date.now());
    return all.filter(v => w[v.id] && w[v.id].sec >= 120 && day - P.dayOf(w[v.id].last) <= 1).sort((a, b) => w[b.id].last - w[a.id].last)[0];
  }

  return { part, go, pickNext, start: id => open(byId[id]), ahead: () => open(pickTalk(), true), talkVideo: pickTalk, news, recent, lately, topicOf, other, chips, aim, thumb, poster, seenLine, left, seen, level };
})();

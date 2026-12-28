'use strict';
// Claude 가 필요한 화면: AI와 대화, 고쳐 말해 보기, 한국어로 말해서 내 표현 만들기, 연결 안내
const Talk = (() => {
  const { esc, play, button, link } = App;
  const { micView, openMic, calm, ring, lit, proof, MIC, timer } = Speak;
  const P = Practice;
  const TROUBLE = {
    signin: 'Claude 로그인이 없거나 끝났어요. 연결 안내를 보고 다시 로그인해 주세요.',
    credit: 'Claude Console에 남은 금액이 없어요. Console의 Billing에서 충전하면 이어서 쓸 수 있어요.',
    busy: 'Claude가 지금 붐벼요. 잠시 뒤에 다시 해 보세요.',
    offline: 'Claude에 연결할 수 없어요. 인터넷을 확인해 주세요.',
    refused: 'Claude의 안전 검사에서 이 대화를 멈췄어요. 다른 이야기로 다시 시작해 주세요.',
    ...MIC
  };
  const why = e => TROUBLE[e.message] || '잠시 문제가 생겼어요. 다시 해 볼까요?';
  async function linked() {
    try { return (await (await fetch('api/ping?claude=1')).json()).claude; } catch { Store.alive(false); return false; }
  }

  // ---------- AI와 대화 ----------
  let c = null; // { turns: [{ who: 'ai' | 'me', text }], step, open, usd, began, trouble, act }. act 가 있으면 그 상황의 상대가 되어 말한다
  let scene = null; // 상황극에서 넘겨받은 상황
  const AI = { voice: 'F4', speed: [0.7, 0.7, 0.72, 0.8, 0.9] };
  // 요즘 배우는 표현을 쓸 만한 이야깃거리를 꺼내게 한다
  const practising = () => {
    const state = P.progress(Store.events);
    return Store.cards().filter(k => state[k.id] && !state[k.id].done).sort((a, b) => state[b.id].last - state[a.id].last).slice(0, 5).map(k => k.key);
  };
  // 고른 분야. 오늘 먼저 꺼낼 것을 맨 앞에 두고, 날마다 돌아간다
  const topics = () => P.turn(Store.topics(), P.dayOf(Date.now()));
  async function voice(text) {
    const r = await fetch(`api/say?voice=${AI.voice}&speed=${AI.speed[Listen.level() - 1]}&text=${encodeURIComponent(text)}`);
    if (!r.ok) throw new Error('fail');
    return URL.createObjectURL(await r.blob());
  }

  // 상대 차례. 글이 나오는 대로 문장마다 소리를 만들어 이어서 튼다
  async function theirs() {
    const mine = c;
    Object.assign(c, { step: 'think', trouble: null });
    App.render();
    const queue = [];
    let wake = () => {}, over = false, text = '', rest = '';
    const push = t => { const url = voice(t); url.catch(() => {}); queue.push(url); wake(); };
    const speaking = (async () => {
      for (let i = 0; ; i++) {
        while (i >= queue.length) { if (over) return; await new Promise(r => { wake = r; }); }
        const url = await queue[i];
        if (c !== mine) return;
        if (c.step === 'think') { c.step = 'talk'; App.render(); }
        await Sound.play('ai', { src: url });
        if (c !== mine) return;
      }
    })();
    speaking.catch(() => {});
    try {
      const r = await fetch('api/talk', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ turns: c.turns, level: Listen.level(), ...(c.act ? { act: c.act.en } : { phrases: practising(), topics: topics(), video: (Listen.lately() || {}).title }) }) });
      const reader = r.body.pipeThrough(new TextDecoderStream()).getReader();
      let buf = '';
      for (;;) {
        const { value, done } = await reader.read();
        if (c !== mine) return reader.cancel();
        buf += value || '';
        const lines = buf.split('\n');
        buf = lines.pop();
        for (const line of lines) {
          const m = JSON.parse(line);
          if (m.error) throw new Error(m.error);
          if (m.usd) c.usd += m.usd;
          if (m.text) { text += m.text; rest += m.text; }
          for (let s; (s = /^([^]*?[.?!]["”’)]*)\s+/.exec(rest)); rest = rest.slice(s[0].length)) push(s[1].trim());
        }
        if (done) break;
      }
      if (rest.trim()) push(rest.trim());
      over = true;
      wake();
      if (!text.trim()) throw new Error('fail');
      c.turns.push({ who: 'ai', text: text.trim() });
      await speaking;
    } catch (e) {
      over = true;
      wake();
      if (c === mine) { c.trouble = e instanceof TypeError ? 'lost' : e.message; c.step = 'stuck'; App.render(); }
      return;
    }
    if (c === mine) ours();
  }
  // 내 차례
  async function ours() {
    const mine = c;
    timer.lap();
    c.step = 'say';
    c.take = Mic.record({ wait: 15, hush: 2.8, most: 90, onLevel: ring });
    App.render();
    const rec = await c.take.done;
    if (!rec || c !== mine || c.step !== 'say') return;
    c.step = 'wait';
    App.render();
    let h = { text: '' };
    try { if (rec.spoke) h = await Mic.hear(rec); } catch (e) { if (c === mine) { c.trouble = e.message; c.step = 'quiet'; App.render(); } return; }
    if (c !== mine) return;
    if (!h.text) { c.step = 'quiet'; return App.render(); }
    c.turns.push({ who: 'me', text: h.text });
    c.open = false;
    timer.lap();
    theirs();
  }
  function endTalk() {
    const { turns, usd, began } = c;
    const mine = turns.filter(t => t.who === 'me').length;
    if (mine) Store.add('talk', { turns, usd, sec: Math.round((Date.now() - began) / 1000) });
    timer.log('talk');
    c = null;
    if (mine >= 2) fix(turns); else App.show('home');
  }

  App.add('talk', {
    once: true,
    stage: () => calm(c && { think: 'listen', talk: 'listen', say: 'speak' }[c.step] || 'rest'),
    async enter() {
      const act = scene;
      scene = null;
      if (!Store.online) return App.show('home', 'replaceState');
      if (!await linked()) return App.show('connect', 'replaceState');
      if (App.screen !== 'talk') return;
      Store.post('api/warm', {}).catch(() => {});
      c = { act, turns: [], step: 'think', open: false, usd: 0, began: Date.now(), trouble: null };
      timer.begin();
      App.render(true);
      try { await openMic(); } catch (e) { if (c) { c.step = 'stuck'; c.trouble = e.message; App.render(); } return; }
      if (c) theirs();
    },
    leave() {
      if (c && c.turns.some(t => t.who === 'me')) Store.add('talk', { turns: c.turns, usd: c.usd, sec: Math.round((Date.now() - c.began) / 1000) });
      if (c) timer.log('talk');
      c = null; Sound.stop(); Mic.close();
    },
    key(e) {
      if (e.key === 'Escape') return true; // 한창 말하다가 잘못 눌러 닫히지 않게 한다
      if (c && e.key === ' ' && c.step === 'say') { c.take.stop(); return true; }
    },
    view() {
      const act = c ? c.act : scene, name = act ? act.name : 'AI와 대화';
      const intro = `<h1 tabindex="-1">${esc(name)}</h1><p class="sub lead">${act ? `이번에는 AI가 ${esc(act.who)} 역할이에요. 정해진 말이 없으니 하고 싶은 대로 말해 보세요.` : '고칠 곳은 대화가 끝난 뒤에 한두 개만 알려 줘요. 틀려도 계속 말해 보세요.'}</p>`;
      if (!c) return intro + micView('busy', 'Claude에 연결하는 중이에요');
      const ai = c.turns.findLast(t => t.who === 'ai'), me = c.turns.findLast(t => t.who === 'me');
      const mic = { think: ['busy', '상대가 생각하는 중이에요'], talk: ['hear', '상대가 말하고 있어요'], say: ['on', '말해 보세요<small>다 말했으면 <kbd>스페이스</kbd></small>'],
        wait: ['busy', '받아쓰는 중이에요'], quiet: ['off', '말소리가 안 들렸어요'], stuck: ['off', ''] }[c.step];
      return `${c.turns.length ? `<h1 tabindex="-1" class="sr">${esc(name)}</h1>` : intro}
        ${me ? `<section class="said mine"><p class="sub">내가 한 말</p><p lang="en">${esc(me.text)}</p></section>` : ''}
        ${ai && c.step !== 'think' ? `<section class="said"><p class="${c.open ? 'sub' : 'sr'}">상대가 한 말</p>${c.open ? `<p lang="en" class="line">${esc(ai.text)}</p>` : ''}
          <div class="row">${link('다시 듣기', 'replay')}${c.open ? '' : link('글로 보기', 'open')}</div></section>` : ''}
        ${c.trouble ? `<section class="card gap"><p role="alert">${why({ message: c.trouble })}</p><div class="row">${c.trouble === 'signin' ? button('연결 안내 보기', 'go', { main: true, to: 'connect' }) : button('다시 하기', 'again', { main: true })}</div></section>` : micView(...mic)}
        <div class="row">${c.step === 'quiet' ? button('다시 말하기', 'speak', { main: true }) : ''}${button('대화 끝내기', 'end')}</div>`;
    },
    on: {
      done() { c.take.stop(); },
      again() { c.trouble = null; if (c.turns.length && c.turns.at(-1).who === 'ai') ours(); else openMic().then(theirs, e => { if (c) { c.trouble = e.message; App.render(); } }); },
      speak() { c.trouble = null; ours(); },
      open() { c.open = true; App.render(); },
      async replay() { // 다시 듣는 동안에는 마이크를 멈췄다가 끝나면 다시 켠다
        const mine = c, ai = c.turns.findLast(t => t.who === 'ai');
        if (c.step === 'say') { c.step = 'talk'; c.take.stop(); App.render(); }
        try { await Sound.play('ai', { src: await voice(ai.text) }); } catch { /* 못 만들면 바로 내 차례로 */ }
        if (c === mine && c.step === 'talk') ours();
      },
      end: endTalk
    }
  });

  // ---------- 고쳐 말해 보기 ----------
  let f = null; // { kind, body, items, i, step, heard, how, trouble }
  async function fix(turns) { begin('better', { turns }); }
  async function begin(kind, body) {
    f = { kind, body, items: [], i: 0, step: 'load', trouble: null, dropped: 0, kept: 0 };
    const mine = f;
    App.show('fix', 'replaceState');
    if (!await linked()) { if (f === mine) App.show('connect', 'replaceState'); return; }
    load();
  }
  async function load() {
    const mine = f;
    Object.assign(f, { step: 'load', trouble: null });
    App.render(true);
    try {
      const r = await Store.post(`api/${f.kind}`, f.body);
      Store.add('cost', { usd: r.usd, what: mine.kind });
      if (f !== mine) return;
      Object.assign(f, { items: r.items, dropped: r.dropped, step: r.items.length ? 'try' : 'end' });
    } catch (e) { if (f !== mine) return; f.trouble = e.message; }
    timer.begin();
    App.render(true);
  }
  async function attempt() {
    const mine = f;
    f.trouble = null;
    try { await openMic(); } catch (e) { if (f === mine) { f.trouble = e.message; App.render(); } return; }
    if (f !== mine) return;
    f.step = 'say';
    f.take = Mic.record({ onLevel: ring });
    App.render();
    const rec = await f.take.done;
    if (!rec || f !== mine || f.step !== 'say') return;
    f.step = 'wait';
    App.render();
    let h = { text: '', start: null };
    try { if (rec.spoke) h = await Mic.hear(rec); } catch (e) { if (f === mine) { f.trouble = e.message; f.step = 'try'; App.render(); } return; }
    if (f === mine) reveal(h);
  }
  function reveal(h) {
    const { card, line } = f.items[f.i];
    Object.assign(f, { heard: h, how: h.text ? P.judge(card, h) : 'miss', step: 'show' });
    App.render(true);
    voice(line).then(src => { if (f && f.step === 'show') Sound.play('fix', { src }); }, () => {});
  }
  function keep() {
    const made = Store.add('card', { card: f.items[f.i].card, said: f.items[f.i].said });
    Store.add('say', { card: made.id, scene: -1, how: f.how, start: f.heard.start, text: f.heard.text, new: true });
    f.kept++;
    after();
  }
  function after() {
    Sound.stop();
    f.i++;
    f.step = f.i < f.items.length ? 'try' : 'end';
    if (f.step === 'end') { timer.log('fix'); Mic.close(); }
    App.render(true);
  }

  App.add('fix', {
    once: true,
    stage: () => f && f.step === 'say' ? 'speak' : 'rest',
    step: () => f && f.items.length && f.step !== 'end' && [f.i / f.items.length, `${f.i + 1} / ${f.items.length}`],
    leave() { if (f && f.step !== 'end' && f.items.length) timer.log('fix'); f = null; Sound.stop(); Mic.close(); },
    key(e) { if (f && e.key === ' ' && f.step === 'say') { f.take.stop(); return true; } },
    view() {
      if (!f) return '';
      const korean = f.kind === 'mine';
      if (f.trouble && f.step === 'load') return `<h1 tabindex="-1">아직 못 읽었어요</h1><p class="lead" role="alert">${why({ message: f.trouble })}</p>
        <div class="row">${f.trouble === 'signin' ? button('연결 안내 보기', 'go', { main: true, to: 'connect' }) : button('다시 하기', 'load', { main: true })}</div>`;
      if (f.step === 'load') return `<h1 tabindex="-1">${korean ? '영어 표현을 고르는 중이에요' : '고칠 곳을 찾는 중이에요'}</h1><p class="sub lead">원어민 통화 기록에 실제로 나오는 표현인지 확인하면서 골라요. 30초쯤 걸려요.</p>${micView('busy', '')}`;
      if (f.step === 'end') {
        const gone = f.dropped ? `통화 기록에서 확인하지 못한 표현 ${f.dropped}개는 뺐어요.` : '';
        const [title, text] = f.kept ? [`내 표현에 ${f.kept}개를 담았어요`, '내일부터 다른 상황으로 다시 물어볼게요.'] : f.items.length ? ['다 봤어요', '담은 표현은 없어요.']
          : f.dropped ? ['가르쳐 드릴 표현을 못 찾았어요', ''] : ['고칠 곳이 없었어요', '지금 한 말이 이미 자연스러웠어요.'];
        return `<h1 tabindex="-1">${title}</h1><p class="sub lead">${text} ${gone}</p>
          <div class="row">${button('마치기', 'close', { main: true })}${link('내 표현 보기', 'go', { to: 'mine' })}</div>`;
      }
      const { said, hint, line, card } = f.items[f.i];
      const mine = `<section class="said"><p class="sub">${korean ? '한국어로 한 말' : '내가 한 말'}</p><p class="line" ${korean ? '' : 'lang="en"'}>${esc(said)}</p></section>`;
      if (f.step !== 'show') return `<h1 tabindex="-1" class="short">${korean ? '영어로 먼저 말해 보세요' : '어떻게 고치면 좋을까요?'}</h1><p class="sub">${esc(hint)}</p>${mine}
        ${f.trouble ? `<p role="alert" class="gap">${why({ message: f.trouble })}</p>` : ''}
        ${f.step === 'try' ? micView('ready', '눌러서 말해 보세요', 'attempt') : f.step === 'say' ? micView('on', '말해 보세요<small>다 말했으면 <kbd>스페이스</kbd></small>') : micView('busy', '받아쓰는 중이에요')}
        <div class="row">${link('바로 보기', 'peek')}</div>`;
      return `<h1 tabindex="-1" class="short">${{ good: '바로 나왔어요', slow: '나왔는데 조금 걸렸어요', miss: '이렇게 말해요' }[f.how]}</h1>${mine}
        ${f.heard.text ? `<section class="said"><p class="sub">다시 한 말</p><p lang="en" class="line">${esc(f.heard.text)}</p></section>` : ''}
        <section class="card best"><p class="sub">원어민이라면</p><div class="pair"><p lang="en" class="line">${lit(card, line)}</p>${play('fix', { src: `api/say?voice=${AI.voice}&text=${encodeURIComponent(line)}` })}</div>
          <p class="key"><strong lang="en">${esc(card.key)}</strong> ${esc(card.ko)}</p><p class="sub">${esc(card.note)}</p>${proof(card)}</section>
        <div class="row">${button('내 표현에 담고 다음', 'keep', { main: true })}${link('담지 않고 다음', 'drop')}</div>`;
    },
    on: { attempt, load, keep, drop: after, done() { f.take.stop(); }, peek() { const was = f.step; f.step = 'skip'; if (was === 'say') f.take.stop(); reveal({ text: '', start: null }); } }
  });

  // ---------- 한국어로 말해서 내 표현 만들기 ----------
  let k = null; // { step, trouble, take }
  App.add('korean', {
    stage: () => k && k.step === 'on' ? 'speak' : 'rest',
    async enter() {
      if (!Store.online) return App.show('home', 'replaceState');
      k = { step: 'ready', trouble: null };
      App.render();
      if (!await linked()) App.show('connect', 'replaceState'); else Store.post('api/warm', {}).catch(() => {});
    },
    leave() { k = null; Mic.close(); },
    key(e) { if (k && e.key === ' ' && k.step === 'on') { k.take.stop(); return true; } },
    view() {
      if (!k) return '';
      return `<h1 tabindex="-1">내가 자주 하는 말로 배우기</h1>
        <p class="sub lead">오늘 있었던 일을 한국어로 1분쯤 말해 보세요. 영어로도 자주 할 만한 말 세 개를 골라 원어민 표현으로 만들어요.</p>
        ${k.trouble ? `<p role="alert" class="gap">${k.trouble === 'quiet' ? '말소리가 안 들렸어요. 다시 말해 보세요.' : why({ message: k.trouble })}</p>` : ''}
        ${k.step === 'ready' ? micView('ready', '누르고 한국어로 말해 보세요', 'tell') : k.step === 'on' ? micView('on', '누구와 무슨 일이 있었나요?<small>다 말했으면 <kbd>스페이스</kbd></small>') : micView('busy', '받아쓰는 중이에요')}`;
    },
    on: {
      done() { k.take.stop(); },
      async tell() {
        const mine = k;
        k.trouble = null;
        try { await openMic(); } catch (e) { if (k === mine) { k.trouble = e.message; App.render(); } return; }
        if (k !== mine) return;
        k.step = 'on';
        k.take = Mic.record({ wait: 15, hush: 8, most: 75, onLevel: ring });
        App.render();
        const rec = await k.take.done;
        if (!rec || k !== mine) return;
        k.step = 'wait';
        App.render();
        let h = { text: '' };
        try { if (rec.spoke) h = await Mic.hear(rec, 'ko'); } catch (e) { if (k === mine) Object.assign(k, { step: 'ready', trouble: e.message }); return App.render(); }
        if (k !== mine) return;
        if (!h.text) { Object.assign(k, { step: 'ready', trouble: 'quiet' }); return App.render(); }
        begin('mine', { text: h.text });
      }
    }
  });

  // ---------- Claude 연결 안내 ----------
  let state = null; // 확인 결과
  const code = text => `<div class="code"><code>${esc(text)}</code>${button('복사', 'copy', { text })}</div>`;
  App.add('connect', {
    enter() { state = null; App.render(); },
    view: () => `<h1 tabindex="-1">Claude를 연결해 주세요</h1>
      <p class="sub lead">AI와 대화하기와 고쳐 말하기에만 필요해요. 표현 연습, 이야기 두 번 하기, 듣기는 연결하지 않아도 돼요.</p>
      <section class="card steps"><h2>1. 연결 도구 설치하기</h2><p class="sub">터미널을 열고 아래 줄을 붙여 넣은 뒤 엔터를 눌러요.</p>${code('curl -fsSL https://platform.claude.com/install/ant.sh | sh')}
        <h2>2. 로그인하기</h2><p class="sub">아래 줄을 실행하면 브라우저가 열려요. Claude Console 계정으로 로그인하고 허용을 눌러요. ‘ant’를 찾을 수 없다고 나오면 터미널을 새로 열어 보세요.</p>${code('ant auth login')}
        <h2>3. 확인하기</h2><div class="row">${button(state === 'wait' ? '확인하는 중' : '연결 확인', 'check', { main: true, off: state === 'wait' })}</div>
        ${state && state !== 'wait' ? `<p class="gap" role="status">${state === 'ok' ? '연결됐어요.' : why({ message: state })}</p>` : ''}
        ${state === 'ok' ? button('AI와 대화 시작', 'go', { main: true, to: 'talk' }) : ''}</section>
      <section class="card"><h2>알아 둘 것</h2>
        <p>Claude Console은 claude.ai와 따로 만드는 계정이고, 쓴 만큼 돈이 나가요. 하루에 10분 대화하고 한 번 고쳐 받으면 한 달에 2~3달러쯤으로 어림해요.</p>
        <p class="gap">Claude에게는 받아쓴 글과 듣기 단계, 배우는 표현, 고른 분야, 최근에 본 영상 제목, 고른 상황극의 내용만 보내요. 녹음은 이 맥 밖으로 나가지 않아요. 고쳐 말하기에 쓰는 모델은 보낸 글을 30일 동안 보관해요.</p>
        <p class="gap">이 맥에서 Claude Code도 쓴다면, Claude Code가 자기 로그인이 곧 끝난다고 알릴 때 먼저 <code>/login</code>을 해 주세요. 그대로 두면 묻지 않고 이 계정으로 바뀌어서, 하던 대화를 이 계정으로 보내고 요금도 여기로 청구될 수 있어요.</p></section>`,
    on: {
      async copy(b) { try { await navigator.clipboard.writeText(b.dataset.text); b.textContent = '복사했어요'; } catch { b.textContent = '직접 골라 복사해 주세요'; } },
      async check() {
        state = 'wait';
        App.render();
        try { await Store.post('api/claude', {}); state = 'ok'; } catch (e) { state = e.message; }
        App.render();
      }
    }
  });

  return { fix, act(item) { scene = item; App.show('talk'); } };
})();

'use strict';
// 말하기 놀이 여섯: 상황극, 둘 중 하나, 돌려 말하기, 장면 보고 말하기, 맞장구치기, 숫자 말하기. 자료는 src/plays.js 와 src/quiz.js 에 있다.
// 모두 같은 틀이다: 상대 말을 듣거나 물음을 보고 → 말하고 → 끝난 뒤에 내 말과 원어민의 말을 견준다. 도중에는 고쳐 주지 않는다
const Plays = (() => {
  const { esc, play, button, link } = App;
  const { micView, openMic, calm, ring, MIC, WAIT, timer } = Speak;
  const P = Practice;
  const LISTS = { act: PLAYS.acts, pick: PLAYS.picks, word: PLAYS.words, shot: PLAYS.shots, nod: PLAYS.nods, num: QUIZ.nums };
  const SEC = { why: 30, back: 20, word: 30, shot: 40 }; // 시간을 정해 두고 말하는 곳
  const MANY = { word: 3, nod: 5, num: 5 }; // 한 판에 여러 개가 나오는 놀이

  // 안 해 본 것부터. 하지 않아도 날마다 다른 것이 맨 앞에 온다. 다 해 봤으면 한 지 오래된 것부터
  function line(kind) {
    const last = {}, list = P.order(LISTS[kind], Store.topics());
    for (const e of Store.events) if (e.t === 'play' && e.kind === kind) last[e.item] = e.at;
    return [...P.turn(list.filter(x => !last[x.id]), P.dayOf(Date.now()) * (MANY[kind] || 1)), ...list.filter(x => last[x.id]).sort((a, b) => last[a.id] - last[b.id])];
  }

  // ---------- 여섯이 같이 쓰는 걸음 ----------
  // g: 지금 하는 한 판. { kind, list, at, item, step, i, round, side, said: [{ text, url, ready }], open, hint, shown, trouble }
  // step: ready 읽고 시작하기 → talk 상대 말 듣기 → on 말하기 → wait 받아쓰기 → look 견주기. 막히면 stuck, 말이 없으면 quiet
  let g = null;
  function open(kind, item) {
    const list = line(kind), at = item ? list.indexOf(item) : 0;
    g = { kind, list, at, item: item || list[0], step: 'ready', i: 0, round: 1, said: [], trouble: null };
    timer.begin();
  }
  // 하던 소리와 녹음을 멈추고 새 걸음을 시작한다. 돌려주는 함수는 아직 이 걸음을 하는 중인지 알려 준다. again 은 다시 하기를 누르면 부를 것
  function run(again) {
    const mine = g, key = {}, take = g.take;
    Object.assign(g, { key, again, take: null, trouble: null });
    Sound.stop();
    if (take) take.stop();
    return () => g === mine && mine.key === key;
  }
  const stop = trouble => { Object.assign(g, { step: trouble === 'quiet' ? 'quiet' : 'stuck', trouble }); App.render(true); };
  // 상대가 말한다. 소리가 여럿이면 잇달아 튼다. 끝까지 나왔으면 참
  async function hear(on, clips, step = 'talk') {
    g.step = step;
    App.render(true);
    let how;
    for (const clip of [clips].flat()) {
      how = await Sound.play(clip);
      if (!on()) return false;
      if (how !== 'ended') break;
    }
    timer.lap();
    if (how !== 'ended') stop('sound');
    return how === 'ended';
  }
  async function mic(on) {
    try { await openMic(); } catch (e) { if (on()) stop(e.message); return false; }
    return on();
  }
  // 내가 말한다. sec 를 주면 그동안만 듣고 남은 시간을 보여 준다. 짧은 말은 quick 으로 빨리 넘어가고, about 을 주면 문장이 끝난 것 같을 때 넘어간다.
  // 녹음을 돌려주고, 그만뒀으면 null
  async function speak(on, { sec = 0, quick = false, about = null } = {}) {
    if (!await mic(on)) return null;
    g.step = 'on';
    g.take = Mic.record({ ...(sec ? { wait: sec, hush: 8, most: sec } : quick ? { wait: 6, hush: 1.1, most: 12 } : { wait: 12, hush: 3, most: 30, ask: about, enough: h => P.whole(h.text) ? 1.3 : 0 }), onLevel: ring });
    g.sec = sec;
    App.render(!!sec);
    const began = Date.now(), clock = sec && setInterval(() => App.fill('#left', String(Math.max(0, Math.ceil(sec - (Date.now() - began) / 1000)))), 250);
    const rec = await g.take.done;
    clearInterval(clock);
    if (!rec || !on()) return null;
    timer.lap();
    return rec;
  }
  // 받아쓰기는 뒤에서 하고 기다리지 않는다. 그래서 상황극이 끊기지 않고 이어진다. about 은 Mic.hear 에 알려 줄 것
  function note(rec, about) {
    const it = { text: '', url: rec.spoke ? Mic.url(rec) : '' };
    it.ready = rec.spoke ? Mic.hear(rec, about).then(h => { it.text = h.text; }, e => { it.trouble = e.message; }) : null;
    return it;
  }
  // more 는 기록에 더 남길 것. 받아쓴 글을 보고 정하려면 함수로 준다. 맞장구는 한 판에 여러 개를 하므로 하나씩 남긴다
  async function finish(on, more, last = true) {
    g.step = 'wait';
    App.render(true);
    if (last) Mic.close();
    await Promise.all(g.said.map(s => s.ready));
    if (!on()) return;
    g.step = 'look';
    const did = g.kind === 'nod' ? g.list.slice(0, MANY.nod).map((x, n) => [x, [g.said[n]]]) : [[g.item, g.said]];
    for (const [item, said] of did) Store.add('play', { kind: g.kind, item: item.id, said: said.map(s => s.text), ...(typeof more === 'function' ? more() : more) });
    App.render(true);
  }

  // ---------- 여러 화면이 같이 쓰는 조각 ----------
  const clock = () => g.sec ? `<p class="clock" aria-hidden="true"><span id="left">${g.sec}</span></p>` : '';
  const SPEAK = '말해 보세요<small>다 말했으면 <kbd>스페이스</kbd></small>', KEEP = '막히면 쉬운 말로 돌려서 계속해 보세요<small>다 말했으면 <kbd>스페이스</kbd></small>';
  const stuck = () => `<section class="card gap"><p role="alert">${g.trouble === 'quiet' ? '말소리가 안 들렸어요. 마이크를 확인하고 다시 해 보세요.' : MIC[g.trouble] || '소리를 틀 수 없었어요.'}</p><div class="row">${button('다시 하기', 'again', { main: true })}</div></section>`;
  // 내가 한 말. show 로 글을 꾸밀 수 있다
  const mine = (s, i, show = esc) => `<div class="pair">${s.text ? `<p lang="en">${show(s.text)}</p>` : `<p class="sub">${MIC[s.trouble] || '말소리가 안 들렸어요.'}</p>`}${s.url ? play(`mine${i}`, { src: s.url, label: '내 목소리 듣기' }) : ''}</div>`;
  const best = (text, clip, name = '원어민이라면') => `<section class="card best"><p class="sub">${name}</p><div class="pair"><p lang="en" class="line long">${esc(text)}</p>${play(clip)}</div></section>`;
  const fix = () => link('고쳐 말할 곳 찾기', 'fix');

  // ---------- 상황극 ----------
  // 상대의 말은 정해진 차례로 나온다. 한 바퀴 돌고 나면 힌트 없이 한 번 더 한다
  const act = part => g.item.clips ? g.item.clips[part] : `acts/${g.item.id}-${part}`;
  // 듣기의 대화 한 편을 상황극으로 바꾼다. 나는 나중에 입을 여는 사람이 된다. 한 사람이 잇달아 한 말은 한 마디로 묶는다
  let given = null; // 듣기에서 넘겨받은 대화
  function role(d) {
    const me = 1 - d.lines[0][0], turns = [], clips = {}, runs = [];
    d.lines.forEach(([who, en, ko], n) => {
      const last = runs.at(-1), x = { who, en, ko, clips: [`duos/${d.id}-${n + 1}`] };
      if (last && last.who === who) Object.assign(last, { en: `${last.en} ${en}`, ko: `${last.ko} ${ko}`, clips: [...last.clips, ...x.clips] }); else runs.push(x);
    });
    runs.forEach((x, n) => {
      if (x.who === me) { turns.push([runs[n - 1].en, x.ko, x.en]); clips[`${turns.length}-cue`] = runs[n - 1].clips; clips[`${turns.length}-line`] = x.clips; }
      else if (n === runs.length - 1) clips.end = x.clips;
    });
    given = { id: d.id, name: d.name, ko: d.ko, who: d.who[1 - me][1], me: d.who[me][1], turns, clips, end: clips.end ? runs.at(-1).en : null };
    App.show('act');
  }
  async function turn() {
    const on = run(turn), over = g.i === g.item.turns.length;
    if (over && !g.item.end) return finish(on, { round: g.round }); // 내 말로 끝나는 대화
    Object.assign(g, { open: false, hint: g.round === 1, shown: false, sec: 0 });
    if (!over && !await mic(on)) return; // 허락을 묻는 창이 상대 말을 가리지 않게 마이크부터 켠다
    if (!await hear(on, act(over ? 'end' : `${g.i + 1}-cue`))) return;
    if (over) finish(on, { round: g.round }); else reply(on);
  }
  async function reply(on) {
    const about = { before: g.item.turns[g.i][0] };
    const rec = await speak(on, { about });
    if (!rec) return;
    if (!rec.spoke && !g.shown) return model();
    g.said[g.i++] = note(rec, about);
    turn();
  }
  // 말이 안 나오면 원어민의 말을 들려주고 따라 말하게 한다. 그래야 이야기가 이어진다
  async function model() {
    const on = run(model);
    g.shown = true;
    if (await hear(on, act(`${g.i + 1}-line`), 'model')) reply(on);
  }
  function viewAct() {
    const { item, step, i, round } = g;
    if (step === 'ready') {
      const done = new Set(Store.events.filter(e => e.t === 'play' && e.kind === 'act').map(e => e.item));
      return `<p class="sub">상황극</p><h1 tabindex="-1" class="ko">${esc(item.name)}</h1>
        <p class="lead">${esc(item.ko)}${item.me ? ` 이번에는 내가 ${esc(item.me)}예요.` : ''}</p>
        <p class="sub gap">상대가 말하면 바로 대답해요. ${item.turns.length}번 주고받으면 끝나고, 그때 원어민의 말과 견줘 봐요.</p>
        ${micView('ready', `누르면 ${esc(item.who)}의 말이 나와요`, 'begin')}
        <div class="row">${link('다른 상황', 'other')}</div>
        <details class="all"><summary>상황 모두 보기</summary><div class="chips">${LISTS.act.map(a => `<button data-do="choose" data-item="${a.id}" aria-pressed="${a === item}">${esc(a.name)}${done.has(a.id) ? '<span class="sr">, 해 봤어요</span>' : ''}</button>`).join('')}</div></details>`;
    }
    if (step === 'look') return `<h1 tabindex="-1">${round === 1 ? '끝까지 말했어요' : '힌트 없이 해냈어요'}</h1>
      <p class="sub lead">${round === 1 ? '원어민의 말을 들어 보고, 이번에는 힌트 없이 한 번 더 해 보세요.' : '같은 뜻이면 말이 달라도 괜찮아요. 받아쓴 글은 실제로 한 말과 조금 다를 수 있어요.'}</p>
      <section class="card list laps">${item.turns.map(([cue, , best], n) => `<div><p class="sub said-cue">${play(act(`${n + 1}-cue`))}<span lang="en">${esc(cue)}</span></p>
        <div class="two"><div><p class="sub">내 말</p>${mine(g.said[n] || {}, n)}</div><div><p class="sub">원어민이라면</p><div class="pair"><p lang="en"><strong>${esc(best)}</strong></p>${play(act(`${n + 1}-line`))}</div></div></div></div>`).join('')}</section>
      <div class="row">${round === 1 ? button('힌트 없이 한 번 더', 'twice', { main: true }) : button('다른 상황 하기', 'more', { main: true })}${item.en ? link('AI와 같은 상황으로 이어 하기', 'ai') : ''}${fix()}${round === 1 ? link('다른 상황 하기', 'more') : ''}</div>`;
    const over = i === item.turns.length, [cue, ko, best] = over ? [item.end] : item.turns[i];
    return `<p class="sub">${esc(item.name)}</p>
      <h1 tabindex="-1" class="ko" ${g.shown ? 'lang="en"' : ''}>${over ? '마지막 인사예요' : g.shown ? esc(best) : g.hint ? esc(ko) : '힌트 없이 대답해 보세요'}</h1>
      ${g.shown && step !== 'model' ? `<p class="sub">${esc(ko)}</p>` : ''}
      ${g.open ? `<div class="cue"><p lang="en">${esc(cue)}</p></div>` : ''}
      ${step === 'stuck' ? stuck() : step === 'on' ? micView('on', g.shown ? '따라 말해 보세요<small>다 말했으면 <kbd>스페이스</kbd></small>' : SPEAK) : step === 'wait' ? micView('busy', WAIT)
        : micView('hear', step === 'model' ? '원어민은 이렇게 말해요' : `${esc(item.who)}의 말이 나오고 있어요`)}
      <div class="row">${step === 'wait' || step === 'stuck' ? '' : `${over || g.shown ? '' : link('모르겠어요', 'model')}${step === 'on' ? link('다시 듣기', 'again') : ''}${g.open || g.shown ? '' : link('상대 말 글로 보기', 'open')}${!over && !g.hint && !g.shown ? link('힌트 보기', 'hint') : ''}`}</div>`;
  }

  // ---------- 둘 중 하나 ----------
  const pick = part => `picks/${g.item.id}-${part}`;
  function ask() { run(ask); g.step = 'ready'; App.render(true); Sound.play(pick('ask')); }
  async function why() {
    const on = run(why);
    Object.assign(g, { said: [], step: 'open' }); // 마이크를 써도 되는지 묻는 창이 떠 있는 동안
    const rec = await speak(on, { sec: SEC.why });
    if (!rec) return;
    if (!rec.spoke) return stop('quiet');
    g.said = [note(rec, { before: g.item.ask })];
    back();
  }
  // 고른 쪽에 맞춰 상대가 되묻는다
  async function back() {
    const on = run(back);
    g.open = false;
    if (!await hear(on, pick(`${g.side}-back`))) return;
    const rec = await speak(on, { sec: SEC.back });
    if (!rec) return;
    g.said[1] = note(rec, { before: g.item[g.side][1] });
    finish(on, { side: g.side });
  }
  function viewPick() {
    const { item, step, side } = g, own = item[side], second = g.said.length > 0;
    if (step === 'ready') return `<p class="sub">둘 중 하나</p>
      <div class="ask"><h1 tabindex="-1" class="short" lang="en">${esc(item.ask)}</h1>${play(pick('ask'))}</div>
      <div class="options">${['a', 'b'].map((k, n) => `<button class="option" data-do="side" data-side="${k}"><b>${n + 1}</b>${esc(item[k][0])}</button>`).join('')}</div>
      <p class="sub gap">고르면 바로 시작해요. 왜 그런지 30초 동안 말하고 나면, 상대가 한 번 되물어요.</p>
      <div class="row">${link('다른 질문', 'other')}</div>`;
    if (step === 'look') return `<h1 tabindex="-1" class="short">${g.round === 1 ? '생각을 영어로 말했어요' : '반대쪽도 말했어요'}</h1>
      <p class="sub" lang="en">${esc(item.ask)}</p>
      <section class="said"><p class="sub">내 생각: ${esc(own[0])}</p>${mine(g.said[0], 0)}</section>
      <section class="said"><p class="said-cue sub">${play(pick(`${side}-back`))}<span lang="en">${esc(own[1])}</span></p>${mine(g.said[1], 1)}</section>
      ${best(own[2], pick(`${side}-say`), '이렇게 말할 수도 있어요')}
      <div class="row">${g.round === 1 ? button('반대쪽도 말해 보기', 'flip', { main: true }) : button('다른 질문 하기', 'more', { main: true })}${fix()}${g.round === 1 ? link('다른 질문 하기', 'more') : ''}</div>`;
    const talking = step === 'talk';
    return `<p class="sub" lang="en">${esc(item.ask)}</p>
      <h1 tabindex="-1" class="ko">${step === 'wait' ? '다 말했어요' : talking || second ? '되물은 말에 대답해 보세요' : `왜 ‘${esc(own[0])}’인가요?`}</h1>
      ${g.open ? `<div class="cue"><p lang="en">${esc(own[1])}</p></div>` : ''}
      ${step === 'stuck' || step === 'quiet' ? stuck() : step === 'on' ? clock() + micView('on', KEEP) : micView(...(talking ? ['hear', '상대가 되묻고 있어요'] : ['busy', step === 'wait' ? WAIT : '']))}
      <div class="row">${second && step === 'on' ? link('다시 듣기', 'again') : ''}${second && !g.open && (talking || step === 'on') ? link('상대 말 글로 보기', 'open') : ''}</div>`;
  }

  // ---------- 돌려 말하기, 장면 보고 말하기 ----------
  async function tell() {
    const on = run(tell);
    const rec = await speak(on, { sec: SEC[g.kind] });
    if (!rec) return;
    if (!rec.spoke) return stop('quiet');
    g.said = [note(rec)];
    finish(on, {}, g.kind === 'shot' || g.i === MANY.word - 1);
  }
  function underline(ban, text) {
    let out = '', at = 0;
    for (const m of P.slips(ban, text)) { out += `${esc(text.slice(at, m.index))}<span class="missed-word">${esc(m[0])}</span>`; at = m.index + m[0].length; }
    return out + esc(text.slice(at));
  }
  const banned = w => `<p class="ban"><span class="sr">쓰면 안 되는 말: </span>${w.ban.map(b => `<span lang="en">${esc(b)}</span>`).join('')}</p>`;
  function viewWord() {
    const { item: w, step, i } = g;
    if (step === 'look') {
      const n = new Set(P.slips(w.ban, g.said[0].text).map(m => m[0].toLowerCase())).size;
      return `<h1 tabindex="-1" class="short">${!g.said[0].text ? '다시 해 볼까요?' : n ? `쓰면 안 되는 말을 ${n}개 썼어요` : '금지어 없이 설명했어요'}</h1>
        <p class="sub">${esc(w.ko)}</p>
        <section class="said"><p class="sub">내 설명</p>${mine(g.said[0], 0, t => underline(w.ban, t))}</section>
        ${best(w.say, `words/${w.id}`, '이렇게 설명할 수도 있어요')}
        <div class="row">${i < 2 ? button('다음 낱말', 'next', { main: true }) : button('세 개 더 하기', 'more', { main: true })}${link('한 번 더 말하기', 'tell')}</div>`;
    }
    return `<p class="sub">돌려 말하기</p><h1 tabindex="-1">${esc(w.ko)}</h1>
      ${step === 'ready' ? '<p class="sub lead">이 말을 모르는 외국인 친구에게 영어로 설명해 보세요. 아래 낱말은 쓰면 안 돼요.</p>' : ''}${banned(w)}
      ${step === 'stuck' || step === 'quiet' ? stuck() : step === 'on' ? clock() + micView('on', KEEP) : step === 'wait' ? micView('busy', WAIT) : micView('ready', `누르면 ${SEC.word}초 말하기를 시작해요`, 'tell')}
      <div class="row">${step === 'ready' ? link('다른 낱말', 'swap') : ''}</div>`;
  }
  const still = s => `https://i.ytimg.com/vi/${s.video}/maxres${s.at}.jpg`;
  const frame = s => `<div class="shot"><img src="${still(s)}" data-or="https://i.ytimg.com/vi/${s.video}/hq${s.at}.jpg" alt="${esc(s.ko)}"></div>`;
  function viewShot() {
    const { item: s, step } = g;
    if (step === 'look') return `${frame(s)}<h1 tabindex="-1" class="short">장면을 영어로 말했어요</h1>
      <section class="said"><p class="sub">내 설명</p>${mine(g.said[0], 0)}</section>
      ${best(s.say, `shots/${s.id}`, '이렇게 말할 수도 있어요')}
      <div class="row">${button('이 영상 보기', 'watch', { main: true, pic: 'play' })}${link('다른 장면', 'more')}${link('한 번 더 말하기', 'tell')}</div>`;
    return `${frame(s)}<h1 tabindex="-1" class="short">무엇이 보이나요?</h1>
      ${step === 'ready' ? '<p class="sub">누가 어디서 무엇을 하고 있나요? 곧 무슨 일이 생길 것 같나요?</p>' : ''}
      ${step === 'stuck' || step === 'quiet' ? stuck() : step === 'on' ? clock() + micView('on', KEEP) : step === 'wait' ? micView('busy', WAIT) : micView('ready', `누르면 ${SEC.shot}초 말하기를 시작해요`, 'tell')}
      <div class="row">${step === 'ready' ? link('다른 장면', 'other') : ''}</div>`;
  }

  // ---------- 맞장구치기 ----------
  // 다섯 마디를 잇달아 듣고 바로바로 받아친다. 맞장구는 늦으면 소용이 없어서, 조금만 조용해도 다음 말로 넘어간다
  async function nod() {
    const on = run(nod);
    Object.assign(g, { open: false, sec: 0 });
    if (!await mic(on) || !await hear(on, `nods/${g.item.id}-cue`)) return;
    const rec = await speak(on, { quick: true });
    if (!rec) return;
    g.said[g.i++] = note(rec, { before: g.item.cue });
    if (g.i === MANY.nod) return finish(on);
    g.item = g.list[g.i];
    nod();
  }
  function viewNod() {
    const { item, step, i } = g;
    if (step === 'look') return `<h1 tabindex="-1">다섯 번 받아쳤어요</h1>
      <p class="sub lead">짧아도 바로 나오면 돼요. 원어민의 맞장구에서 다음에 써 볼 것을 하나씩 골라 보세요.</p>
      <section class="card list laps">${g.list.slice(0, MANY.nod).map((x, n) => `<div><p class="said-cue">${play(`nods/${x.id}-cue`)}<span><span lang="en">${esc(x.cue)}</span><span class="sub">${esc(x.ko)}</span></span></p>
        <div class="two"><div><p class="sub">내 말</p>${mine(g.said[n], n)}</div><div><p class="sub">이렇게 받아칠 수 있어요</p>${x.say.map((t, k) => `<div class="pair"><p lang="en"><strong>${esc(t)}</strong></p>${play(`nods/${x.id}-${k + 1}`)}</div>`).join('')}</div></div></div>`).join('')}</section>
      <div class="row">${button('다섯 번 더 하기', 'more', { main: true })}</div>`;
    if (step === 'ready') return `<p class="sub">맞장구치기</p><h1 tabindex="-1" class="ko">친구가 하는 말에 바로 받아쳐 보세요</h1>
      <p class="sub lead">다섯 마디가 잇달아 나와요. 한두 마디면 충분해요. 못 알아들었으면 되물어도 돼요.</p>
      ${micView('ready', '누르면 친구의 말이 나와요', 'begin')}<div class="row"></div>`;
    return `<p class="sub">맞장구치기</p><h1 tabindex="-1" class="ko">${step === 'wait' ? '다 받아쳤어요' : step === 'on' ? '뭐라고 받아칠까요?' : '친구의 말이에요'}</h1>
      ${g.open ? `<div class="cue"><p lang="en">${esc(item.cue)}</p></div>` : ''}
      ${step === 'stuck' ? stuck() : step === 'on' ? micView('on', '바로 말해 보세요<small>말을 마치면 다음 말이 나와요</small>') : step === 'wait' ? micView('busy', WAIT) : micView('hear', '친구가 말하고 있어요')}
      <div class="row">${step === 'on' ? `${link('다시 듣기', 'again')}${link('넘어가기', 'done')}` : ''}${!g.open && (step === 'on' || step === 'talk') ? link('친구 말 글로 보기', 'open') : ''}</div>`;
  }

  // ---------- 숫자 말하기 ----------
  // 적힌 수를 영어로 읽는다. 받아쓴 글이 어떻게 적혔든 같은 수면 맞은 것이다(Practice.digits)
  const NUM = { big: '큰 수', price: '값', time: '시각', date: '날짜', year: '연도', digits: '번호', part: '분수와 소수' };
  async function count() {
    const on = run(count);
    const rec = await speak(on, { quick: true });
    if (!rec) return;
    if (!rec.spoke) return stop('quiet');
    g.said = [note(rec, { bare: true })]; // 맞았는지 가리는 곳이라 귀띔하지 않는다
    await finish(on, () => { g.ok = P.digits(g.said[0].text) === P.digits(g.item.show); return { ok: g.ok }; }, g.i === MANY.num - 1);
    if (on() && g.step === 'look') Sound.play(`nums/${g.item.id}`);
  }
  function viewNum() {
    const { item: x, step, i } = g, name = NUM[x.kind], end = i === MANY.num - 1;
    if (step === 'look') return `<h1 tabindex="-1" class="short">${g.ok ? '맞게 말했어요' : g.said[0].text ? '조금 다르게 들렸어요' : '다시 해 볼까요?'}</h1>
      <p class="clock fit" style="--n:${x.show.length}">${esc(x.show)}</p>
      <section class="said"><p class="sub">내 말</p>${mine(g.said[0], 0)}</section>
      <section class="card best"><p class="sub">원어민이라면</p><div class="pair"><p lang="en" class="line long">${esc(x.say)}</p>${play(`nums/${x.id}`)}</div>${x.why ? `<p class="sub gap">${esc(x.why)}</p>` : ''}</section>
      <div class="row">${end ? button('다섯 개 더 하기', 'more', { main: true }) : button('다음 숫자', 'next', { main: true })}${link('한 번 더 말하기', 'begin')}</div>`;
    return `<p class="sub">숫자 말하기, ${name}</p><h1 tabindex="-1" class="clock fit" style="--n:${x.show.length}">${esc(x.show)}</h1>
      <p class="ko">${esc(x.ko)}</p>
      ${step === 'ready' && !i ? '<p class="sub">영어로 말해 보세요. 숫자만 말해도 되고, 문장을 통째로 말해도 돼요.</p>' : ''}
      ${step === 'stuck' || step === 'quiet' ? stuck() : step === 'on' ? micView('on', '영어로 말해 보세요') : step === 'wait' ? micView('busy', WAIT) : micView('ready', '누르고 말해 보세요', 'begin')}
      <div class="row">${step === 'ready' ? link('다른 숫자', 'swap') : ''}</div>`;
  }

  // ---------- 화면 여섯 ----------
  const START = { act: turn, pick: ask, word: tell, shot: tell, nod, num: count };
  const turns = () => g.kind === 'act' ? g.item.turns.flatMap(([cue], n) => [{ who: 'ai', text: cue }, { who: 'me', text: (g.said[n] || {}).text }])
    : [{ who: 'ai', text: g.item.ask }, { who: 'me', text: g.said[0].text }, { who: 'ai', text: g.item[g.side][1] }, { who: 'me', text: g.said[1].text }];
  const reset = more => { run(g.again); Object.assign(g, { step: 'ready', i: 0, round: 1, said: [], sec: 0, open: false, shown: false, ...more }); if (g.kind === 'pick') ask(); else App.render(true); };
  const DO = {
    begin: () => START[g.kind](), again: () => g.again(), done: () => g.take && g.take.stop(), model, tell,
    open() { g.open = true; App.render(); },
    hint() { g.hint = true; App.render(); },
    // 다른 것으로 바꾸기: 하기 전에는 옆의 것으로, 하고 나서는 새로 고른 차례의 맨 앞으로
    other() { g.at = (g.at + 1) % g.list.length; reset({ item: g.list[g.at] }); },
    swap() { g.list.push(...g.list.splice(g.i, 1)); g.item = g.list[g.i]; App.render(true); },
    choose(b) { g.at = g.list.findIndex(x => x.id === b.dataset.item); reset({ item: g.list[g.at] }); },
    more() { const { kind } = g; timer.log(kind); open(kind); if (kind === 'pick') ask(); else App.render(true); },
    next() { g.i++; Object.assign(g, { item: g.list[g.i], step: 'ready', said: [] }); if (g.kind === 'num') count(); else App.render(true); }, // 숫자는 쉬지 않고 이어 간다
    side(b) { g.side = b.dataset.side; why(); },
    flip() { g.side = g.side === 'a' ? 'b' : 'a'; g.round = 2; why(); },
    twice() { Object.assign(g, { i: 0, round: 2, said: [] }); turn(); },
    fix() { Talk.fix(turns().filter(t => t.text)); },
    ai() { Talk.act(g.item); },
    watch() { Listen.start(g.item.video); }
  };
  const VIEWS = { act: viewAct, pick: viewPick, word: viewWord, shot: viewShot, nod: viewNod, num: viewNum };
  function add(name, kind, step) {
    App.add(name, {
      stage: () => calm(g && { talk: 'listen', model: 'listen', on: 'speak' }[g.step] || 'rest'),
      step: () => g && step && step(),
      enter() {
        if (!Store.online) return App.show('home', 'replaceState');
        Store.post('api/warm', {}).catch(() => {});
        open(kind, kind === 'act' ? given : null);
        given = null;
        if (kind === 'pick') ask(); else App.render(true);
      },
      leave() { if (g) { run(null); timer.log(kind); } g = null; Mic.close(); },
      key(e) {
        if (!g || /^(BUTTON|SUMMARY)$/.test(e.target.tagName)) return false;
        if (g.step === 'look') { if (kind !== 'num' || e.key !== ' ') return false; (g.i < MANY.num - 1 ? DO.next : DO.more)(); return true; }
        const busy = ['talk', 'model', 'on', 'wait'].includes(g.step);
        if (e.key === ' ' && g.step === 'on') g.take.stop();
        else if (e.key === ' ' && g.step === 'ready' && kind !== 'pick') START[kind]();
        else if (kind === 'pick' && g.step === 'ready' && /^[12]$/.test(e.key)) DO.side({ dataset: { side: 'ab'[e.key - 1] } });
        else return e.key === ' ' || (busy && e.key === 'Escape'); // 한창 말하다가 잘못 눌러 닫히지 않게 한다
        return true;
      },
      view: () => g && g.kind === kind ? VIEWS[kind]() : '',
      on: DO
    });
  }
  const going = () => g.step !== 'ready' && g.step !== 'look';
  add('act', 'act', () => { const n = g.item.turns.length; return going() && [g.i / n, `${Math.min(n, g.i + 1)} / ${n}`]; });
  add('choose', 'pick', () => going() && [g.said.length / 2, `${Math.min(2, g.said.length + 1)} / 2`]);
  const nth = kind => () => [g.i / MANY[kind], `${Math.min(MANY[kind], g.i + 1)} / ${MANY[kind]}`];
  add('around', 'word', nth('word'));
  add('shot', 'shot');
  add('nod', 'nod', () => going() && nth('nod')());
  add('num', 'num', nth('num'));

  return { next: kind => line(kind)[0], some: kind => line(kind).slice(0, MANY[kind]), still, role };
})();

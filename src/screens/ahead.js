'use strict';
// 멈추고 먼저 말하기: 영상을 멈추고 다음 말을 먼저 해 본 뒤, 실제 대사를 듣고 따라 말한다. 영상 보기 화면(listen.js) 안에서 돈다.
//   hear 보다가 멈추기 → first 먼저 말하기 → real 실제 대사 듣기 → again 그 대목 한 번 더 듣기 → copy 따라 말하기 → look 견주기 → 다음 장면
// 영상이 나오는 동안에는 마이크를 끈다. 그래야 영상 소리를 녹음하지 않고, 무선 이어폰도 통화 음질로 떨어지지 않는다.
const Ahead = (() => {
  const { esc, play, button, link } = App;
  const TIMES = 5;                          // 한 번에 다섯 장면. 5분쯤 걸린다
  const BACK = 1;                           // 멈추는 손이 조금 늦으므로 1초 앞에서부터 다시 튼다
  const LONG = 12;                          // 따라 말할 대목은 길어도 12초쯤에서 끊는다
  const ENDED = 0, PLAYING = 1, PAUSED = 2; // 유튜브 재생기의 상태 번호

  // player() 지금 재생기, paint() 화면 다시 그리기, video() 보고 있는 영상 주소, quit() 그냥 보기로 돌아가기,
  // title() 영상 제목(받아쓰기에 귀띔한다), text() 영어 자막이 켜져 있는가, captions(켜기, 자리) 자막을 바꾸고 그 자리부터 다시 틀기
  function start({ player, paint, video, quit, text: reading, captions, title = () => '' }) {
    let n = 1, step = 'hear', since = Date.now(), run = 0; // run: 단계가 바뀔 때마다 올라간다. 앞 단계에서 늦게 도착한 일을 버릴 때 쓴다
    let from = 0, to = 0, until = null, armed = false;     // 따라 말할 대목과, 저절로 멈출 자리
    let first = null, copy = null, take = null, open = false, trouble = null, over = false; // over: 영상이 끝까지 나왔다
    let sec = 0, stay = 0;                                 // 말하기로 칠 시간, 이 단계에 머문 시간(초)
    const texts = [];
    const clock = setInterval(watch, 100);
    const now = () => { const p = player(); return p && p.getPlayerState ? p.getPlayerState() : null; };
    let played = now() === PLAYING; // 이 단계에서 영상이 나온 적이 있는가

    function go(name) {
      if (document.fullscreenElement) document.exitFullscreen(); // 전체 화면으로 보다가 멈췄으면 말할 칸이 보이게 줄인다
      step = name;
      played = false;
      since = Date.now();
      stay = 0;
      open = false;
      trouble = null;
      run++;
      paint();
    }
    // a 부터 튼다. b 를 주면 거기서 저절로 멈춘다
    function roll(a, b = null, rate = 1) {
      until = b;
      armed = false;
      player().setPlaybackRate(rate);
      player().seekTo(a, true);
      player().playVideo();
    }
    function watch() {
      if (now() !== PLAYING) return;
      played = true;
      if (until === null) return;
      const at = player().getCurrentTime();
      if (at < until - 0.3) armed = true; // 자리를 옮기는 동안에는 옛 자리가 잠깐 보인다
      if (armed && at >= until) { until = null; player().pauseVideo(); }
    }

    // 단추, 스페이스, 영상 안의 단추 가운데 무엇으로 멈추고 틀어도 차례가 똑같이 넘어간다
    function moved(what) {
      if (what === PLAYING) {
        Sound.stop();
        if (step === 'first' || step === 'copy') { until = null; Mic.close(); go('hear'); } // 손으로 다시 틀면 보기로 돌아간다
        played = true;
      }
      if (what === ENDED) stopped();
      if (what === PAUSED && played) { // 다른 곳으로 옮길 때도 잠깐 멈추므로, 정말 멈췄는지 조금 뒤에 본다
        const mine = run;
        setTimeout(() => { if (run === mine && now() === PAUSED) stopped(); }, 250);
      }
    }
    function stopped() {
      const at = player().getCurrentTime();
      if (step === 'hear') {
        if (now() === ENDED) return finish();
        from = Math.max(0, at - BACK);
        first = copy = null;
        speak('first');
      } else if (step === 'real') {
        to = Math.max(from + 1, at);
        again();
      } else if (step === 'again') speak('copy');
    }

    async function speak(kind) {
      go(kind);
      const mine = run;
      try { await Mic.open(); } catch (e) { if (run === mine) { trouble = e.message; paint(); } return; }
      if (run !== mine) return;
      take = Mic.record({ ...(kind === 'first' ? { wait: 15, hush: 2.5 } : { wait: 8, hush: 1.8 }), most: 25, onLevel: Speak.ring });
      open = true;
      paint();
      const rec = await take.done;
      if (!rec || run !== mine) return;
      Mic.close();
      if (kind === 'first') { first = heard(rec); real(); } else { copy = heard(rec); go('look'); }
    }
    // 받아쓰기를 기다리지 않고 다음 단계로 간다. 글은 도착하는 대로 화면에 채운다
    function heard(rec) {
      const said = { text: '', url: null, state: rec.spoke ? 'wait' : 'quiet' };
      if (rec.spoke) {
        said.url = Mic.url(rec);
        Mic.hear(rec, { before: title() }).then(h => { said.text = h.text; said.state = h.text ? 'ok' : 'quiet'; }, () => { said.state = 'fail'; }).then(paint);
      }
      return said;
    }
    function real() { go('real'); roll(from, from + BACK + LONG); }
    function again() { Mic.close(); go('again'); roll(from, to); }
    function part(rate) { Sound.stop(); roll(from, to, rate); }
    function keep() {
      if (step !== 'look') return;
      const said = x => x && x.state === 'ok' ? x.text : null; // 아직 받아쓰는 중이면 비워 둔다
      Store.add('ahead', { video: video(), pos: Math.round(from), first: said(first), copy: said(copy) });
      if (said(first)) texts.push(first.text);
    }
    function next() {
      keep();
      if (n === TIMES) return finish();
      n++;
      go('hear');
      if (reading()) { until = null; captions(false, to); } else roll(to); // 다음 장면은 다시 자막 없이
    }
    function finish() {
      over = now() === ENDED;
      go('end');
      if (now() === PLAYING) player().pauseVideo();
      log();
    }
    function log() {
      if (sec >= 5) Store.add('speak', { sec, what: 'video' });
      sec = 0;
    }
    function leave() {
      keep();
      log();
      clearInterval(clock);
      run = -1;
      Sound.stop();
      Mic.close();
      if (player() && player().setPlaybackRate) player().setPlaybackRate(1);
    }

    const on = {
      stop() { if (now() === PLAYING) player().pauseVideo(); else player().playVideo(); }, // 아직 안 나오고 있으면 튼다
      back() { player().seekTo(Math.max(0, player().getCurrentTime() - 5), true); player().playVideo(); },
      done() { if (open) take.stop(); },
      pass() { Mic.close(); first = null; real(); },
      retry: () => speak(step),
      again,
      part: () => part(1),
      slow: () => part(0.75),
      read() { Sound.stop(); until = to; armed = false; captions(true, from); },
      next,
      voice(b) { player().pauseVideo(); Sound.toggle(b); }, // 영상 소리와 겹치지 않게
      more() { n = 1; go('hear'); player().playVideo(); },
      fix: () => Talk.fix(texts.map(text => ({ who: 'me', text }))),
      quit() { leave(); quit(); }
    };
    function key(e) {
      const what = e.key === 'ArrowLeft' ? { hear: 'back' }[step] : { hear: 'stop', first: 'done', real: 'stop', copy: 'done', look: 'next' }[step];
      if (!what) return e.key === ' '; // 누를 것이 없는 단계에서도 화면이 밀려 내려가지 않게 한다
      // 말을 마치려고 누른 스페이스가 저절로 넘어간 다음 단계에 먹히지 않게 한다
      if (e.key === 'ArrowLeft' || Date.now() - since > 700) on[what]();
      return true;
    }

    const act = (label, what, more) => button(label, 'turn', { what, ...more });
    const text = (label, what) => link(label, 'turn', { what });
    const big = (label, off) => `<button class="btn main help" data-do="turn" data-what="stop" ${off ? 'disabled' : ''}><b>${label}</b><span>스페이스</span></button>`;
    const saidCard = (title, said, id, more = '') => `<section class="${more ? 'card best' : 'said'}"><p class="sub">${title}</p>
      <div class="pair">${said && said.state === 'ok' ? `<p lang="en" class="line">${esc(said.text)}</p>`
        : `<p class="sub">${!said ? '이번에는 건너뛰었어요.' : { wait: '받아쓰는 중이에요', quiet: '말소리가 안 들렸어요.', fail: '받아쓰지 못했어요.' }[said.state]}</p>`}${said && said.url ? play(id, { src: said.url, label: '내 목소리 듣기', to: 'turn' }) : ''}</div>${more}</section>`;
    const views = {
      hear: () => `${big('여기서 멈추고 먼저 말하기', now() === null)}
        <p class="sub">누가 묻거나 이야기가 이어질 곳에서 멈추고, 다음 말을 영어로 먼저 해 보세요. 똑같이 맞히지 않아도 돼요.</p>
        <div class="row">${text('5초 뒤로', 'back')}${text('그냥 보기', 'quit')}</div>`,
      first: () => `${mic('다음에 나올 말을 영어로 먼저 해 보세요<small>다 말했으면 <kbd>스페이스</kbd></small>')}
        <div class="row">${text('모르겠어요', 'pass')}${text('그냥 보기', 'quit')}</div>`,
      real: () => `${big('한마디가 끝났어요')}
        <p class="sub">실제로는 뭐라고 하는지 들어 보세요. 한마디가 끝나면 눌러 주세요. 그 대목을 따라 말해요.</p>
        <div class="row">${text('그냥 보기', 'quit')}</div>`,
      again: () => `${Speak.micView('hear', '같은 대목을 한 번 더 들어요<small>끝나면 바로 따라 말해 보세요</small>')}
        <div class="row">${text('그냥 보기', 'quit')}</div>`,
      copy: () => `${mic('들은 대로 따라 말해 보세요<small>다 말했으면 <kbd>스페이스</kbd></small>')}
        <div class="row">${text('한 번 더 듣기', 'again')}${text('그냥 보기', 'quit')}</div>`,
      look: () => `${saidCard('먼저 한 말', first, 'ahead-first')}
        ${saidCard('따라 한 말', copy, 'ahead-copy', `<div class="row">${act('원래 대사 듣기', 'part')}${act('느리게', 'slow')}${reading() ? '' : act('영어 자막으로 보기', 'read')}</div>`)}
        <p class="sub note">원래 대사와 내 목소리를 번갈아 들어 보세요. 하려던 말과 다르게 적힌 낱말은 발음이 흐렸을 수 있어요.</p>
        <div class="row">${act(n === TIMES ? '마치기' : '다음 장면', 'next', { main: true })}${text('한 번 더 따라 말하기', 'again')}${text('그냥 보기', 'quit')}</div>`,
      end: () => `<h2>먼저 말하기를 마쳤어요</h2>
        <p class="sub">유튜브 영상의 대사는 글로 받아 올 수 없어서 맞고 틀린 것은 매기지 않았어요. 내 말과 달랐던 표현 하나만 기억해 두세요.</p>
        <div class="row">${act(over ? '마치기' : '영상 이어서 보기', 'quit', { main: true })}${over ? '' : text('다섯 장면 더 하기', 'more')}${texts.length ? text('먼저 한 말에서 고칠 곳 찾기', 'fix') : ''}</div>`
    };
    const mic = words => trouble
      ? `<section class="card"><p role="alert">${Speak.MIC[trouble] || Speak.MIC.none}</p><div class="row">${act('다시 하기', 'retry', { main: true })}</div></section>`
      : open ? Speak.micView('on', words) : Speak.micView('busy', '마이크를 켜는 중이에요');

    return {
      moved, key, leave, on,
      tick() { if (/first|copy|look/.test(step) && stay++ < 45) sec++; }, // 영상이 멈춰 있을 때 1초마다 불린다. 영상이 나오는 시간은 듣기로 센다
      view: () => views[step](),
      part: () => step !== 'end' && [(n - 1) / TIMES, `${n} / ${TIMES}`],       // 위쪽 막대에 보일 것
      tone: () => ({ first: 'speak', copy: 'speak', look: 'rest', end: 'rest' })[step] || 'listen', // 누구 차례인가
      get step() { return step; }
    };
  }
  return { start };
})();

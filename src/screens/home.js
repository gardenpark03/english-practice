'use strict';
// 첫 화면: 오늘 할 듣기와 말하기. 마지막에 읽는 파일이라 여기서 앱을 시작한다
(() => {
  const { esc, button, link, icon, tile } = App;
  const P = Practice;
  const FILE = location.protocol === 'file:';

  const first = () => `<h1 tabindex="-1">먼저 듣기 수준을 정해요</h1>
    <p class="sub lead">정한 단계에 맞춰 쉬운 영상부터 골라 드려요.</p>
    <div class="first">${tile('listen', '레벨 테스트', '영어를 듣고 뜻을 골라요. 3분쯤 걸려요. 모르면 찍지 말고 ‘잘 모르겠어요’를 눌러 주세요.', '소리를 켜고 시작하기', 'go', { pic: 'ears', to: 'test' })}
      <section class="card"><h2>직접 고르기</h2><p class="sub">단계마다 예시를 들어 보고 골라요.</p><div class="row">${button('예시 들어 보기', 'go', { to: 'pick' })}</div></section></div>${Store.online || FILE ? '' : Pocket.note()}`;
  const today = () => new Date(Date.now() - 4 * 36e5).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'long' }); // 기록처럼 새벽 4시에 날이 바뀐다

  function listening(sec) {
    const v = Listen.pickNext(), w = Listen.seen()[v.id], n = Listen.news(), now = Listen.topicOf(v), topics = [...new Set([...Store.topics(), Listen.other(), now])];
    return `<section class="part"><div class="head"><h2>듣기</h2>${topics.length > 1 ? Listen.chips(topics, now) : ''}${App.gauge('listen', sec, P.GOAL)}</div>
      <button class="poster" data-do="watch" data-id="${v.id}" style="--art:url(${Listen.thumb(v)})"><span class="thumb">${Listen.poster(v)}<span class="go"><span class="btn main">${icon('play')}${w && !w.done && w.pos > 20 ? '이어서 보기' : '영상 보기'}</span>${Listen.seenLine(v, w)}</span></span>
        <span class="name"><b lang="en">${esc(v.title)}</b><span class="sub">${esc(v.channel)}, ${Listen.left(v, w)}</span></span></button>
      ${n ? link(`최근 ${n.topic === 'ai' ? 'AI' : '개발'} 소식 보기${n.channel.level === Listen.level() ? '' : ` (${n.channel.level}단계)`}`, 'news') : ''}</section>`;
  }
  function speaking(sec) {
    return Store.online ? `<section class="part"><div class="head"><h2>말하기</h2>${App.gauge('speak', sec, P.GOAL)}</div>${Speak.tile()}${Speak.extra()}</section>`
      : `<section class="part"><div class="head"><h2>표현 듣기</h2></div>${Pocket.tile()}${Offline.row()}</section><section class="part"><div class="head"><h2>더 듣기</h2></div><div class="ways">${MORE.map(([id, pic, name, what]) => App.way(pic, name, what(), 'part', { id })).join('')}</div></section>`;
  }
  // 듣기의 다른 갈래로 바로 가는 길. 노트북에서는 날짜 옆에 한 줄로, 휴대폰에서는 아래에 하나씩 놓는다
  const MORE = [
    ['pod', 'pod', '팟캐스트', () => Pods.line()],
    ['duo', 'talk', '대화', () => { const d = Duo.next(); return `${d.name}. ${d.ko}`; }],
    ['quiz', 'quiz', '퀴즈', () => { const q = Quiz.today(); return `${q.name}. ${q.about}`; }]
  ];

  App.add('home', {
    alone: () => !Store.level(),
    view() {
      if (!Store.level()) return first() + (FILE ? fileNote : '');
      const { listen, speak } = P.spent(Store.events, P.dayOf(Date.now()));
      if (Offline.off()) return `<h1 tabindex="-1">${today()}</h1>${Offline.note()}<section class="part gap"><div class="head"><h2>표현 듣기</h2></div>${Pocket.tile()}${Offline.row()}</section>`; // 끊겨 있으면 할 수 있는 것만 보여 준다
      return `<div class="head"><h1 tabindex="-1">${today()}</h1>${Store.online ? `<div class="row more">${MORE.map(([id, pic, name]) => `<button class="link" data-do="part" data-id="${id}">${icon(pic)}${name}</button>`).join('')}</div>` : ''}</div>${FILE ? fileNote : `<div class="today">${listening(listen)}${speaking(speak)}</div>`}`;
    },
    on: { watch(b) { Listen.start(b.dataset.id); }, ahead: Listen.ahead, focus: Listen.aim, hear: Pocket.hear, save: Offline.save, part(b) { Listen.go(b.dataset.id); }, news() { Listen.recent(Listen.news().channel); } }
  });
  const fileNote = '<section class="card gap"><h2>‘영어 연습’으로 열어 주세요</h2><p>지금은 파일만 열려 있어서 영상과 말하기를 쓸 수 없어요. 바탕 화면의 영어 폴더에서 ‘영어 연습’을 두 번 누르면 모두 쓸 수 있어요.</p></section>';

  Store.load().then(App.start).then(Offline.start);
})();

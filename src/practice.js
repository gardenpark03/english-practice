// 말하기 연습의 순서와 판정, 하루 기록 계산. 화면과 상관없는 계산만 둔다. 시험은 test/practice.test.js
(function (root, api) {
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Practice = api;
})(typeof self !== 'undefined' ? self : this, (function () {
  const GAPS = [1, 3, 7];   // 통과할 때마다 며칠 뒤에 다시 묻는지. 마지막까지 통과하면 졸업
  const NEW_PER_DAY = 4;
  const BUSY = 10;          // 복습이 이만큼 밀린 날에는 새 표현을 쉰다
  const QUICK = 3;          // 이 시간(초) 안에 말을 시작하면 바로 나온 것으로 본다
  const GOAL = 20 * 60;     // 듣기와 말하기를 하루에 각각 20분

  // 날짜 번호. 자정 넘어 하는 날도 있어서 새벽 4시에 날을 바꾼다
  function dayOf(time) {
    const d = new Date(time - 4 * 36e5);
    return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  }

  // ---------- 들은 말과 견주기 ----------
  const NUMBERS = { 0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten',
    11: 'eleven', 12: 'twelve', 15: 'fifteen', 20: 'twenty', 30: 'thirty', 40: 'forty', 50: 'fifty', 100: 'hundred' };
  const plain = text => text.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();

  // 줄임말과 숫자를 한 가지 모양으로 맞춘 낱말들. 받아쓰기가 I'm 을 I am 으로 적어도 같은 말로 본다
  const words = text => plain(text)
    .replace(/\bcan't\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/\bcannot\b/g, 'can not')
    .replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will')
    .replace(/\b(it|that|there|he|she|what|how|who|where|everybody|traffic)'s\b/g, '$1 is').replace(/'d\b/g, ' would')
    .replace(/\b(push|pull|sit|chin|trade)(ups?|offs?)\b/g, '$1 $2').replace(/\bgonna\b/g, 'going to').replace(/\bwanna\b/g, 'want to').replace(/\bgotta\b/g, 'got to').replace(/\bokay\b/g, 'ok').replace(/\byep\b|\byup\b/g, 'yeah')
    .replace(/\b\d+\b/g, n => NUMBERS[n] || n).split(' ').filter(w => w && !/^(uh|um|hmm|mm|ah|oh)$/.test(w));

  const has = (text, piece) => ` ${words(text).join(' ')} `.includes(` ${words(piece).join(' ')} `);
  // 핵심 표현을 썼는가. 직접 만든 카드에는 find 규칙이 없어서 표현을 그대로 찾는다
  const uses = (card, text) => card.find ? card.find.test(plain(text)) : card.look.some(p => has(text, p));

  // 원어민 문장의 낱말마다 내 말에서도 들렸는지 표시한다. [[낱말, 들렸는지], ...]
  function compare(line, said) {
    const shown = line.split(/\s+/);
    const units = shown.flatMap((w, i) => words(w).map(u => [u, i]));
    const a = units.map(u => u[0]);
    const b = words(said);
    const best = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) {
      best[i][j] = a[i] === b[j] ? best[i + 1][j + 1] + 1 : Math.max(best[i + 1][j], best[i][j + 1]);
    }
    const missed = new Set();
    for (let i = 0, j = 0; i < a.length;) {
      if (j < b.length && a[i] === b[j]) { i++; j++; }
      else if (j < b.length && best[i][j + 1] >= best[i + 1][j]) j++;
      else missed.add(units[i++][1]);
    }
    return shown.map((w, i) => [w, !missed.has(i)]);
  }

  // 다 한 말처럼 보이는가. 받아쓰기는 하다 만 말에도 마침표를 찍어서 마지막 낱말까지 본다. 아리송하면 아니라고 하고 더 기다린다
  const OPEN = new Set(`a an the and but or so because cause if when while that which who what where how to of in on at for with from by about like than as my your his her its our their this these those i we they you he she it
    i'm we're they're it's he's she's that's there's is are was were am be been being have has had do does did don't can could will would should might must want need very really just also um uh well maybe actually then`.split(/\s+/));
  const whole = text => /[.?!]["”’)]*$/.test(text.trim()) && !/(\.\.\.|…)["”’)]*$/.test(text.trim()) && !OPEN.has(plain(text).split(' ').at(-1));

  // 잘못 들려서 고쳐 쓴 말에서 새로 나온 낱말. 잇달아 바뀐 낱말은 한 덩어리로 둔다. 문장을 거의 새로 썼으면 이름만 남긴다. 다음부터 받아쓰기에 귀띔한다
  //   { t: 'meant', was: 'I like clothes coat.', is: 'I like Claude Code.' } → ['Claude Code']
  function names(events) {
    const out = [];
    for (const e of events) if (e.t === 'meant') {
      let part = [];
      const all = compare(e.is, e.was), anew = all.filter(([, ok]) => !ok).length > all.length * 0.6;
      const name = w => /[A-Z]/.test(w) && !/^I\b/.test(w);
      const flush = () => { // 이름이 섞였으면 이름만 남긴다. use Claude Code → Claude Code
        const a = part.findIndex(name), w = (a < 0 ? part : part.slice(a, part.findLastIndex(name) + 1)).join(' ').replace(/^[^\w]+|[^\w]+$/g, '');
        if (w.length > 2 && w.length < 40 && (a >= 0 || !anew)) out.push(w);
        part = [];
      };
      all.forEach(([w, ok], i) => { if (ok || OPEN.has(plain(w))) flush(); else part.push(i || /.[A-Z]/.test(w) || name((all[1] || [''])[0]) ? w : w.toLowerCase()); if (/[.,!?]$/.test(w)) flush(); }); // 첫 낱말은 이름이 아니어도 대문자다
      flush();
    }
    return [...new Set(out.reverse())].slice(0, 12);
  }

  // 돌려 말하기에서 쓰면 안 되는 말을 찾는다. 활용한 꼴(shake → shaking, plug → plugged, pay → paid)도 같은 말로 본다
  const ODD = {
    draw: 'drew|drawn', find: 'found', forget: 'forgot|forgotten', give: 'gave|given', hide: 'hid|hidden', life: 'lives', light: 'lit', pay: 'paid', seek: 'sought', shake: 'shook|shaken',
    sing: 'sang|sung', sleep: 'slept|asleep|sleepy', stick: 'stuck', sting: 'stung', throw: 'threw|thrown', tie: 'tying', tooth: 'teeth'
  };
  const forms = w => [w, w.endsWith('y') ? `${w.slice(0, -1)}(?:ys|ies|ied|ying|ier|iest)` : `${w.replace(/e$/, '')}(?:e|${w.replace(/e$/, '').at(-1)})?(?:s|es|d|ed|r|er|rs|ers|ing)`, ODD[w]].filter(Boolean).join('|');
  const slips = (ban, text) => [...text.matchAll(new RegExp(`\\b(?:${ban.map(forms).join('|')})\\b`, 'gi'))];

  // ---------- 숫자 ----------
  // 같은 수를 여러 가지로 적은 것을 한 모양으로 맞춘다. 받아쓰기는 twelve ninety-nine 을 $12.99, 12.99, 1299 어느 쪽으로도 적는다
  //   digits("It's $12.99.") = digits('twelve ninety-nine') = '1299',  digits('a quarter to nine') = digits('8:45') = '845'
  const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
  const TENS = 'zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  const ORDER = { first: 1, second: 2, third: 3, fifth: 5, eighth: 8, ninth: 9, twelfth: 12 }; // 나머지는 끝의 th 를 떼면 된다
  const MONTHS = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' '), MONTH = /^(jan(uary)?|feb(ruary)?|mar(ch)?|apr(il)?|may|june?|july?|aug(ust)?|sept?(ember)?|oct(ober)?|nov(ember)?|dec(ember)?)$/;
  const SCALE = { hundred: 100, thousand: 1e3, million: 1e6, billion: 1e9, trillion: 1e12 };
  // 낱말 하나가 뜻하는 수. 수가 아니면 null
  function value(w) {
    if (/^\d+(st|nd|rd|th)?s?$/.test(w)) return parseInt(w, 10);
    const base = ORDER[w.replace(/s$/, '')] || w.replace(/tieths?$/, 'ty').replace(/(\w{2,})ths?$/, '$1');
    if (typeof base === 'number') return base;
    return base === 'oh' ? 0 : ONES.includes(base) ? ONES.indexOf(base) : TENS.indexOf(base) > 0 ? TENS.indexOf(base) * 10 : null;
  }
  function digits(text) {
    let t = ` ${text.toLowerCase()} `.replace(/(\d),(?=\d{3})/g, '$1').replace(/(\d)\s*(k|m|bn?)\b/g, (_, n, u) => `${n} ${{ k: 'thousand', m: 'million', b: 'billion' }[u[0]]}`);
    if (/[$£€]|\b(dollars?|bucks?)\b/.test(t)) t = t.replace(/\b0\.(\d\d)\b/g, '$1').replace(/(\d)\.(\d\d)\b/g, '$1 $2');
    t = t.replace(/(\d)\.(\d)/g, '$1 point $2').replace(/\band a half\b/g, 'point five').replace(/[^a-z0-9 ]+/g, ' ').replace(/ +/g, ' ');
    // 시각: half past seven 은 7 30, a quarter to nine 은 8 45
    t = t.replace(/\b(?:a )?(quarter|half|(?:twenty|thirty|forty|fifty) (?:one|two|three|four|five|six|seven|eight|nine)|\w+)(?: minutes?)? (past|after|to|till|before) (\w+)\b/g, (all, m, how, h) => {
      const min = m === 'quarter' ? 15 : m === 'half' ? 30 : m.split(' ').reduce((n, w) => value(w) === null ? NaN : n + value(w), 0), hour = value(h);
      if (!(min > 0 && min < 60 && hour > 0 && hour < 13)) return all;
      return /past|after/.test(how) ? `${hour} ${String(min).padStart(2, '0')}` : `${hour === 1 ? 12 : hour - 1} ${60 - min}`;
    });
    t = t.replace(/\bhalf a (?=thousand|million|billion)/g, '0 point 5 ').replace(/\b(a |one )?half\b/g, 'one 2').replace(/\bquarters?\b/g, '4').replace(/\ba (?=hundred|thousand|million|billion|third|4\b)/g, 'one ').replace(/\b(a )?dozen\b/g, '12');
    // sum 은 천이나 백만까지 더한 값, part 는 지금 읽는 덩어리(0~999), dot 은 소수점 아래, was 는 바로 앞에 말로 읽은 수
    const months = [], out = [];
    let sum = 0, part = null, dot = null, was = null;
    const flush = () => { if (part !== null || sum) out.push(sum + (part || 0) + (dot ? `.${dot}` : '')); sum = 0; part = dot = was = null; };
    for (const w of t.trim().split(' ')) {
      const n = value(w), said = !/^\d/.test(w);
      if (w === 'and') continue;
      if (MONTH.test(w)) { flush(); months.push(MONTHS.indexOf(w.slice(0, 3)) + 1); }
      else if (w === 'point') { part = part || 0; dot = ''; }
      else if (SCALE[w]) {
        const x = Math.round(Number(`${part === null ? 1 : part}.${dot || 0}`) * SCALE[w]);
        if (w === 'hundred') part = x; else { sum += x; part = null; }
        dot = null;
        was = SCALE[w];
      } else if (n === null) flush();
      else if (dot !== null && n < 10) dot += n;
      else {
        const joins = part === null ? sum > 0 && was >= 1e3 : was === 100 ? n < 100 : said && was >= 20 && was < 100 && was % 10 === 0 && n > 0 && n < 10;
        if (!joins) flush();
        if (/^0\d/.test(w)) { out.push(w); continue; }
        part = (part || 0) + n;
        was = said ? n : null;
      }
    }
    flush();
    return `${months.map(m => `${m}월`).join('')}${out.join('')}`;
  }

  // 'good' 바로 나옴, 'slow' 나왔지만 늦음, 'miss' 그 표현이 안 나옴
  const judge = (card, heard) => !uses(card, heard.text) ? 'miss' : heard.start <= QUICK ? 'good' : 'slow';

  // ---------- 기록 읽기 ----------
  // 기록(events)을 처음부터 읽어 표현마다 어디까지 왔는지 계산한다
  //   { t: 'say', card, scene, new: true, arm, how }   새로 배움
  //   { t: 'say', card, scene, how }                    며칠 뒤 다시 물음
  //   { t: 'say', card, scene, how, extra: true }       골라서 더 연습함. 다시 물을 날은 그대로 둔다
  function progress(events) {
    const all = {}, gone = {};
    for (const e of events) {
      if (e.t === 'drop') { // 뺀 표현. back 은 뺀 것을 되돌린 것이라 쌓은 기록도 돌아온다
        if (!e.back) { gone[e.card] = all[e.card]; delete all[e.card]; } else if (gone[e.card]) all[e.card] = gone[e.card];
        continue;
      }
      if (e.t !== 'say') continue;
      const day = dayOf(e.at);
      const s = all[e.card];
      if (e.extra) { if (s) Object.assign(s, { scene: e.scene, last: day }); continue; }
      if (e.new || !s) {
        if (!s) all[e.card] = { stage: 0, first: day, due: day + GAPS[0], scene: e.scene, arm: e.arm, how: e.how, last: day, done: false };
        continue;
      }
      if (s.done) continue;
      if (s.again === undefined) s.again = e.how; // 첫 복습의 결과. 두 가지 시작 방법을 견줄 때 쓴다
      if (e.how === 'good') s.stage++;
      if (e.how === 'miss') s.stage = 0;
      s.done = s.stage >= GAPS.length;
      s.due = day + (e.how === 'slow' ? GAPS[Math.max(0, s.stage - 1)] : GAPS[Math.min(s.stage, GAPS.length - 1)]);
      Object.assign(s, { scene: e.scene, how: e.how, last: day });
    }
    return all;
  }

  // ---------- 고른 분야 ----------
  // 목록마다 하나씩 번갈아 꺼낸다. [[1, 2], ['a']] → [1, 'a', 2]
  const weave = lists => Array.from({ length: Math.max(0, ...lists.map(l => l.length)) }, (_, i) => lists.filter(l => i < l.length).map(l => l[i])).flat();
  // n 번째부터 시작하도록 돌린다. 날짜를 넣으면 날마다 다른 것이 맨 앞에 온다. [1, 2, 3], 4 → [2, 3, 1]
  const turn = (list, n) => { const at = list.length ? n % list.length : 0; return [...list.slice(at), ...list.slice(0, at)]; };
  // 표현, 이야깃거리, 놀이를 꺼낼 차례. 내가 만든 것이 맨 앞이고, 그다음은 어디서나 쓰는 것, 고른 분야, 그 밖의 분야를 하나씩 돌아간다.
  // 어디서나 쓰는 표현은 쓰임새(kind)를 돌아가며 꺼내서 맞장구, 구동사, 한국식 영어 바로잡기가 골고루 섞인다
  function order(items, topics) {
    const of = t => items.filter(x => !x.mine && x.topic === t), rest = [...new Set(items.map(x => x.topic))].filter(t => t && !topics.includes(t));
    const every = of(undefined), general = weave([...new Set(every.map(x => x.kind))].map(k => every.filter(x => x.kind === k)));
    return [...items.filter(x => x.mine), ...weave([general, weave(topics.map(of)), weave(rest.map(of))])];
  }

  // 오늘 할 표현. 다시 물을 것부터 하고, 새 표현은 하루에 네 개까지만
  function today(cards, state, now, topics = []) {
    const day = dayOf(now);
    const known = cards.filter(c => state[c.id]);
    const review = known.filter(c => !state[c.id].done && state[c.id].due <= day)
      .sort((a, b) => state[a.id].due - state[b.id].due || state[a.id].stage - state[b.id].stage);
    const started = known.filter(c => state[c.id].first === day).length;
    const room = review.length >= BUSY ? 0 : Math.max(0, NEW_PER_DAY - started);
    return { review, fresh: order(cards, topics).filter(c => !state[c.id]).slice(0, room), started };
  }
  const nextScene = (card, s) => s ? (s.scene + 1) % card.scenes.length : 0;

  // 새 표현을 '먼저 말하기'와 '먼저 듣기'로 번갈아 시작해서, 어느 쪽이 다음 날 더 잘 나오는지 본인 기록으로 견준다
  const armFor = nth => nth % 2 ? 'hear' : 'say';
  function arms(state) {
    const out = { say: { asked: 0, good: 0 }, hear: { asked: 0, good: 0 } };
    for (const s of Object.values(state)) if (out[s.arm] && s.again) {
      out[s.arm].asked++;
      if (s.again !== 'miss') out[s.arm].good++;
    }
    return out;
  }

  // 그날 듣고 말한 시간(초)
  function spent(events, day) {
    const out = { listen: 0, speak: 0 };
    for (const e of events) if (dayOf(e.at) === day) {
      if (e.t === 'watch' || e.t === 'ears') out.listen += e.sec;
      if (e.t === 'speak') out.speak += e.sec;
    }
    return out;
  }

  // 이번 달 Claude 에 쓴 돈(달러). 서버가 보내고 받은 글의 양으로 계산해 남긴 값을 더한다
  function usd(events, now) {
    const month = t => { const d = new Date(t); return d.getFullYear() * 12 + d.getMonth(); };
    return events.reduce((sum, e) => e.usd && month(e.at) === month(now) ? sum + e.usd : sum, 0);
  }

  // 영상마다 어디까지 봤는지
  function watched(events) {
    const out = {};
    for (const e of events) {
      if (e.t === 'watch') out[e.video] = { ...out[e.video], pos: e.pos, last: e.at, sec: ((out[e.video] || {}).sec || 0) + e.sec, done: e.end || (out[e.video] || {}).done || false };
      if (e.t === 'feel' && e.video) out[e.video] = { pos: 0, sec: 0, ...out[e.video], last: e.at, done: true, feel: e.feel };
    }
    return out;
  }

  return { GAPS, NEW_PER_DAY, QUICK, GOAL, dayOf, plain, words, digits, uses, compare, whole, names, judge, slips, progress, weave, turn, order, today, nextScene, armFor, arms, spent, usd, watched };
})());

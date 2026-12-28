// 듣기 단계 계산. 화면과 상관없는 계산만 둔다. 시험은 test/level.test.js
(function (root, api) {
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Level = api;
})(typeof self !== 'undefined' ? self : this, (function () {
  const MIN = 1;
  const MAX = 5;

  // ---------- 레벨 테스트 ----------
  const SLOPE = 2;      // 한 단계 차이가 알아들을 확률을 얼마나 바꾸는지
  const GUESS = 0.15;   // 못 알아듣고도 맞힐 확률. '잘 모르겠어요'가 있어서 4지선다의 0.25보다 낮게 둔다
  const KNOWS = 2 / 3;  // 세 문장 가운데 두 문장은 알아들어야 그 단계로 본다
  const ASK_MIN = 8;
  const ASK_MAX = 12;
  const SURE = 0.45;    // 추정이 이만큼 좁아지면 ASK_MIN 뒤에 끝낸다
  const GRID = Array.from({ length: 141 }, (_, i) => i * 0.05); // 실력 0~7

  const clamp = n => Math.min(MAX, Math.max(MIN, n));
  const hears = (ability, level) => 1 / (1 + Math.exp(-SLOPE * (ability - level)));

  function levelOf(ability) {
    let level = MIN;
    for (let l = MIN; l <= MAX; l++) if (hears(ability, l) >= KNOWS) level = l;
    return level;
  }

  // 답을 하나 받을 때마다 실력 추정을 고치고, 그 실력에 가장 가까운 문제를 다음에 낸다.
  function createTest(items, random = Math.random) {
    let belief = GRID.map(a => Math.exp(-0.5 * ((a - 3) / 1.6) ** 2));
    let left = items.slice();
    const asked = [];

    const mean = () => {
      const sum = belief.reduce((x, y) => x + y, 0);
      return GRID.reduce((x, a, i) => x + a * belief[i], 0) / sum;
    };
    const spread = () => {
      const m = mean();
      const sum = belief.reduce((x, y) => x + y, 0);
      return Math.sqrt(GRID.reduce((x, a, i) => x + (a - m) ** 2 * belief[i], 0) / sum);
    };
    const done = () => !left.length || asked.length >= ASK_MAX || (asked.length >= ASK_MIN && spread() < SURE);

    return {
      next() {
        if (done()) return null;
        const target = asked.length ? mean() : 2; // 첫 문제는 쉽게
        const gap = Math.min(...left.map(i => Math.abs(i.level - target)));
        const near = left.filter(i => Math.abs(i.level - target) === gap);
        return near[Math.floor(random() * near.length)];
      },
      answer(item, correct) {
        belief = belief.map((b, i) => {
          const p = GUESS + (1 - GUESS) * hears(GRID[i], item.level);
          return b * (correct ? p : 1 - p);
        });
        left = left.filter(i => i !== item);
        asked.push({ item, correct });
      },
      get count() { return asked.length; },
      result: () => ({ level: levelOf(mean()), asked: asked.slice() })
    };
  }

  // ---------- 영상을 보고 난 느낌으로 조정 ----------
  const UP_AFTER = 3;   // '거의 다'가 이만큼 이어지면 올린다
  const DOWN_AFTER = 2; // '절반쯤'이 이만큼 이어지면 내린다. '거의 못'은 바로 내린다

  function afterVideo({ level, run }, feel) {
    const count = run && run.feel === feel ? run.count + 1 : 1;
    let to = level;
    if (feel === 'most' && count >= UP_AFTER) to = clamp(level + 1);
    if (feel === 'little' || (feel === 'half' && count >= DOWN_AFTER)) to = clamp(level - 1);
    return { level: to, moved: to - level, run: to === level ? { feel, count } : null };
  }

  return { MIN, MAX, ASK_MIN, ASK_MAX, UP_AFTER, DOWN_AFTER, hears, levelOf, createTest, afterVideo };
})());

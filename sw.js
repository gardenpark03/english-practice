// 휴대폰 웹에서 인터넷이 끊겨도 앱이 열리게 한다. make_web.js 가 판 번호와 파일 목록을 채워 web/sw.js 로 옮긴다.
// 화면을 이루는 파일은 판마다 통째로 받아 두고 거기서 꺼낸다. 새 판은 뒤에서 다 받은 채로 기다리다가, 화면이 바꿔도 된다고 할 때('now') 한꺼번에 바꾼다.
// 다 받자마자 바꾸면 화면이 뜨는 도중에 바뀌어서 옛 파일과 새 파일이 섞이거나, 화면이 바뀐 줄 모르고 옛 판에 머문다.
// 소리는 '받아 두기'를 누른 것만 있다(src/screens/offline.js). 영상과 팟캐스트는 만든 곳에서 바로 오므로 손대지 않는다.
const V = '130cf26d', FILES = [["./","sha256-gvesLfa2yID5/U6G0RWpBneBPO2ZfC0t0SBC2Qi3K/Q="],["manifest.webmanifest","sha256-kft9M6Qa45YsKFnqeD65WD+iDj6/1mOP++xRak7CicM="],["src/icon-180.png","sha256-i2g52CUd5rhKzAYXSv+Y/QXmovZt8VrDGCSqlGAuqxw="],["src/icon.svg","sha256-yPzm+Kv3N8J2T7tc9vJHMgnM7goV+pjuHBxj+wXmo8w="],["src/style.css?v=130cf26d","sha256-KbOoFJrdhYkGGhlr3pYYwcuS/+9jQ8l6VLbpKvAZl+s="],["src/items.js?v=130cf26d","sha256-0sl/aHD8jG7iMq7ljdZxDO7unbhjLpaNbmCDGgE6kas="],["src/cards.js?v=130cf26d","sha256-HyF6dbSF8ERz+uLNsxXTRKGT6n57dABI+damRJjiKZ8="],["src/videos.js?v=130cf26d","sha256-LbMG0x2MSFIaZvnOVx2Ii3QKQAjbYIma599b23Y+FP8="],["src/plays.js?v=130cf26d","sha256-maYUfp1E2uQ5PXDlKW9jLrBH7399t5ZLwp+bA3AKlnc="],["src/quiz.js?v=130cf26d","sha256-QsYoCh4AuPu8mcSprNd0JgQ7zFBuX/+S6vd/yQub3Xc="],["src/duos.js?v=130cf26d","sha256-Y32ht6OlfVM+B7wtgX+jQgKz6L02GtTMfPIIg4tnPeU="],["src/pods.js?v=130cf26d","sha256-M4pKEakuFDuQQl8QEiGuP8Kj9ssls0iy/nnrchQ+PQo="],["src/episodes.js?v=130cf26d","sha256-7QZV524fkcWEKmC/UM3X/dN7KCDMhsPBoA5NdlpL5BY="],["src/tracks.js?v=130cf26d","sha256-n09GRclzWwLuraJxFSh2+Z/VhRpgEthUV4pp/Rcyx+U="],["src/level.js?v=130cf26d","sha256-wb40YoTMBO5NUjlDfWnsnAM3dboKqWf6WIGoLH9EwDI="],["src/practice.js?v=130cf26d","sha256-hW7bp69CdL0Dfz3RgKUjCEdnwxqFJsowqIyoX7KvsF0="],["src/ui.js?v=130cf26d","sha256-TSRf4t0ujeuYCCmBl8u4nCA8W8gUqgmqL+VOhYGqbT0="],["src/store.js?v=130cf26d","sha256-GzU93UySyC1BDh+wDR7+98OJUP7I3BuuiqEdqMI9lYM="],["src/sound.js?v=130cf26d","sha256-1moGFmf2SqtuT6oV2Cdm97WeRhLLXlTfG89uG8OpN8o="],["src/screens/level.js?v=130cf26d","sha256-tRYkTLD7PtNUNQLwaKIG0g+TVnScNqzvjQaqvDWCQUQ="],["src/screens/listen.js?v=130cf26d","sha256-N+/jcT/Jx9rDy8QRBJOgghNImnAVIVD3u7rYRnpKfko="],["src/screens/pods.js?v=130cf26d","sha256-ULDuWG+yRqdwSRITiS1vlkzB+/uGIyfEMNYz7WnyVjk="],["src/screens/duo.js?v=130cf26d","sha256-f3uxQ4ehfxrEHvj8LzlkwuRgpIGfdkCGkdr1ZKAqe20="],["src/screens/quiz.js?v=130cf26d","sha256-JuD9EgK4tsynne+fBfb0RsctyraLzdO8S+CQReAK9EU="],["src/screens/ahead.js?v=130cf26d","sha256-qMMTByJeYx+Z1lfPKLvfBr1fHs9mu+nOxWT1eTJIGt8="],["src/screens/speak.js?v=130cf26d","sha256-qfQYzbp5BmIBoZSY9wuXQQ7X6H8OpC6FEOFJ4sCpLQQ="],["src/screens/plays.js?v=130cf26d","sha256-uTH8c/U7xLyvwD1URf8dZf/rfYYNVWtKrHQSGorCURg="],["src/screens/talk.js?v=130cf26d","sha256-NDddZMOAYBMOaZfdwF+LE/0QqVHt1T73mMZqNtqvkqc="],["src/screens/pocket.js?v=130cf26d","sha256-1UNHnzGOAr/aU4jtSD3RnZ1jQZLnel8A24DFXom8zb8="],["src/screens/offline.js?v=130cf26d","sha256-1RzvwmEscNSe2CniFeR64A9wLhYgt+RVsHED1MUu+1I="],["src/screens/home.js?v=130cf26d","sha256-xhgnC2+rD7KsLAEdhns15Mtx4vEoSn8NS80lE2AyliI="],["src/icon-192.png","sha256-bqNAnaIxhurMRByH7o1zpnfSrlv9hXQf1AA0zVbcCLs="],["src/icon-512.png","sha256-wjnIhpzKC6Tb19WReqPkIecPUuBagk4VMg8JhLAUn3A="]], SHELL = `shell-${V}`; // FILES 는 [주소, 내용의 지문]

self.addEventListener('install', e => e.waitUntil((async () => {
  const box = await caches.open(SHELL);
  await box.addAll(FILES.map(([f, sum]) => new Request(f, { cache: 'reload', integrity: sum }))); // 지문이 하나라도 다르면 이번에는 받지 않는다. 쓰던 판을 그대로 쓰고, 다음에 열 때 다시 받는다
})()));
self.addEventListener('message', e => { if (e.data === 'now') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith('shell-') && name !== SHELL) await caches.delete(name);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const { request: ask } = e, url = new URL(ask.url);
  if (ask.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.includes('/audio/')) e.respondWith(sound(ask));
  else e.respondWith(caches.open(SHELL).then(box => box.match(ask.mode === 'navigate' ? './' : ask, { ignoreVary: true })).then(hit => hit || fetch(ask)));
});

// 아이폰은 소리를 조금씩 나눠 달라고 한다(Range). 받아 둔 것은 통째로 있으므로 달라는 만큼 잘라 준다
async function sound(ask) {
  const hit = await caches.match(ask.url, { ignoreVary: true }), want = /^bytes=(\d+)-(\d*)$/.exec(ask.headers.get('Range') || '');
  if (!hit) return fetch(ask);
  if (!want) return hit;
  const all = await hit.blob(), from = Number(want[1]), to = Math.min(want[2] ? Number(want[2]) : Infinity, all.size - 1);
  if (from >= all.size) return new Response('', { status: 416, headers: { 'Content-Range': `bytes */${all.size}` } });
  return new Response(all.slice(from, to + 1), { status: 206, headers: {
    'Content-Type': hit.headers.get('Content-Type') || 'audio/mp4', 'Content-Length': String(to - from + 1), 'Content-Range': `bytes ${from}-${to}/${all.size}`, 'Accept-Ranges': 'bytes' } });
}

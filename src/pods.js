// 팟캐스트 목록. 화면이 없어서 눈을 못 쓸 때(걷기, 설거지, 버스) 듣는 진짜 원어민 방송이다. 소리는 방송을 만든 곳의 서버에서 바로 튼다.
//   level   1~5단계. 말 빠르기와 낱말로 어림한 것이다
//   feed    방송이 새 편을 알리는 공개 주소(RSS). live 가 참이면 휴대폰에서도 바로 읽을 수 있는 곳이다. 아니면 노트북에서 읽는다
//   art     표지 그림(큰 것은 작게 줄여 주는 주소만 쓴다). 없으면 이름으로 표지를 그린다
//   most    이보다 긴 편은 뺀다(분). 적지 않으면 75분
//   why     무엇을 듣게 되는지
// 편 목록의 처음 값은 src/episodes.js 에 있고(tools/make_pods.js 가 만든다), 방송을 열면 새 편을 다시 읽는다.
(function (root, data) {
  if (typeof module === 'object' && module.exports) module.exports = data;
  else root.PODS = data;
})(typeof self !== 'undefined' ? self : this, (function () {
  const mega = path => `https://megaphone.imgix.net/podcasts/${path}?w=300&h=300&fit=crop&auto=format,compress`;
  const simple = path => `https://image.simplecastcdn.com/images/${path}?aid=rss_feed`;
  const npr = path => `https://media.npr.org/assets/img/${path}.jpg?s=300&c=80&f=jpg`;

  const shows = [
    // ---------- 1, 2단계: 배우는 사람에게 맞춰 말하는 방송 ----------
    { id: 'listening-time', level: 1, name: 'Listening Time', accent: 'US', topics: ['life', 'trip'], live: true, feed: 'https://feeds.simplecast.com/obaHfEr1', site: 'https://www.listeningtimepodcast.com',
      art: simple('93c48962-af4a-4b78-82d8-2f6e668e895a/ec5ca00c-6184-4f9c-9e9e-a34bcc7f06bc/300x300/8bfa793d0e9e45ba9ce5f6bd3464523e.jpg'), why: '미국 사람 한 명이 여행, 음식, 생활 이야기를 아주 천천히 들려줘요. 처음 듣는 팟캐스트로 좋아요.' },
    { id: 'plain-english', level: 2, name: 'Plain English', accent: 'US', topics: ['know', 'ai', 'life'], live: true, feed: 'https://feeds.captivate.fm/plain-english/', site: 'https://www.plainenglish.com',
      art: 'https://artwork.captivate.fm/1be30c3a-462f-40a7-883f-935113d5f17f/pe-podcast-main-show.png', why: '요즘 화제가 되는 일을 15분 안팎으로 또박또박 풀어 줘요. 마지막에 그 편에 나온 표현도 하나 짚어 줘요.' },
    { id: 'thinking-in-english', level: 2, name: 'Thinking in English', accent: 'UK', topics: ['know'], live: true, feed: 'https://rss.pdrl.fm/699122/feeds.megaphone.fm/ARML8307714981', site: 'https://thinkinginenglish.blog',
      art: mega('e8c425f4-b659-11ef-8e34-7f282fa6f516/image/fa1f88c31437a42bdef4694379039536.jpg'), why: '역사와 문화, 사회 이야기를 차분하게 설명해요. 먼저 어려운 낱말부터 풀어 줘서 따라가기 쉬워요. 영국 영어예요.' },
    { id: 'curious-minds', level: 2, name: 'English Learning for Curious Minds', accent: 'UK', topics: ['know', 'people'], live: true, feed: 'https://feeds.transistor.fm/leonardo-english-english-language-learning-for-curious-minds', site: 'https://www.leonardoenglish.com',
      art: 'https://img.transistorcdn.com/_wePmE7908quUA6SDv1_eFt6BjxBmM7_Hm4wCitRLHU/rs:fill:0:0:1/w:1400/h:1400/q:60/mb:500000/aHR0cHM6Ly9pbWct/dXBsb2FkLXByb2R1/Y3Rpb24udHJhbnNp/c3Rvci5mbS9zaG93/LzU3MDEvMTYyMDk3/Mzg5MS1hcnR3b3Jr/LmpwZw.jpg',
      why: '사기꾼, 발명가, 이상한 나라처럼 한 편에 한 가지 이야기를 25분쯤 들려줘요. 내용이 재미있어서 배우는 방송 같지 않아요. 영국 영어예요.' },
    { id: 'easy-stories', level: 2, name: 'Easy Stories in English', accent: 'UK', topics: ['life', 'fun'], live: true, feed: 'https://feeds.megaphone.fm/GLSS2276105381', site: 'https://www.easystoriesinenglish.com',
      art: mega('e643bd18-8077-11ed-9633-432271ddcdcd/image/Easy_Stories_in_English_Show_Art.png'), why: '옛이야기와 새로 쓴 이야기를 쉬운 말로 읽어 줘요. 제목 옆에 어느 정도로 쉬운지 적혀 있어요. 영국 영어예요.' },
    { id: 'american-english', level: 2, name: 'American English Podcast', accent: 'US', topics: ['life'], live: true, feed: 'https://rss.pdrl.fm/bce084/feeds.megaphone.fm/americanenglishpodcast', site: 'https://www.americanenglishpodcast.com',
      art: mega('15526600-fb41-11ee-92ae-93bb88e95bb6/image/17f5482ab2cc597b1acfc1f8b7dc45e8.jpg'), why: '미국 사람들이 날마다 쓰는 표현 하나를 골라, 어디서 왔고 언제 쓰는지 이야기로 알려 줘요.' },

    // ---------- 3단계: 또박또박한 방송 ----------
    { id: 'culips', level: 3, name: 'Culips Everyday English', accent: 'CA', topics: ['life'], live: true, feed: 'https://esl.culips.com/feed/podcast/', site: 'https://esl.culips.com',
      art: 'https://esl.culips.com/wp-content/uploads/2023/09/culipsart2-1-1-1.jpg', why: '친구 둘이 새해 계획, 선물, 여행 같은 이야기를 편하게 나누고, 방금 쓴 표현을 그 자리에서 풀어 줘요. 캐나다 영어예요.' },
    { id: 'all-ears', level: 3, name: 'All Ears English', accent: 'US', topics: ['life'], live: true, feed: 'https://feeds.megaphone.fm/allearsenglish', site: 'https://www.allearsenglish.com',
      art: mega('88b85f10-a0c0-11ec-9e52-bfcf9441f742/image/All_Ears_English_New_Cover_with_Michelle_Under_500_KB.jpg'), why: '팁은 얼마나 주는지, 이 말은 언제 어색한지처럼 배우는 사람이 궁금해할 것을 두 사람이 신나게 이야기해요.' },
    { id: 'everything-everywhere', level: 3, name: 'Everything Everywhere Daily', accent: 'US', topics: ['know'], live: true, feed: 'https://feeds.megaphone.fm/ADV3162807280', site: 'https://everything-everywhere.com',
      art: mega('c60ed9fc-5f48-11ec-b5ad-cb3d94513f4e/image/a14b15dd3c2d6a1fb85a2b9e62bf91eb.jpg'), why: '역사, 과학, 지리에서 한 가지를 골라 15분 동안 알려 줘요. 날마다 새 편이 나오고 한 사람이 또박또박 읽어요.' },
    { id: 'birdnote', level: 3, name: 'BirdNote Daily', accent: 'US', topics: ['wild'], live: true, feed: 'https://feeds.simplecast.com/OB7SrYSf', site: 'https://www.birdnote.org',
      art: simple('f6fd537e-476f-4add-bb9b-27935c04deb7/238fcae8-fb69-485c-9958-28ae624cf323/300x300/birdnote-art-compressed.jpg'), why: '새소리를 들려주며 그 새 이야기를 2분 안에 끝내요. 신호를 기다리는 동안 한 편을 들을 수 있어요.' },
    { id: 'huberman', level: 3, name: 'Huberman Lab Essentials', accent: 'US', topics: ['fit'], most: 45, live: true, feed: 'https://feeds.megaphone.fm/hubermanlab', site: 'https://www.hubermanlab.com',
      art: mega('042e6144-725e-11ec-a75d-c38f702aecad/image/ee4f0b7b466ca35620792970d9bce2d2.jpg'), why: '잠, 근육, 집중력을 과학으로 설명하는 방송이에요. 두 시간짜리 본편은 빼고 40분 안쪽으로 줄인 편만 골라요. 말이 차분하지만 몸에 관한 낱말이 많아요.' },
    { id: 'developer-tea', level: 3, name: 'Developer Tea', accent: 'US', topics: ['dev'], live: true, feed: 'https://feeds.simplecast.com/dLRotFGk', site: 'https://www.developertea.com',
      art: simple('c44db111-b60d-436e-ab63-38c7c3402406/367d2e94-5d6b-4efe-bde6-a14687250e56/300x300/1471485029-artwork.jpg'), why: '개발자가 일을 더 잘하려면 어떻게 생각해야 하는지 20분 안팎으로 조용히 이야기해요. 차 한 잔 마시며 듣는 방송이에요.' },
    { id: 'corecursive', level: 3, name: 'CoRecursive', accent: 'CA', topics: ['dev', 'people'], live: true, feed: 'https://corecursive.libsyn.com/feed', site: 'https://corecursive.com',
      why: '프로그램 하나가 태어나기까지 있었던 일을 만든 사람의 목소리로 들려줘요. 다큐멘터리처럼 짜여 있어서 흐름을 따라가기 쉬워요. 캐나다 영어예요.' },
    { id: 'rick-steves', level: 3, name: 'Travel with Rick Steves', accent: 'US', topics: ['trip'], feed: 'https://www.ricksteves.com/rss/podcast', site: 'https://www.ricksteves.com/watch-read-listen/audio/radio',
      why: '여행 작가가 나라마다 그곳 사람을 불러 축제, 음식, 골목 이야기를 들어요. 진행하는 사람의 말이 아주 또렷해요. 50분쯤이라 나눠 들으면 돼요.' },
    { id: 'the-wild', level: 3, name: 'THE WILD with Chris Morgan', accent: 'UK', topics: ['wild', 'trip'], live: true, feed: 'https://www.omnycontent.com/d/playlist/fa64d43e-1285-4f73-948e-aeae00546c65/006ec8d5-630d-4d8b-b4c6-b14b015f012f/eff031f4-40db-423f-adc0-b14b015f0146/podcast.rss', site: 'https://www.kuow.org/podcasts/thewild',
      art: 'https://www.omnycontent.com/d/playlist/fa64d43e-1285-4f73-948e-aeae00546c65/006ec8d5-630d-4d8b-b4c6-b14b015f012f/eff031f4-40db-423f-adc0-b14b015f0146/image.jpg?t=1712524679&size=Small', why: '생태학자가 곰과 늑대, 고래를 찾아 숲과 바다로 들어가요. 바람 소리와 발소리까지 들려서 그 자리에 있는 것 같아요. 진행자는 영국 사람이에요.' },
    { id: 'twenty-thousand-hertz', level: 3, name: 'Twenty Thousand Hertz', accent: 'US', topics: ['music', 'know'], live: true, feed: 'https://feed.20k.org', site: 'https://www.20k.org',
      why: '게임기 켜지는 소리, 영화 속 칼 소리처럼 늘 듣던 소리가 어떻게 만들어졌는지 들려줘요. 소리를 다루는 방송이라 말도 아주 깨끗하게 들려요.' },

    // ---------- 4단계: 보통 빠르기 ----------
    { id: 'ai-daily-brief', level: 4, name: 'The AI Daily Brief', accent: 'US', topics: ['ai'], live: true, feed: 'https://anchor.fm/s/f7cac464/podcast/rss', site: 'https://aidailybrief.ai',
      why: '그날의 AI 소식을 30분 안팎으로 정리해 줘요. 거의 날마다 새 편이 나와요. 아는 이야기가 많아서 빠르기에 견줘 잘 들려요.' },
    { id: 'practical-ai', level: 4, name: 'Practical AI', accent: 'US', topics: ['ai', 'dev'], live: true, feed: 'https://feeds.transistor.fm/practical-ai-machine-learning-data-science-llm', site: 'https://practicalai.show',
      art: 'https://img.transistorcdn.com/WMlp2ug34XB6LDJ3-vnzti_-_y144LUlFW0Xzzn3fss/rs:fill:0:0:1/w:1400/h:1400/q:60/mb:500000/aHR0cHM6Ly9pbWct/dXBsb2FkLXByb2R1/Y3Rpb24udHJhbnNp/c3Rvci5mbS8wMTZi/ZWJmNWIwNDdmYTcw/NGJjMTExZjNjZmYy/M2ZjNS5wbmc.jpg',
      why: 'AI를 실제 제품에 쓰는 사람을 불러 어떻게 만들었고 무엇이 어려웠는지 물어봐요. 개발자끼리 나누는 말을 익히기 좋아요.' },
    { id: 'soft-skills', level: 4, name: 'Soft Skills Engineering', accent: 'US', topics: ['dev', 'fun'], live: true, feed: 'https://softskills.audio/feed.xml', site: 'https://softskills.audio',
      art: 'https://download.softskills.audio/sse-cover-art.png', why: '개발자들이 보낸 고민에 두 사람이 농담을 섞어 답해요. 까다로운 상사, 연봉 이야기, 이직처럼 코드 말고 나머지를 다뤄요.' },
    { id: 'short-wave', level: 4, name: 'Short Wave', accent: 'US', topics: ['know', 'wild'], most: 25, feed: 'https://feeds.npr.org/510351/podcast.xml', site: 'https://www.npr.org/podcasts/510351/short-wave',
      art: npr('2022/09/23/short-wave_tile_npr-network-01_sq-c268cdb6be92867b01c6ef7e65aed8d605525779'), why: '새로 밝혀진 과학 이야기를 13분 안팎으로 전해요. 두 사람이 묻고 답하며 풀어 가서 어려운 내용도 가볍게 들려요.' },
    { id: 'the-indicator', level: 4, name: 'The Indicator', accent: 'US', topics: ['money'], most: 20, feed: 'https://feeds.npr.org/510325/podcast.xml', site: 'https://www.npr.org/podcasts/510325/the-indicator-from-planet-money',
      art: npr('2024/03/25/the-indicator_2024_sq-121249a297878ab2327b321c997ab870300ec659'), why: '돈과 일자리 소식 하나를 10분 안에 끝내요. 평일마다 나와서 날마다 듣는 버릇을 들이기 좋아요.' },
    { id: 'planet-money', level: 4, name: 'Planet Money', accent: 'US', topics: ['money', 'people'], feed: 'https://feeds.npr.org/510289/podcast.xml', site: 'https://www.npr.org/podcasts/510289/planet-money',
      art: npr('2022/10/24/pm_new_tile_2022_sq-e543deddd0a46a98be481b46e6a72efa6b52236f'), why: '산타 옷 공장, 명절 영화처럼 뜻밖의 곳에서 경제를 찾아내요. 사람을 찾아다니며 이야기로 풀어서 지루하지 않아요.' },
    { id: 'life-kit', level: 4, name: 'Life Kit', accent: 'US', topics: ['life', 'fit'], most: 35, feed: 'https://feeds.npr.org/510338/podcast.xml', site: 'https://www.npr.org/podcasts/510338/all-guides',
      art: npr('2022/09/23/life-kit_tile_npr-network-01_sq-57e850130de55d68e20bbd9dff2408721d7518e2'), why: '잘 쉬는 법, 약속 잡는 법, 돈 아끼는 법처럼 바로 써먹을 이야기를 20분 안에 정리해 줘요.' },
    { id: 'storycorps', level: 4, name: 'StoryCorps', accent: 'US', topics: ['people'], feed: 'https://feeds.npr.org/510200/podcast.xml', site: 'https://storycorps.org/podcast/',
      art: npr('2022/09/23/story-corps_tile_npr-network-01_sq-09b087fe7768502cacbbb5b77b3f472a778ad9ee'), why: '보통 사람 둘이 마주 앉아 살아온 이야기를 묻고 답해요. 방송하는 사람이 아니라서 진짜로 쓰는 말투가 그대로 나와요.' },
    { id: 'the-moth', level: 4, name: 'The Moth', accent: 'US', topics: ['people', 'fun'], live: true, feed: 'https://feeds.megaphone.fm/the-moth', site: 'https://themoth.org/podcast',
      why: '사람들이 무대에 올라 자기가 겪은 일을 글 없이 들려줘요. 웃음소리와 박수가 그대로 들려요. 이야기를 영어로 어떻게 끌고 가는지 배우기 좋아요.' },
    { id: 'song-exploder', level: 4, name: 'Song Exploder', accent: 'US', topics: ['music', 'make'], feed: 'https://feed.songexploder.net/SongExploder', site: 'https://songexploder.net',
      why: '노래를 만든 사람이 곡을 한 겹씩 벗겨 보이며 어떻게 만들었는지 말해요. 마지막에는 그 노래를 끝까지 틀어 줘요.' },
    { id: '99-invisible', level: 4, name: '99% Invisible', accent: 'US', topics: ['make', 'know'], live: true, feed: 'https://feeds.simplecast.com/BqbsxVfO', site: 'https://99percentinvisible.org',
      art: simple('8436e3c1-2479-4466-ac48-fa58259960bb/a6d5b177-ab5d-430d-b3f2-b393a09d8101/300x300/sxm-cover-99percentinvisible-r2025-3000x3000-final.jpg'), why: '표지판, 채칼, 건물 문처럼 눈여겨보지 않던 물건에 숨은 디자인 이야기를 들려줘요. 진행하는 사람의 목소리가 낮고 편안해요.' },
    { id: 'design-better', level: 4, name: 'Design Better', accent: 'US', topics: ['make', 'people'], live: true, feed: 'https://feeds.megaphone.fm/designbetter', site: 'https://designbetterpodcast.com',
      art: mega('5c7f5f0a-37c0-11ee-b4ef-e736dc77755f/image/d9388f8e30c83625a7a26fcedbaa3b74.png'), why: '이름난 디자이너와 만드는 사람을 불러 어떻게 일하는지 물어봐요. 질문하고 받아치는 말을 많이 들을 수 있어요.' },
    { id: 'gastropod', level: 4, name: 'Gastropod', accent: 'US', topics: ['food', 'know'], live: true, feed: 'https://feeds.megaphone.fm/VMP6255701211', site: 'https://gastropod.com',
      art: mega('97d6d85e-e320-11eb-be6b-3ff4d7cb8782/image/3af290d77dd48789f45dcd5a93483cd1.png'), why: '소금, 땅콩버터, 급식처럼 날마다 먹는 것을 과학과 역사로 파고들어요. 두 진행자 가운데 한 사람은 영국 사람이에요.' },
    { id: 'sporkful', level: 4, name: 'The Sporkful', accent: 'US', topics: ['food', 'fun'], live: true, feed: 'https://feeds.simplecast.com/n91GPFY5', site: 'https://www.sporkful.com',
      art: simple('00c81e60-45f9-4643-9fed-2184b2b6a3d3/bb99db98-31f8-4d06-b7cc-d6b665caee57/300x300/sxmcoversporkfulr20253000x3000final.jpg'), why: '요리사가 아니라 먹는 사람을 위한 방송이에요. 음식 이야기에서 시작해 그 사람이 어떻게 살아왔는지까지 들어요.' },
    { id: 'how-i-built-this', level: 4, name: 'How I Built This', accent: 'US', topics: ['money', 'people'], most: 80, live: true, feed: 'https://feeds.megaphone.fm/VMP2035168248', site: 'https://podcasts.voxmedia.com/show/how-i-built-this-with-guy-raz',
      art: mega('0c36921a-c8b9-11f1-9bb5-c3ba2f4daa29/image/208e047865f4a69316c33e1fc4b6fd1b.png'), why: '이름난 회사를 세운 사람이 망할 뻔한 순간까지 털어놓아요. 45분쯤으로 줄인 편부터 들으면 돼요.' },
    { id: 'stuff-you-should-know', level: 4, name: 'Stuff You Should Know', accent: 'US', topics: ['know', 'fun'], live: true, feed: 'https://www.omnycontent.com/d/playlist/e73c998e-6e60-432f-8610-ae210140c5b1/A91018A4-EA4F-4130-BF55-AE270180C327/44710ECC-10BB-48D1-93C7-AE270180C33E/podcast.rss', site: 'https://www.iheart.com/podcast/105-stuff-you-should-know-26940277/',
      art: 'https://www.omnycontent.com/d/programs/e73c998e-6e60-432f-8610-ae210140c5b1/a91018a4-ea4f-4130-bf55-ae270180c327/image.jpg?t=1749759419&size=Small', why: '오래된 친구 둘이 세상 온갖 것을 하나씩 조사해 와서 수다로 풀어요. Short Stuff라고 적힌 편은 15분 안에 끝나요.' },
    { id: 'sports-explains', level: 4, name: 'Sports Explains the World', accent: 'US', topics: ['sport', 'people'], live: true, feed: 'https://rss.art19.com/sports-world-explained', site: 'https://wondery.com/shows/sports-explains-the-world/',
      art: 'https://content.production.cdn.art19.com/images/a3/68/d2/ec/a368d2ec-1b11-4eb2-af8c-0c289d9b09bc/c82576247d0accb0962e1fca0381e78e798cfd8ae8f138f789f3dffa4c65ad802ab65ad9d4c1203748ffefbd8c84e5ffdcddb676e7c7453a46c2dd5a926cb3a8.jpeg', why: '경기장 밖에서 벌어진 스포츠 이야기를 다큐멘터리처럼 들려줘요. 2024년에 끝난 방송이지만 언제 들어도 되는 이야기예요.' },
    { id: 'gmb', level: 4, name: 'Autonomy by GMB Fitness', accent: 'US', topics: ['fit'], feed: 'https://feeds.feedburner.com/GMBpodcast', site: 'https://gmb.io/podcast/',
      why: '맨몸 운동을 가르치는 사람들이 근육통, 유연성, 꾸준히 하는 법을 편하게 이야기해요. 맨몸 운동을 하면 아는 말이 많이 나와요.' },
    { id: 'barbell-medicine', level: 4, name: 'Barbell Medicine', accent: 'US', topics: ['fit'], most: 65, live: true, feed: 'https://feeds.redcircle.com/0cc66fc4-ccb8-4c60-8cc6-7367e52c4159', site: 'https://www.barbellmedicine.com/podcast/',
      art: 'https://media.redcircle.com/images/2025/5/12/16/fb006960-7358-4911-80bc-2d987e646e9b_106927abb_avatars-000704321308-ufbel3-original.jpg', why: '역도를 하는 의사들이 운동과 부상, 약을 연구 결과로 따져 봐요. 몸과 병에 관한 낱말이 많이 나와요.' },
    { id: 'making-it', level: 4, name: 'Making It', accent: 'US', topics: ['make'], most: 80, live: true, feed: 'https://feeds.castos.com/v2m7m', site: 'https://iliketomakestuff.com/series/making-it-podcast/',
      art: 'https://episodes.castos.com/noinstructions/images/podcast/covers/c1a-1dmd-1prz8kqpaqw3-fh5i7c.jpg', why: '나무와 쇠로 물건을 만드는 세 사람이 요즘 무엇을 만드는지, 무엇을 망쳤는지 수다를 떨어요. 한 시간쯤이라 나눠 들으면 돼요.' },

    // ---------- 5단계: 빠르고 농담이 많은 방송 ----------
    { id: 'hard-fork', level: 5, name: 'Hard Fork', accent: 'US', topics: ['ai', 'fun'], live: true, feed: 'https://feeds.simplecast.com/l2i9YnTd', site: 'https://www.nytimes.com/column/hard-fork',
      art: simple('4105a47a-42e5-4ccc-887a-832af7989986/23965394-f5e4-4fdb-b150-639f4910353e/300x300/nyt-hf-album-art-3000-2.jpg'), why: '기자 둘이 한 주의 기술 소식을 두고 농담을 주고받아요. AI 회사 이야기가 많고 말이 빨라요.' },
    { id: 'syntax', level: 5, name: 'Syntax', accent: 'US', topics: ['dev', 'ai'], live: true, feed: 'https://feed.syntax.fm/rss', site: 'https://syntax.fm',
      art: mega('5197fe5a-42f7-11f0-affd-87d9985a1760/image/c86a54acd72683732c4773e25bf0ae14.png'), why: '웹 개발자 둘이 새 도구와 요즘 쓰는 기술을 아주 빠르게 이야기해요. 개발 낱말을 알면 절반은 들려요.' },
    { id: 'pop-culture', level: 5, name: 'Pop Culture Happy Hour', accent: 'US', topics: ['film', 'music'], most: 35, feed: 'https://feeds.npr.org/510282/podcast.xml', site: 'https://www.npr.org/podcasts/510282/pop-culture-happy-hour',
      art: npr('2022/09/23/popculture-happyhour_tile_npr-network-01_sq-8f7dd7b8b06bf1f4d5c063f3752b7b60979624b4'), why: '새로 나온 영화와 드라마를 서너 사람이 20분 동안 평해요. 의견이 갈릴 때 어떻게 말하는지 들을 수 있어요. 말이 겹치고 빨라요.' },
    { id: 'no-such-thing', level: 5, name: 'No Such Thing As A Fish', accent: 'UK', topics: ['fun', 'know'], feed: 'https://audioboom.com/channels/2399216.rss', site: 'https://www.nosuchthingasafish.com',
      art: 'https://audioboom.com/i/41239450/300x300/c', why: '퀴즈 방송 작가 넷이 그 주에 찾은 가장 황당한 사실을 하나씩 꺼내 놓고 웃어요. 영국식 농담과 말장난이 쏟아져요.' },
    { id: 'triple-click', level: 5, name: 'Triple Click', accent: 'US', topics: ['game'], most: 85, live: true, feed: 'https://feeds.simplecast.com/6WD3bDj7', site: 'https://maximumfun.org/podcasts/triple-click/',
      art: simple('9398dcbc-d54a-49c2-afd6-317bdd219fdb/bbe2a03e-65aa-4a8a-918b-8e801cbca3ba/300x300/tripleclick3000x3000.jpg'), why: '게임 기자 셋이 요즘 하는 게임과 게임 업계 이야기를 해요. 한 시간이 넘지만 앞의 20분만 들어도 돼요.' }
  ];

  // ---------- 편 목록 읽기 ----------
  // 방송 주소에서 온 글(RSS)에서 새 편을 뽑는다. 앞부분만 받아도 되도록 편마다 따로 읽는다. [[제목, 날짜, 분, 소리 주소], ...]
  const clean = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&(quot|apos|lt|gt|nbsp|rsquo|lsquo|ldquo|rdquo|ndash|mdash|hellip);/g, (_, n) => ({ quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', ndash: '–', mdash: '—', hellip: '…' })[n]).replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  function parse(xml, show, now = Date.now(), most = 10) {
    const out = [], seen = new Set();
    for (const item of xml.split(/<item[ >]/).slice(1)) {
      if (!item.includes('</item>')) break; // 받다가 끊긴 마지막 편
      const one = re => (re.exec(item) || [])[1] || '';
      const title = clean(one(/<title>([\s\S]*?)<\/title>/)), at = Date.parse(clean(one(/<pubDate>([\s\S]*?)<\/pubDate>/)));
      const sec = clean(one(/<itunes:duration>([\s\S]*?)<\/itunes:duration>/)).split(':').reduce((n, x) => n * 60 + Number(x), 0), min = Math.round(sec / 60);
      const url = clean(one(/<enclosure[^>]*?\surl=["']([^"']+)["']/)).replace(/^http:/, 'https:');
      const rude = /^(true|yes|explicit)$/i.test(clean(one(/<itunes:explicit>([\s\S]*?)<\/itunes:explicit>/)));
      if (!title || !url || !(at <= now) || rude || seen.has(title) || !(sec >= 60) || min > (show.most || 75)) continue; // 욕이 섞였다고 표시한 편과 너무 긴 편은 뺀다
      if (/^(introducing|trailer|coming soon|announcing|presenting|bonus trailer)\b|\btrailer$/i.test(title) || (sec < 240 && show.id !== 'birdnote')) continue; // 다른 방송 광고와 예고
      seen.add(title);
      out.push([title, new Date(at).toISOString().slice(0, 10), min, url]);
      if (out.length === most) break;
    }
    return out;
  }

  return { shows, parse };
})());

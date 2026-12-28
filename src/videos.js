// 단계마다 볼 영상. 2026년 12월 28일에 한국에서 앱 안 재생기로 실제로 나온 것만 골랐다.
// 단계는 만든 사람이 적은 수준(A1~B1)이나 대본으로 잰 말 빠르기로 정했고, 그런 자료가 없는 채널은 말투와 주제를 보고 어림했다.
//   minutes 길이(분), accent 말하는 사람들의 영어(US 미국, UK 영국, CA 캐나다, AU 호주, NZ 뉴질랜드, IE 아일랜드), channelId 는 그 채널의 최근 영상을 볼 때 쓴다
//   topics 분야. 첫 번째가 화면에 보이는 이름이다. topics, accent, talk 는 영상에 따로 적힌 것이 채널의 것보다 먼저다
//   talk 사람들이 말을 주고받는 영상. ‘멈추고 먼저 말하기’에 쓴다
//   fresh 최근 영상이 곧 그 분야의 새 소식인 채널
window.TOPICS = { fit: '운동', ai: 'AI·기술 소식', dev: '개발·일', game: '게임', make: '만들기·디자인', film: '영화·드라마', music: '음악', sport: '스포츠', trip: '여행', food: '음식', people: '사람 이야기', life: '일상', know: '지식', wild: '자연·동물', money: '돈·경제', fun: '재미' };
window.VIDEOS = [
  {"level": 1, "channel": "Listening Time", "channelId": "UCdEPvAKHIY0bXJqW71mIANg", "accent": "US", "topics": ["life"], "why": "영어를 배우는 사람에게 맞춰 가족, 여행, 음악, 요리, 돈, 동물 이야기를 하나씩 천천히 들려줘요. 운동과 일 이야기도 있어요. 영어 자막이 화면에 들어 있어요.", "videos": [
    {"id": "8saZ2_ITIvY", "title": "A1 English Listening Practice - Traveling With Kids", "minutes": 12.5, "topics": ["trip", "life"]},
    {"id": "4x1whGvfT_M", "title": "A1 English Listening Practice - Are You Bored?", "minutes": 11.2},
    {"id": "VS2yAvQCaVg", "title": "A2 English Listening Practice - Unique Things in the US", "minutes": 11.1},
    {"id": "QGZPUt7MP1k", "title": "A2 English Listening Practice - Learn English With Music", "minutes": 11.9, "topics": ["music", "life"]},
    {"id": "uxbG_tFS0Jw", "title": "A1 English Listening Practice - Exercise", "minutes": 4.8, "topics": ["fit"]},
    {"id": "TiI3W66G514", "title": "A1 English Listening Practice - Learn English While Exercising", "minutes": 15.9, "topics": ["fit"]},
    {"id": "96SnY-0Ofw0", "title": "A1 English Listening Practice - Technology", "minutes": 4.6, "topics": ["ai"]},
    {"id": "v95eemWZ-4s", "title": "A1 English Listening Practice - Jobs", "minutes": 4.6, "topics": ["dev"]},
    {"id": "vvnTnvSuF6o", "title": "A1 English Listening Practice - Working from Home", "minutes": 4.7, "topics": ["dev"]},
    {"id": "qu66xCXhxy4", "title": "A2 English Listening Practice - Job Interviews", "minutes": 6.6, "topics": ["dev"]},
    {"id": "xL3jQzi7q_M", "title": "A2 English Listening Practice - Sports", "minutes": 6.0, "topics": ["sport", "fit"]},
    {"id": "jbdoyphEcsc", "title": "A1 English Listening Practice - Soccer", "minutes": 4.7, "topics": ["sport", "fit"]},
    {"id": "lVhk7UP3taY", "title": "A2 English Listening Practice - Motivation", "minutes": 5.8},
    {"id": "osfpfrKapZU", "title": "A1 English Listening Practice - Music", "minutes": 6.9, "topics": ["music"]},
    {"id": "CSj8Y_s_38c", "title": "A1 English Listening Practice - American Sports", "minutes": 7.4, "topics": ["sport"]},
    {"id": "2Yk1M6URsCU", "title": "A2 English Listening Practice - Zoo Animals", "minutes": 3.7, "topics": ["wild"]},
    {"id": "h6sAX1y35Zg", "title": "A1 English Listening Practice - Money", "minutes": 4.9, "topics": ["money"]},
    {"id": "bzjtD_nHoyo", "title": "A1 English Listening Practice - Planning a Trip to Greece", "minutes": 13.7, "topics": ["trip"]},
    {"id": "uVGV8LG3HHM", "title": "A1 English Listening Practice - Cooking", "minutes": 6.0, "topics": ["food"]},
    {"id": "Qm2TKX83S8Y", "title": "A1 English Listening Practice - My International Family", "minutes": 15.3, "topics": ["people", "life"]}
  ]},
  {"level": 1, "channel": "English Acquired", "channelId": "UCOpmAHNcgkG90V0ogA4OI4Q", "accent": "US", "topics": ["life"], "why": "키우는 개 이야기, 부모님 이야기, 차에서 잔 이야기 같은 짧은 실화를 그림과 함께 들려줘요. 농구를 누가 만들었는지, 비버가 왜 댐을 짓는지, 번개가 무엇인지도 쉬운 말로 풀어 줘요.", "videos": [
    {"id": "8DzEzHKhto0", "title": "A2 English #21- A story about my dog! (Comprehensible Input)", "minutes": 7.2, "topics": ["life", "wild"]},
    {"id": "0wGre8NjSkg", "title": "A2 Beginner English #26- Sleeping in a car! (Comprehensible Input)", "minutes": 7.8},
    {"id": "dHUVtDYzkts", "title": "A2 English #4 - George Washington (Comprehensible Input)", "minutes": 8.9},
    {"id": "sHrVc4yU_80", "title": "A2 Beginner English #27- How I Started BJJ! (Comprehensible Input)", "minutes": 16.2, "topics": ["fit", "sport"]},
    {"id": "oSrjQ1BRIW4", "title": "A1 Beginner English- AI Art #7 (Comprehensible Input)", "minutes": 12.4, "topics": ["ai"]},
    {"id": "v0FF8cr4A3E", "title": "A2 Beginner English #30- The Future of Language Learning! (Comprehensible Input)", "minutes": 12.2, "topics": ["ai"]},
    {"id": "8kJDVTxJxj4", "title": "A2 English #62- The QWERTY Keyboard (Comprehensible Input)", "minutes": 7.8, "topics": ["ai", "know"]},
    {"id": "AicPJuAUEqQ", "title": "A2 Beginner English #28- Sports on Mars?! (Comprehensible Input)", "minutes": 11.1, "topics": ["sport", "fit", "know"]},
    {"id": "zxV9350anMM", "title": "A2 English #18- Who Invented Basketball? (Comprehensible Input)", "minutes": 11.0, "topics": ["sport", "know"]},
    {"id": "OcZlyxwE3GE", "title": "A2 English #69- Beaver Dams!🦫 (Comprehensible Input)", "minutes": 10.8, "topics": ["wild"]},
    {"id": "avJfIPAHYbs", "title": "A2 Beginner English #1 - Pay Toilets in the U.S. (Comprehensible Input)", "minutes": 9.0, "topics": ["money"]},
    {"id": "B2Lzmmt5P_A", "title": "A2 English #7 - How do Trees Grow? (Comprehensible Input)", "minutes": 8.4, "topics": ["know", "wild"]},
    {"id": "GWiymOIP7r4", "title": "A1 Beginner English #51- Lightning and Thunder!🌩️ (Comprehensible Input)", "minutes": 12.1, "topics": ["know"]},
    {"id": "qzVdiaVD3-o", "title": "A2 English #57- Things My Parents Did (Comprehensible Input)", "minutes": 13.7, "topics": ["people", "life"]}
  ]},
  {"level": 1, "channel": "VOA Learning English", "talk": true, "channelId": "UCKyTokYo0nK2OA-az-sDijA", "accent": "US", "topics": ["life"], "why": "친구들과 게임하는 저녁, 영화 보러 가기, 야구장 나들이처럼 편마다 주제가 다른 5분짜리 연기 영상이에요. 대사가 짧고 쉬운 데다 영어 자막이 화면에 들어 있어요. 국립공원을 소개하는 편도 있어요.", "videos": [
    {"id": "xokbf-np33Q", "title": "Let's Learn English - Level 2 - Lesson 2: The Interview", "minutes": 5.0},
    {"id": "OR0d7fb_Ls0", "title": "Let's Learn English Level 2 Lesson 4: Run Away With the Circus!", "minutes": 5.2},
    {"id": "yJ5fpEFx6j8", "title": "Let's Learn English Level 2 Lesson 5: Greatest Vacation of All Time", "minutes": 5.0, "topics": ["trip", "life"]},
    {"id": "8aa3uD1Ywjc", "title": "Let's Learn English Level 2 Lesson 9: Pets Are Family, Too!", "minutes": 5.0, "topics": ["life", "wild"]},
    {"id": "rSW3D0sO5AQ", "title": "Let's Learn English Lesson 6 - Where Is the Gym?", "minutes": 7.4, "topics": ["fit", "life"]},
    {"id": "-e3XRPYy-ig", "title": "Let's Learn English Level 2 Lesson 19: Movie Night", "minutes": 5.0, "topics": ["film"]},
    {"id": "V_b9YReldOk", "title": "Let's Learn English Level 2 Lesson 23: Rock Star", "minutes": 5.0, "topics": ["music"]},
    {"id": "xfMnWypEufs", "title": "Let's Learn English Lesson 31 Take Me Out to the Ball Game", "minutes": 5.0, "topics": ["sport"]},
    {"id": "4XaAE5NRHVM", "title": "Let's Learn English - Level 2 - Lesson 1: Budget Cuts", "minutes": 5.0, "topics": ["money"]},
    {"id": "O08F0xp1UGk", "title": "Let's Learn English Level 2 Lesson 10: Visit to Peru", "minutes": 5.0, "topics": ["trip"]},
    {"id": "sBEY45lHq8E", "title": "Death Valley National Park", "minutes": 9.9, "topics": ["trip", "wild"], "talk": false},
    {"id": "WoJVDTaQQ5A", "title": "Let's Learn English Level 2 Lesson 8", "minutes": 5.0, "topics": ["food"]},
    {"id": "5xdLrGkmbcg", "title": "Let's Learn English Level 2 Lesson 6: Will It Float?", "minutes": 5.0, "topics": ["know"]},
    {"id": "x2SQcTFvVzw", "title": "Let's Learn English Lesson 26: This Game Is Fun!", "minutes": 5.0, "topics": ["game"]}
  ]},
  {"level": 1, "channel": "Easy Stories in English", "channelId": "UCCoLYcsDxFjnFPYF057l-7w", "accent": "UK", "topics": ["fun"], "why": "옛이야기와 웃긴 이야기를 쉬운 영어로 들려줘요. 어려운 낱말은 먼저 풀어 줘요. 영국 영어예요.", "videos": [
    {"id": "lf-RKTnw378", "title": "The Kind-Hearted Pea (Beginner) - Easy Stories in English", "minutes": 15.8},
    {"id": "PToFTa8B8II", "title": "How the Moon Became Beautiful - Easy Stories in English", "minutes": 16.8},
    {"id": "0qXdKzeUmEs", "title": "Think Fast! (Beginner) - Easy Stories in English", "minutes": 19.8},
    {"id": "llH_prsY9aA", "title": "The Demon Cats - Easy Stories in English", "minutes": 20.2},
    {"id": "tx_cRD99FKQ", "title": "The Pancake Man (Beginner) - Listening Practice - Easy Stories in English", "minutes": 17.5}
  ]},
  {"level": 1, "channel": "Dreaming English", "channelId": "UCqeniW_q7WE5FopfIVxeiwg", "accent": "US", "topics": ["life"], "why": "요리, 산책, 그림 그리기를 보여 주며 쉽게 말해요. 한국 과자를 먹어 보는 편도 있어요.", "videos": [
    {"id": "G9tWFKTARVE", "title": "The Airport 🛩️ - Learn English - Beginner level - el aeropuerto - Aprende inglés", "minutes": 13.2, "topics": ["trip", "life"]},
    {"id": "3r9iNrSz6SM", "title": "Making Gnocchi 🍝- Italian potato pasta | Beginner level English", "minutes": 10.6, "topics": ["food", "life"]},
    {"id": "_6NKtyPkkC0", "title": "Filling the squirrel feeder 🐿️ | Learn English - Beginner level | Llenar el alimentador de ardilla", "minutes": 16.7, "topics": ["wild", "life"]},
    {"id": "rJ7IEK-SOB0", "title": "Learn English from nature  - Nature walk in Walden Woods 🌳🌳🌳 |  - Beginner/Intermediate Level", "minutes": 13.6, "topics": ["wild", "life"]},
    {"id": "ZQ7oowheKh0", "title": "Trying Korean Snacks 🥨🍪🍿 - Learn English with food 🇰🇷", "minutes": 17.3, "topics": ["food", "fun"]},
    {"id": "kWi4j4tzH8c", "title": "Learn English with Art - Joy of Painting 🎨 - Learn English while painting | Beginning Level English", "minutes": 12.0, "topics": ["make"]}
  ]},
  {"level": 1, "channel": "Sprout English", "channelId": "UCAmMgiuuev8fTW5TfCt4hyg", "accent": "US", "topics": ["film", "fun", "wild"], "why": "선생님들이 소품과 몸짓을 섞어 짧은 이야기를 연기해요. 농장의 동물을 만나고, 이상한 냄새가 어디서 나는지 찾아다녀요.", "videos": [
    {"id": "nUKS5VdEhBo", "title": "Easy English Movie: What is that Smell!? Comprehensible Input", "minutes": 4.8},
    {"id": "4Mhlj_wFDUo", "title": "Learn English with Farm Animals 🐷🐰 Comprehensible Input (beginner friendly)", "minutes": 15.0, "topics": ["wild"], "accent": "UK"},
    {"id": "Dx3HMURd9Xo", "title": "EASY ENGLISH story: American woman tries to find the right pants 👖", "minutes": 11.6, "topics": ["fun"]}
  ]},
  {"level": 1, "channel": "Comprehensible British English", "channelId": "UCUfmOhWev3odXGgWOsyH_yQ", "accent": "UK", "topics": ["food"], "why": "영국 사람이 영국식 아침을 만들고, 이삿짐을 푸는 게임을 하면서 물건 이름을 천천히 말해요. 눈앞의 물건을 보며 들을 수 있어서 뜻을 짐작하기 쉬워요.", "videos": [
    {"id": "lRxNpROWUz0", "title": "Beginner English - Cooking a Full English Breakfast 🍳🥓 (Comprehensible Input)", "minutes": 11.1},
    {"id": "HxlxU-5TCrE", "title": "Beginner English - Unpacking #1 🎮 Bedroom Pt. 1 (Comprehensible Input)", "minutes": 12.2, "topics": ["game"]}
  ]},
  {"level": 2, "channel": "BBC Learning English", "channelId": "UCHaHD477h-FeBbVh9Sh7syA", "accent": "UK", "topics": ["life", "know"], "why": "두 사람이 한 가지 주제로 6분쯤 이야기하며 어려운 낱말을 풀어 줘요. 게임, 영화, 음악, 돈, 어린 시절, AI 뉴스, 회사에서 쓰는 영어까지 주제가 많고, 소리만 나오는 편도 있어요. 영국 영어예요.", "videos": [
    {"id": "f2FlKi3GNvQ", "title": "Ghosting hurts so much! ⏲️ 6 Minute English", "minutes": 6.2},
    {"id": "q_97OvHN0jQ", "title": "The psychology of gift giving ⏲️ 6 Minute English", "minutes": 6.4},
    {"id": "vq2x7k_nofw", "title": "Exercise for the lazy ⏲️ 6 Minute English", "minutes": 6.3, "topics": ["fit"]},
    {"id": "7F1iJZr-p4E", "title": "Are you drinking enough water? ⏲️ 6 Minute English", "minutes": 6.2, "topics": ["fit", "life"]},
    {"id": "R3oVOu-sxHE", "title": "Talking about exercise: 💪⚽️🏊‍♂️ Real Easy English", "minutes": 5.3, "topics": ["fit"]},
    {"id": "f_MUzfzI4RM", "title": "Humans could lose control of AI systems, AI boss says | BBC Learning English from the News", "minutes": 8.1, "topics": ["ai"]},
    {"id": "zl0dwwKhmuM", "title": "AI hacking other companies by itself, causing security fears 💻: Learn about the news in English 🗞️", "minutes": 8.3, "topics": ["ai"]},
    {"id": "tHZRXN_pVi8", "title": "Can AI have a mind of its own? ⏲️ 6 Minute English", "minutes": 6.3, "topics": ["ai"]},
    {"id": "DxR2waii1Ck", "title": "Should we fear chatbots? ⏲️ 6 Minute English", "minutes": 6.3, "topics": ["ai"]},
    {"id": "_zmMl7T8164", "title": "Can AI solve crime? ⏲️ 6 Minute English", "minutes": 6.3, "topics": ["ai"]},
    {"id": "MXCrPmVuXjs", "title": "Would you like a robot companion? ⏲️ 6 Minute English", "minutes": 6.3, "topics": ["ai"]},
    {"id": "4QUI7eFm1ss", "title": "AI critic wins Nobel Prize… for AI: BBC Learning English from the News", "minutes": 8.1, "topics": ["ai"]},
    {"id": "m2UD0-IC7iY", "title": "Meetings: Office English episode 2", "minutes": 10.4, "topics": ["dev"]},
    {"id": "O6h8qq5rBi0", "title": "Talking about the office 💻👨‍💼🖇 Real Easy English", "minutes": 5.3, "topics": ["dev"]},
    {"id": "TL61VKkme14", "title": "Talking about meetings 🗓️🤝👔 Real Easy English", "minutes": 5.8, "topics": ["dev"]},
    {"id": "o295dPuPNGo", "title": "Dealing with mistakes: Office English episode 5", "minutes": 10.8, "topics": ["dev"]},
    {"id": "qHWtJtRSYjc", "title": "Talking about jobs 📈  👩‍🔬 💷 Real Easy English", "minutes": 5.8, "topics": ["dev"]},
    {"id": "V2eW5jGQe8I", "title": "Are you unhappy at work? ⏲️ 6 Minute English", "minutes": 6.2, "topics": ["dev"]},
    {"id": "s1HxJVusR2w", "title": "What is the future of work? ⏲️ 6 Minute English", "minutes": 6.4, "topics": ["dev"]},
    {"id": "RS4MrptnnP8", "title": "Tech that refuses to die ⏲️ 6 Minute English", "minutes": 6.3, "topics": ["dev"]},
    {"id": "tyvMjvvrq74", "title": "Artificial Intelligence - what can and can't it do? 6 Minute English", "minutes": 6.2, "topics": ["ai"]},
    {"id": "KB4Mn5XHdMc", "title": "Call centres: Are you talking to AI? ⏲️ 6 Minute English", "minutes": 6.2, "topics": ["ai"]},
    {"id": "0R9NLQM4ZKA", "title": "Training artificial intelligence - 6 Minute English", "minutes": 6.6, "topics": ["ai"]},
    {"id": "SC_opiKLohg", "title": "Sharing the road with driverless cars ⏲️ 6 Minute English", "minutes": 6.3, "topics": ["ai"]},
    {"id": "TejfD82oLfU", "title": "Are computers always right? 6 Minute English", "minutes": 6.2, "topics": ["ai", "dev"]},
    {"id": "6eBEGgGegOE", "title": "Hackers make freezers heat to 50C | BBC Learning English from the News", "minutes": 7.8, "topics": ["dev", "ai"]},
    {"id": "_1QRJgA-IoM", "title": "Exam cheating with AI: BBC News Review", "minutes": 6.5, "topics": ["ai"]},
    {"id": "0sC1t5Enq78", "title": "Hidden camera and AI used to cheat in an exam in South Korea | Learning English from the News", "minutes": 7.7, "topics": ["ai"]},
    {"id": "uoujHpVJSe8", "title": "Talking to machines - 6 Minute English", "minutes": 6.3, "topics": ["ai"]},
    {"id": "DsQMLrPdLf8", "title": "Why sitting is bad for health ⏲️ 6 Minute English", "minutes": 6.4, "topics": ["fit"]},
    {"id": "Af4kqQ8hdhE", "title": "Weight loss drugs ⏲️ 6 Minute English", "minutes": 6.3, "topics": ["fit"]},
    {"id": "iKzpnVWdZ70", "title": "Are you getting enough exercise? 6 Minute English", "minutes": 6.2, "topics": ["fit"]},
    {"id": "cFWx_6GT2rU", "title": "Can running help you live longer?: BBC News Review", "minutes": 10.1, "topics": ["fit"]},
    {"id": "eRqYUTA5JJo", "title": "Exercise helps the brain: BBC News Review", "minutes": 9.0, "topics": ["fit"]},
    {"id": "OTwexuyafvw", "title": "7,000 steps can reduce risk of depression: BBC Learning English from the News", "minutes": 8.2, "topics": ["fit"]},
    {"id": "pjFlVc-EDzc", "title": "What should you eat for a better night’s sleep? ⏲️ 6 Minute English", "minutes": 6.5, "topics": ["fit", "food"]},
    {"id": "k188_aGDklQ", "title": "Work emails: Office English episode 1", "minutes": 13.0, "topics": ["dev"]},
    {"id": "7sDcsE_HsDw", "title": "Chasing people: Office English episode 3", "minutes": 12.1, "topics": ["dev"]},
    {"id": "umVkjRE73sE", "title": "Calls and instant messages: Office English episode 4", "minutes": 11.4, "topics": ["dev"]},
    {"id": "5bCNKLaSmww", "title": "Negotiating: Office English episode 9", "minutes": 9.9, "topics": ["dev"]},
    {"id": "VFA53-P4yPo", "title": "Tips for feeling confident in job interviews 🤝 | Improve your listening with Real Easy English", "minutes": 6.4, "topics": ["dev"]},
    {"id": "BSABmr8hX7s", "title": "Talking about films 🎬🍿 Real Easy English", "minutes": 5.7, "topics": ["film"]},
    {"id": "X5YjfOKBffU", "title": "Songwriting - 6 Minute English", "minutes": 6.3, "topics": ["music"]},
    {"id": "4KcXgXgSxDI", "title": "Becoming a musician ⏲️ 6 Minute English", "minutes": 6.5, "topics": ["music"]},
    {"id": "Mqnlb_yj3bY", "title": "Why do people like sad music? 6 Minute English", "minutes": 6.5, "topics": ["music", "know"]},
    {"id": "MSJMJxd1udk", "title": "How do footballers cope with high-pressure scenarios? ⏲️ 6 Minute English", "minutes": 6.2, "topics": ["sport"]},
    {"id": "wr-v6RJ594s", "title": "Have you ever seen a whale? ⏲️ 6 Minute English", "minutes": 6.2, "topics": ["wild"]},
    {"id": "FKwmUNffu7M", "title": "Why are prices going up? 6 Minute English", "minutes": 6.3, "topics": ["money"]},
    {"id": "fUGRyWAyAPA", "title": "💻📦🤩 Do you shop online often? | Improve your listening with Real Easy English", "minutes": 7.5, "topics": ["money", "life"]},
    {"id": "O43nLSRMqHU", "title": "Hello and welcome! The London to Edinburgh Challenge: Episode 1", "minutes": 6.6, "topics": ["trip", "fun"]},
    {"id": "qnLaRJ3rZMk", "title": "Bus, train, or bike? The London to Edinburgh Challenge: Episode 2", "minutes": 8.1, "topics": ["trip", "fun"]},
    {"id": "ChYnYM0txRk", "title": "Do you like spicy food? 🌶️🥵 Improve your listening with Real Easy English", "minutes": 5.7, "topics": ["food"]},
    {"id": "AhgRjqgrgkk", "title": "The loneliest man in history - 6 Minute English", "minutes": 6.2, "topics": ["know", "people"]},
    {"id": "DJSvLo9dA9U", "title": "Did a civilisation exist on Earth before humans? ⏲️ 6 Minute English", "minutes": 6.2, "topics": ["know"]},
    {"id": "Fez57g8jMNM", "title": "Why laughter is the best medicine - 6 Minute English", "minutes": 6.3, "topics": ["fun", "know"]},
    {"id": "oGEa-b4sn2Q", "title": "Talking about games 🎲♟️🃏 Real Easy English", "minutes": 5.7, "topics": ["game"]},
    {"id": "gfnyMyCZjqA", "title": "Is gaming a sport? 6 Minute English", "minutes": 6.2, "topics": ["game", "sport"]},
    {"id": "ObuDxIh89V8", "title": "Making old things last longer - 6 Minute English", "minutes": 6.2, "topics": ["make", "life"]},
    {"id": "yHNOHXFbP78", "title": "Talking about your childhood 🧒🧸👶 Real Easy English", "minutes": 5.9, "topics": ["people", "life"]}
  ]},
  {"level": 2, "channel": "Mister Rogers’ Neighborhood", "talk": true, "channelId": "UCQr37RLNViAkEwli9WiaUug", "accent": "US", "topics": ["life", "know"], "why": "오래 사랑받은 미국 방송이에요. 요리사, 운동선수, 전동 휠체어를 타는 소년, 말을 알아듣는 고릴라를 만나 차분하게 이야기해요. 책, 아이스크림, 지우개를 만드는 공장도 보여 줘요.", "videos": [
    {"id": "NellnDJapZM", "title": "Cooking with Julia Child | Mister Rogers' Neighborhood", "minutes": 12.2, "topics": ["food", "life"]},
    {"id": "oM5aDl3KkhY", "title": "Making Custard at B. Smith's Restaurant | Mister Rogers' Neighborhood", "minutes": 8.9, "topics": ["food", "life"]},
    {"id": "bEJykvnD04o", "title": "Ice Skating with Olympian Peggy Fleming | Mister Rogers' Neighborhood", "minutes": 10.7, "topics": ["sport", "fit", "life"]},
    {"id": "oCZREKGH8Hs", "title": "How People Make Blankets | Mister Rogers' Neighborhood", "minutes": 6.0, "topics": ["make", "know", "life"]},
    {"id": "CLTbT6-Aqqg", "title": "Behind the Scenes of Mister Rogers' Neighborhood with Mr. McFeely", "minutes": 6.7, "topics": ["film"], "talk": false},
    {"id": "TCO23p23cU4", "title": "Playing Basketball with Suzie McConnell | Mister Rogers' Neighborhood", "minutes": 6.7, "topics": ["sport"]},
    {"id": "U_cXuFACiHc", "title": "Learning How to Play Soccer | Mister Rogers’ Neighborhood", "minutes": 7.4, "topics": ["sport"]},
    {"id": "dNA_GyeXMwU", "title": "A Visit with Koko the Gorilla | Mister Rogers' Neighborhood", "minutes": 11.9, "topics": ["wild"]},
    {"id": "iTpJLmooPXg", "title": "Snorkeling with Sylvia Earle | Mister Rogers' Neighborhood", "minutes": 11.3, "topics": ["wild"]},
    {"id": "sWWLiD_rxz0", "title": "How People Make Ice Cream | Mister Rogers' Neighborhood", "minutes": 4.8, "topics": ["food", "make"], "talk": false},
    {"id": "SvOf6if6rOI", "title": "Bill Nye Teaches A Science Experiment | Mister Rogers' Neighborhood", "minutes": 6.2, "topics": ["know"]},
    {"id": "ILNdFbY0Eqk", "title": "How People Make Erasers | Mister Rogers' Neighborhood", "minutes": 4.9, "topics": ["make", "know"], "talk": false},
    {"id": "iXAZZl9Pzvg", "title": "How People Make Books | Mister Roger's Neighborhood", "minutes": 7.2, "topics": ["make"]},
    {"id": "b3B4NdwpIuc", "title": "A Visit with Jeff Erlanger | Mister Rogers' Neighborhood", "minutes": 7.9, "topics": ["people"]}
  ]},
  {"level": 2, "channel": "EnglishSponge", "channelId": "UCn9osWKS6h4jVctxWElQvXg", "accent": "UK", "topics": ["trip"], "why": "영국의 거리와 가게, 클라이밍장을 다니며 그곳에서 쓰는 말과 영국 사람들의 습관을 알려 줘요. 미국 사람이 영국 시민권 시험 문제를 푸는 편도 있어요. 영국 영어예요.", "videos": [
    {"id": "P7VkhP8sq9Q", "title": "Learn Real-Life British English - Bicester Village! | Comprehensible Input B1", "minutes": 16.4},
    {"id": "rQ4KHuh5DCI", "title": "Learn Real-Life British English - Banbury!! | Comprehensible Input B1", "minutes": 15.9},
    {"id": "dzppwIs8Th8", "title": "5 Ways To Make A British Person Angry | INTERMEDIATE ENGLISH B1 | Comprehensible Input", "minutes": 11.6},
    {"id": "KFzbDIoc7Fw", "title": "British Man Answers Most Googled Questions About Brits 🇬🇧 | Comprehensible Input B1 Intermediate", "minutes": 14.0},
    {"id": "RAiUv6HZEgE", "title": "Learn Real-Life British English - In The Climbing Gym! | Comprehensible Input B1", "minutes": 12.8, "topics": ["sport", "fit"]},
    {"id": "DqYz3QTro_w", "title": "Should Zoos Still Exist? | British English B1 Comprehensible Input", "minutes": 18.2, "topics": ["wild"]},
    {"id": "EiiYVIQiOlo", "title": "How To Confuse A British Person | Learn English With Comprehensible Input B1 Intermediate", "minutes": 9.9, "topics": ["fun"]},
    {"id": "SqVt2P9i5rs", "title": "Dumb American Attempts The Life In The UK Test (EP.1)", "minutes": 22.4, "topics": ["fun", "know"]}
  ]},
  {"level": 2, "channel": "Speak English With Vanessa", "channelId": "UCxJGMJbjokfnr2-s4_RXPxQ", "accent": "US", "topics": ["life", "food"], "why": "장보기, 커피 주문, 아침 준비처럼 자주 겪는 상황을 보여 주며 말해요. 영화 이야기를 영어로 하는 법과 영어 공부에 좋은 노래도 알려 줘요.", "videos": [
    {"id": "ijQDxwUGIOg", "title": "Grocery Store Vocabulary: shop in English", "minutes": 15.9},
    {"id": "5H9N9E0F-IM", "title": "Order COFFEE in English: Daily Life English", "minutes": 20.8},
    {"id": "N_hNCnh1dxs", "title": "My Morning Routine: English Vocabulary Lesson", "minutes": 18.1},
    {"id": "yWJhZkRxLCs", "title": "Going to a Restaurant in English: Travel English", "minutes": 7.2},
    {"id": "ypvzI5kbHl4", "title": "THINK and SPEAK in English: technology", "minutes": 14.6, "topics": ["ai"]},
    {"id": "D786BdFfOI0", "title": "How to Talk About Movies and TV Shows in English", "minutes": 19.5, "topics": ["film"]},
    {"id": "1ebSUtMoYPw", "title": "11 Songs for English Fluency [Learn English With Music]", "minutes": 13.5, "topics": ["music"]}
  ]},
  {"level": 2, "channel": "Learn English with Bob the Canadian", "channelId": "UCZJJTxA36ZPNTJ1WFIByaeA", "accent": "CA", "topics": ["trip"], "why": "공항, 호텔, 헬스장, 영화관, 자기 꽃 농장을 돌아다니며 보이는 것을 쉬운 말로 설명해요. 물건값 맞히기와 농담, 회사에서 쓰는 말도 있어요.", "videos": [
    {"id": "43xsHPFMMOU", "title": "Let's Learn English at the Airport! ✈️👨‍✈️🛩️", "minutes": 10.5},
    {"id": "MYX7RVOf3Yc", "title": "Let's Learn English at a Hotel! | An English Travel Lesson with Subtitles", "minutes": 12.7},
    {"id": "HQUW4T0w2zY", "title": "Let's Learn English at the Shopping Mall! It's Time for A Field Trip! 👔👟👗", "minutes": 11.5},
    {"id": "8vuzfcVel6I", "title": "Let's Learn English at the Gym! 🏋🏽🏃💪", "minutes": 7.7, "topics": ["fit"]},
    {"id": "Qsyr7YTss4s", "title": "Let's Learn English! Topic: Big Tech! 🖥️👩‍💻🤖 (Lesson Only)", "minutes": 22.6, "topics": ["ai"]},
    {"id": "FzOpWjhktdw", "title": "The Future of Learning English", "minutes": 6.1, "topics": ["ai"]},
    {"id": "w4QgIzb9zxs", "title": "Learning English is a Lot Like Exercising!", "minutes": 7.2, "topics": ["fit"]},
    {"id": "D3eDj_OAT2I", "title": "Let's Learn English! Topic: Fitness Snacks and Drinks! 🧃⚡🍫 (Lesson Only)", "minutes": 23.7, "topics": ["fit", "food"]},
    {"id": "_N-kluNgr90", "title": "Learn How To Talk About Smartphones In English", "minutes": 7.2, "topics": ["ai"]},
    {"id": "ZrQJaLemaoE", "title": "12 Phrasal Verbs You Can Use At Work: An English Lesson", "minutes": 8.3, "topics": ["dev"]},
    {"id": "4zXys7i8Zrc", "title": "Learn English Small Talk to use at Work and with Friends, Family and Strangers", "minutes": 8.9, "topics": ["dev", "life"]},
    {"id": "Tie9Rpqkooc", "title": "English Office and Job Vocabulary! Let's Learn English! 🏢💻 A Free English Class!", "minutes": 15.0, "topics": ["dev"]},
    {"id": "MqvCqskYor8", "title": "Let's Learn English at a Movie Theatre! 🍿📽️🎞️", "minutes": 9.4, "topics": ["film"]},
    {"id": "4TDgJ3flDiY", "title": "Learn English through the Music of the Beatles and the Movie Yesterday", "minutes": 9.0, "topics": ["music", "film"]},
    {"id": "I7a1jtIBOZg", "title": "Let's Learn English! Topic: Guess the Price! Part 1 🧣👜🔨🪚 (Lesson Only)", "minutes": 10.9, "topics": ["money", "fun"]},
    {"id": "a154jxI_Gck", "title": "If You Can Understand These Two Jokes Your English Level Is Amazing! 🤪🤣😆", "minutes": 6.7, "topics": ["fun"]},
    {"id": "pDbSIZWOUsU", "title": "Learn English on the Flower Farm! English Video with Subtitles", "minutes": 7.2, "topics": ["people", "life"]}
  ]},
  {"level": 2, "channel": "Everyday Australian English with Lauren", "channelId": "UCdHLQk4UPWXIs78akuZCM-A", "accent": "AU", "topics": ["film"], "why": "호주 사람 로런이 동물원, 시장, 테니스장에 가서 보이는 것을 쉬운 말로 이야기해요. 영어 자막이 화면에 들어 있어요. 호주 영어예요.", "videos": [
    {"id": "O-g37UkDq70", "title": "Talking about movies in English | English Listening Practice", "minutes": 14.2},
    {"id": "2PkQrzYF24Q", "title": "English Listening Practice | Visiting the Australian Open tennis in Melbourne (phrasal verbs)", "minutes": 12.9, "topics": ["sport", "trip"]},
    {"id": "VQJhJwFWkxU", "title": "Visit an Australian zoo with me | English Listening Practice Vlog", "minutes": 17.5, "topics": ["wild", "trip"]},
    {"id": "F6bg0eXgA4s", "title": "English Listening Practice | Travelling to markets, lakes and mountains in New Zealand vlog", "minutes": 14.9, "topics": ["trip"]},
    {"id": "XfruQn1kxhI", "title": "Shopping at an Asian Supermarket in Australia | English Listening Practice", "minutes": 16.4, "topics": ["food"]}
  ]},
  {"level": 2, "channel": "SciShow Kids", "channelId": "UCRFIPG2u1DxKLNuE3y2SjHA", "accent": "US", "topics": ["wild", "know"], "why": "아이들에게 동물과 과학을 알려 주는 영상이에요. 쉬운 말과 그림으로 또박또박 설명해요.", "videos": [
    {"id": "GSmBYqmz4Y4", "title": "Blue Whales: The Biggest Animal EVER! | SciShow Kids", "minutes": 5.8},
    {"id": "eQuW8G2QV_Q", "title": "Sink or Float?", "minutes": 5.8, "topics": ["know"]}
  ]},
  {"level": 2, "channel": "Jayden Lamb", "channelId": "UCwLuIUlf4OZojXhkoFf-ldA", "accent": "US", "topics": ["money"], "why": "미국 가게에서 10달러로 무엇을 살 수 있는지, 집에서 무언가를 지을 때 어떤 도구를 쓰는지 하나씩 보여 줘요. 물건을 보며 들을 수 있어서 뜻을 짐작하기 쉬워요.", "videos": [
    {"id": "f8E7L8r6Rfk", "title": "What Can You Buy With $10 In The USA?? 🇺🇸 (English Comprehensible Input)", "minutes": 19.8},
    {"id": "WjZbroHBz7Y", "title": "Learn ENGLISH Naturally While Building! (Comprehensible Input)", "minutes": 21.4, "topics": ["make"]}
  ]},
  {"level": 2, "channel": "English by Jay - Sprout", "channelId": "UCXtj403nEjWU073xESSMi9w", "accent": "UK", "topics": ["money"], "why": "영국 사람 제이가 서울을 걸으며 보이는 것을 쉬운 말로 이야기해요. 영국 사람들이 돈을 가리킬 때 쓰는 재미있는 속어도 알려 줘요.", "videos": [
    {"id": "cjJLqjjuOs4", "title": "Can You Understand British Money Slang? 🇬🇧", "minutes": 9.6},
    {"id": "MoqN5rZTOB8", "title": "Learn English in Seoul | Comprehensible Input Vlog", "minutes": 12.3, "topics": ["trip"]}
  ]},
  {"level": 2, "channel": "English at Ease", "talk": true, "channelId": "UCnwAQwNnFeOnodbR-IH6x5w", "accent": "US", "topics": ["game", "fun"], "why": "부부가 둘 중 하나만 고르는 질문 놀이를 하고, 어떻게 만났는지도 들려줘요. 일부러 천천히 쉽게 말해서 따라가기 편해요.", "videos": [
    {"id": "St7vItgsJUY", "title": "Easy English Podcast | Learn English Playing Would You Rather?!", "minutes": 10.9},
    {"id": "nZ4vAEvjxwQ", "title": "Easy English Story: How I Met My Wife! Comprehensible Input", "minutes": 13.1, "topics": ["people", "life"]}
  ]},
  {"level": 3, "channel": "Hybrid Calisthenics", "channelId": "UCeJFgNahi--FKs0oJyeRDEw", "accent": "US", "topics": ["fit"], "why": "팔 굽혀 펴기와 턱걸이 같은 맨몸 운동을 편한 말로 설명해요.", "videos": [
    {"id": "zkU6Ok44_CI", "title": "You CAN do pushups, my friend! (2022 Version)", "minutes": 10.7},
    {"id": "fO3dKSQayfg", "title": "You CAN do pullups, my friend!", "minutes": 6.4},
    {"id": "li6KnvJGvf0", "title": "workout advice for busy people", "minutes": 13.5},
    {"id": "Z-IwSbV8J8Q", "title": "I did 492 pushups a day for YEARS (here's why I stopped)", "minutes": 12.9},
    {"id": "BBSkdTaEEQs", "title": "How to Do More Pushups", "minutes": 9.5},
    {"id": "Zcs9XKRLEeM", "title": "How to Do More Pullups", "minutes": 9.9},
    {"id": "VVyEjBHiZOo", "title": "The mindset that makes \"getting fit\" MUCH easier", "minutes": 10.7},
    {"id": "Jdo3M-zD_Qw", "title": "Why You Keep Quitting (And The Simple Fix)", "minutes": 12.1}
  ]},
  {"level": 3, "channel": "Dad, how do I?", "channelId": "UCNepEAWZH0TBu7dkxIbluDw", "accent": "US", "topics": ["life"], "why": "변기 뚫기, 넥타이 매기, 텐트 치기, 돈 다루기처럼 살면서 필요한 일을 아버지가 차근차근 알려 줘요.", "videos": [
    {"id": "BsPDMKmZ6hU", "title": "How to Unclog a Toilet FAST", "minutes": 6.1},
    {"id": "G0kC4shCBpI", "title": "How to Put up a Basic Camping Tent", "minutes": 19.9},
    {"id": "jRX3GoZasBU", "title": "Dad Teaches How to Tie a Tie & Wear a Suit", "minutes": 8.3},
    {"id": "tR9xRNBmAYA", "title": "Dad's Go-To Peanut Butter Cookies | You Need This Recipe", "minutes": 10.8},
    {"id": "BOzjyjx9jJ8", "title": "How to Handle Your Money", "minutes": 7.8, "topics": ["money", "life"]}
  ]},
  {"level": 3, "channel": "Practical Engineering", "channelId": "UCMOqf8ab-42UUQIdVoKwjlQ", "accent": "US", "topics": ["know"], "why": "탑, 폭포, 맨홀 속에 숨은 공학을 또박또박 설명해요. 전문 낱말이 조금 나와요.", "videos": [
    {"id": "0kQXOTcEB_E", "title": "Why Are Beach Holes So Deadly?", "minutes": 16.2},
    {"id": "0ZhHoyqQEhA", "title": "How Engineers Straightened the Leaning Tower of Pisa", "minutes": 13.3},
    {"id": "7mdvEtmo1pM", "title": "The Hidden Engineering of Niagara Falls", "minutes": 15.7},
    {"id": "1ztGpGjO60o", "title": "What’s Inside a Manhole?", "minutes": 13.2}
  ]},
  {"level": 3, "channel": "Townsends", "channelId": "UCxr2d4As312LulcajAkKJYw", "accent": "US", "topics": ["food"], "why": "수백 년 전 요리를 만들어 보며 그때 이야기를 들려줘요.", "videos": [
    {"id": "RPfORR5ffuY", "title": "Fried Chicken From 1736 - Comfort Food Origins - 18th Century Cooking", "minutes": 8.0},
    {"id": "Y0LLBZ8Z0qM", "title": "Ancient Bread: Simple 350 Year Old Recipe", "minutes": 13.1},
    {"id": "heA5y8cbbZU", "title": "Tea: The Drink That Started A Revolution", "minutes": 16.6},
    {"id": "3_BgYMl-nTY", "title": "Chicken Soup From 1759", "minutes": 9.3},
    {"id": "cNhSlyXB7PE", "title": "The Working Man's Breakfast", "minutes": 9.4, "topics": ["food", "know"]}
  ]},
  {"level": 3, "channel": "Matt D'Avella", "channelId": "UCJ24N4O0bP7LGLBDvye7oCA", "accent": "US", "topics": ["life"], "why": "설탕 끊기, 새벽 5시에 일어나기 같은 30일 실험을 해 보고 이야기해요. 물건을 거의 안 두고 사는 하루도 보여 줘요.", "videos": [
    {"id": "Ufm0yPA-kWc", "title": "I quit sugar for 30 days", "minutes": 11.0},
    {"id": "4fsgqnat758", "title": "I woke up at 5am for 30 days", "minutes": 9.4},
    {"id": "C7G1pWYVtBg", "title": "I used a dumb phone for 30 days", "minutes": 10.9},
    {"id": "e3tXybpViHY", "title": "I ran 1 mile every day for 30 days", "minutes": 15.5, "topics": ["fit"]},
    {"id": "tG2GJZcBKOE", "title": "A Day in the Life of a Minimalist", "minutes": 7.5}
  ]},
  {"level": 3, "channel": "Strength Side", "channelId": "UC9BNGVGr_lvbn3d23ckuVOA", "accent": "US", "topics": ["fit"], "why": "맨몸 운동과 유연성 운동을 직접 해 보고, 몸이 어떻게 달라지는지 쉬운 말로 이야기해요.", "videos": [
    {"id": "8CNOYzJIVe0", "title": "If you're 20 something... Do This. From a 40 yr old.", "minutes": 8.0},
    {"id": "1Yd2cVBRrPo", "title": "How going from 0 to 10 Pull-ups changes your life.", "minutes": 7.2},
    {"id": "IVKxQpO4A_A", "title": "Life Changing 30-Day Mobility Challenge (crazy simple)", "minutes": 8.1},
    {"id": "nmSq0I08ddA", "title": "It's Boring...But Crawling Transforms your Physique (simple challenge)", "minutes": 5.6},
    {"id": "zTOAz-BeRQE", "title": "What 100 Squats Every Other Day Does to the Body (simple)", "minutes": 5.4},
    {"id": "QFueqUWt7ys", "title": "If I Had to Start Mobility Over... Here's what I'd do (simple plan)", "minutes": 8.1}
  ]},
  {"level": 3, "channel": "K Boges", "channelId": "UCUkyyRJdVdXFmBuxPLFYmPw", "accent": "US", "topics": ["fit"], "why": "맨몸 운동을 오래 해 온 사람이 운동하는 법과 먹는 법을 짧고 차분하게 말해요.", "videos": [
    {"id": "yDhKU_z2t3Q", "title": "The Most Powerful Exercise You Are Probably Not Doing", "minutes": 4.2},
    {"id": "guG1LT7ejDU", "title": "The Benefits of High Rep Body weight Squats (My set of 525)", "minutes": 5.7},
    {"id": "SferHr4HE4Y", "title": "Nutrition Principles for Getting Lean and Muscular", "minutes": 3.9},
    {"id": "5zZ3ROPsRRo", "title": "Training For Strength And Size!", "minutes": 9.7}
  ]},
  {"level": 3, "channel": "Bob & Brad", "talk": true, "channelId": "UCmTe0LsfEbpkDpgrxKAWbRA", "accent": "US", "topics": ["fit"], "why": "물리 치료사들이 운동 자세와 통증 이야기를 주고받으며 설명해요.", "videos": [
    {"id": "Mmcsjbhrjyo", "title": "Push Ups?? I Hated Them Until I Started Doing Them Like This!", "minutes": 12.0},
    {"id": "erUED4fgrRU", "title": "You’re Walking Wrong! 5 Common Mistakes", "minutes": 9.3},
    {"id": "bCt6Y6Ddijk", "title": "Is Running Bad for Your Bone Density?", "minutes": 4.9},
    {"id": "vCwn1aHDsAE", "title": "5 Bodyweight Exercises That Can Change Your Body", "minutes": 7.5},
    {"id": "1q8vNcz6-Uo", "title": "PUSHUPS! 58 Year Old Who Hated Pushups, Does Maximal Pushup Test On His Birthday!", "minutes": 7.0},
    {"id": "fPeEzEhUs-U", "title": "Pushups For The Beginner or The Weak. You Can Do It!", "minutes": 8.6}
  ]},
  {"level": 3, "channel": "PBS NewsHour", "talk": true, "channelId": "UC6ZFN9Tx6xh-skXCuRHCDpQ", "accent": "US", "topics": ["ai"], "why": "미국 공영 방송 뉴스예요. 진행자와 전문가가 AI 소식을 또박또박 묻고 답해요.", "videos": [
    {"id": "RWMwjggBZNA", "title": "As AI behavior raises concerns, ex-researcher Jacob Coxon warns what may lie ahead", "minutes": 10.2},
    {"id": "lk2xz_RXZ5w", "title": "Anthropic's trillion-dollar valuation tests its promise to develop AI responsibly", "minutes": 6.8, "topics": ["ai", "money"]},
    {"id": "vD2Tn3EYq8Y", "title": "Tech companies issue warning on AI threats to encryption and cybersecurity", "minutes": 6.2},
    {"id": "7jFHaFSqKZQ", "title": "'Safety needs to catch up': Microsoft president urges action on AI risks", "minutes": 10.5},
    {"id": "SWtcb-K63pI", "title": "What Meta's new open-source AI model means for the future of artificial intelligence", "minutes": 6.7},
    {"id": "eJ4Gs9yfaPc", "title": "How the next wave of workers will adapt as artificial intelligence reshapes jobs", "minutes": 7.5},
    {"id": "nl4ZRjSqPDw", "title": "How worried should Americans be as AI threatens jobs?", "minutes": 7.6},
    {"id": "yAgQWnD31nE", "title": "'Godfather of AI' discusses dangers the developing technologies pose to society", "minutes": 8.4}
  ]},
  {"level": 3, "channel": "IBM Technology", "channelId": "UCKWaEZ-_VweaEx1j62do_vQ", "accent": "US", "topics": ["ai", "dev"], "why": "AI 에이전트나 RAG 같은 기술 낱말을 칠판에 그려 가며 천천히 설명해요.", "videos": [
    {"id": "h4tHDFCPmQE", "title": "Vibe Coding vs. Agentic Coding: Which Should You Use?", "minutes": 8.6},
    {"id": "F8NKVhkZZWI", "title": "What are AI Agents?", "minutes": 12.5},
    {"id": "5sLYAQS9sWQ", "title": "How Large Language Models Work", "minutes": 5.5},
    {"id": "VSFuqMh4hus", "title": "7 AI Terms You Need to Know: Agents, RAG, ASI & More", "minutes": 11.1},
    {"id": "T-D1OfcDW1M", "title": "What is Retrieval-Augmented Generation (RAG)?", "minutes": 6.6},
    {"id": "qYNweeDHiyU", "title": "AI, Machine Learning, Deep Learning and Generative AI Explained", "minutes": 10.0}
  ]},
  {"level": 3, "channel": "ColdFusion", "channelId": "UC4QZ_LsYcvcq7qOsOhpAX4A", "accent": "AU", "topics": ["ai"], "why": "AI 회사와 돈 이야기를 다큐멘터리처럼 차분하게 들려줘요. 호주 영어예요.", "videos": [
    {"id": "UWvObtGg6Rk", "title": "Something Strange is Going on With NVIDIA", "minutes": 18.9, "topics": ["ai", "money"]},
    {"id": "e2zjpCqTmyo", "title": "The AI Industry is a Complete Mess", "minutes": 21.4},
    {"id": "SoLWCYnc-Bs", "title": "AI Keeps Pissing Off Mathematicians", "minutes": 22.3},
    {"id": "7K_sA6o1dOE", "title": "How to lose $35 Billion Dollars Betting on AI", "minutes": 22.4, "topics": ["ai", "money"]}
  ]},
  {"level": 3, "channel": "60 Minutes", "talk": true, "channelId": "UCsN32BtMd0IoByjJRNF12cw", "accent": "US", "topics": ["ai"], "why": "오래된 미국 시사 방송이에요. AI 회사 대표, 영화배우, 체스 천재를 찾아가 인터뷰하고, 나무늘보와 체스 복싱 같은 뜻밖의 이야기도 전해요.", "videos": [
    {"id": "S3NO9K2mSmU", "title": "Dario Amodei: The 60 Minutes Interview", "minutes": 13.7},
    {"id": "qrvK_KuIeJk", "title": "\"Godfather of AI\" Geoffrey Hinton: The 60 Minutes Interview", "minutes": 13.2},
    {"id": "Ia3CPhVkUtg", "title": "Meet Khanmigo: The student tutor AI being tested in school districts | 60 Minutes", "minutes": 13.3},
    {"id": "1XF-NG_35NE", "title": "What's next for AI at DeepMind, Google's artificial intelligence lab | 60 Minutes", "minutes": 14.0},
    {"id": "wb6zZfakPJ0", "title": "Cillian Murphy: The 60 Minutes Interview", "minutes": 13.5, "topics": ["film", "people"], "accent": "IE"},
    {"id": "7x9qv14zE3E", "title": "Kate Winslet: The 60 Minutes Interview", "minutes": 13.5, "topics": ["film", "people"], "accent": "UK"},
    {"id": "VmOFhZbgXIc", "title": "Chess boxing: a sport where brain meets brawn", "minutes": 12.7, "topics": ["sport", "game"], "talk": false},
    {"id": "gnUlgiDeREU", "title": "How sloths survive, thrive as nature’s couch potato | 60 Minutes", "minutes": 13.3, "topics": ["wild"], "talk": false},
    {"id": "_lpqWmPB1FA", "title": "Magnus Carlsen: The Mozart of Chess | 60 Minutes Archive", "minutes": 12.9, "topics": ["game", "people"]}
  ]},
  {"level": 3, "channel": "Travis Media", "channelId": "UCGPGirOab9EGy7VH4IwmWVQ", "accent": "US", "topics": ["dev"], "why": "개발자로 일하는 법과 배우는 순서를 편한 말로 조언해요.", "videos": [
    {"id": "Jl4Waz8TmyU", "title": "My Career Advice For Anyone Feeling Stuck In Life", "minutes": 7.4},
    {"id": "B_HR2R3xsnQ", "title": "5 Signs of an Inexperienced Self-Taught Developer (and how to fix)", "minutes": 8.7},
    {"id": "S2GfjaTbJa4", "title": "Programming Is NOT Enough | Add these 7 skills…", "minutes": 13.3},
    {"id": "EMWNZtCYg5s", "title": "8 Rules For Learning to Code in 2025...and should you?", "minutes": 13.0}
  ]},
  {"level": 3, "channel": "mayuko", "channelId": "UCEDkO7wshcDZ7UZo17rPkzQ", "accent": "US", "topics": ["dev"], "why": "미국 회사에서 일한 개발자가 일과 마음 이야기를 솔직하게 들려줘요.", "videos": [
    {"id": "71UYjetDyVI", "title": "Going back to Software Engineering.", "minutes": 10.2},
    {"id": "tzChF8csQKE", "title": "Is Software Engineering a long term career?", "minutes": 14.3},
    {"id": "hGtsTbYqMlo", "title": "How being a Software Engineer made me a better person", "minutes": 5.0},
    {"id": "anmGtQQnE5c", "title": "it's okay to take it slow", "minutes": 9.0}
  ]},
  {"level": 3, "channel": "Modern Software Engineering", "channelId": "UCCfqyGl3nq_V0bo64CjZh8g", "accent": "UK", "topics": ["dev", "ai"], "why": "오래 일한 개발자가 좋은 개발 습관과 AI 코딩을 또박또박 설명해요. 영국 영어예요.", "videos": [
    {"id": "b9EbCb5A408", "title": "We Studied 150 Developers Using AI (Here’s What's Actually Changed...)", "minutes": 11.9},
    {"id": "1A6uPztchXk", "title": "Vibe Coding Is The WORST IDEA Of 2025", "minutes": 17.2},
    {"id": "nY6RExFP0G0", "title": "Standout BAD HABITS Even Senior Programmers Have", "minutes": 18.1, "topics": ["dev"]},
    {"id": "E-jGEtqB4wU", "title": "The REAL Reason Cyberpunk 2077's Software FAILED!", "minutes": 15.8, "topics": ["dev"]}
  ]},
  {"level": 3, "channel": "CodeAesthetic", "channelId": "UCaSCt8s_4nfkRglWCvNSDrg", "accent": "US", "topics": ["dev"], "why": "코드를 읽기 좋게 쓰는 법을 깔끔한 그림으로 보여 줘요.", "videos": [
    {"id": "CFRhGnuXG-4", "title": "Why You Shouldn't Nest Your Code", "minutes": 8.5},
    {"id": "-J3wNP6u5YU", "title": "Naming Things in Code", "minutes": 7.4},
    {"id": "Bf7vDBBOBUA", "title": "Don't Write Comments", "minutes": 5.9},
    {"id": "rQlMtztiAoA", "title": "Abstraction Can Make Your Code Worse", "minutes": 5.2}
  ]},
  {"level": 3, "channel": "TED-Ed", "channelId": "UCsooa4yRKGN_zEE8iknghZA", "accent": "US", "topics": ["know"], "why": "몸, AI, 컴퓨터, 돈, 우정, 체스에 얽힌 궁금증을 5분짜리 만화로 풀어 줘요. 또박또박 읽어 주지만 과학 용어가 조금 나와요.", "videos": [
    {"id": "FsMWbVrjucg", "title": "Why do we, like, hesitate when we, um, speak? - Lorenzo García-Amaya", "minutes": 5.6},
    {"id": "wtovy-1-QUM", "title": "This is what happens in your brain when you can’t recall a word - Cella Wright", "minutes": 5.5},
    {"id": "nZP7pb_t4oA", "title": "How do our brains process speech? - Gareth Gaskell", "minutes": 4.9},
    {"id": "2W85Dwxx218", "title": "Why do we dream? - Amy Adkins", "minutes": 5.6},
    {"id": "BN9yqF6Um98", "title": "How long should your naps be? - Sara C. Mednick", "minutes": 5.0, "topics": ["know", "life"]},
    {"id": "xQ156y4TtJs", "title": "How humanity got hooked on coffee - Jonathan Morris", "minutes": 5.6, "topics": ["food", "know"]},
    {"id": "ibjUpk9Iagk", "title": "The history of chocolate - Deanna Pucciarelli", "minutes": 4.7, "topics": ["food", "know"]},
    {"id": "2tM1LFFxeKg", "title": "What makes muscles grow? - Jeffrey Siegel", "minutes": 4.3, "topics": ["fit"]},
    {"id": "rLsimrBoYXc", "title": "The surprising reason our muscles get tired - Christian Moro", "minutes": 4.4, "topics": ["fit"]},
    {"id": "g1pb2aK2we4", "title": "How stretching actually changes your muscles - Malachy McHugh", "minutes": 5.0, "topics": ["fit"]},
    {"id": "eEWa7cpiyD8", "title": "Do you really need to take 10,000 steps a day? - Shannon Odell", "minutes": 5.4, "topics": ["fit"]},
    {"id": "hmFQqjMF_f0", "title": "How playing sports benefits your body ... and your brain - Leah Lagos and Jaspal Ricky Singh", "minutes": 3.8, "topics": ["fit", "sport"]},
    {"id": "P7yM0TKvUm4", "title": "Is it possible to lose weight fast? - Hei Man Chan", "minutes": 5.0, "topics": ["fit", "food"]},
    {"id": "0yCJMt9Mx9c", "title": "How does artificial intelligence learn? - Briana Brownell", "minutes": 5.0, "topics": ["ai"]},
    {"id": "RzkD_rTEBYs", "title": "How will AI change the world?", "minutes": 5.9, "topics": ["ai"]},
    {"id": "-T__YWoq45I", "title": "Is AI the most important technology of the century?", "minutes": 5.3, "topics": ["ai"]},
    {"id": "z3Y-gsBKChc", "title": "Why are AI data centers using so much electricity? - Sajan Saini", "minutes": 6.6, "topics": ["ai"]},
    {"id": "3wLqsRLvV-c", "title": "The Turing test: Can a computer pass for a human? - Alex Gendler", "minutes": 4.7, "topics": ["ai"]},
    {"id": "wgbV6DLVezo", "title": "How exactly does binary code work? - José Américo N L F de Freitas", "minutes": 4.7, "topics": ["dev"]},
    {"id": "p3q5zWCw8J4", "title": "How computer memory works - Kanawat Senanan", "minutes": 5.1, "topics": ["dev"]},
    {"id": "kYCZPXSVvOQ", "title": "NASA’s first software engineer: Margaret Hamilton - Matt Porter & Margaret Hamilton", "minutes": 5.2, "topics": ["dev"]},
    {"id": "6hfOvs8pY1k", "title": "What's an algorithm? - David J. Malan", "minutes": 5.0, "topics": ["dev"]},
    {"id": "a_4eFB8pPwI", "title": "5 sneaky ways stores get you to spend more", "minutes": 6.4, "topics": ["money", "know"]},
    {"id": "kOVdiDUlNsg", "title": "How some friendships last — and others don’t - Iseult Gillespie", "minutes": 5.0, "topics": ["life", "know"]},
    {"id": "YeB-1F-UKO0", "title": "A brief history of chess - Alex Gendler", "minutes": 5.7, "topics": ["game", "know"]}
  ]},
  {"level": 3, "channel": "Yellow Productions", "channelId": "UCw8_bi1G4duPevdfktipGOA", "accent": "US", "topics": ["trip"], "why": "서울, 대만, 런던에 가기 전에 알아 둘 것을 하나씩 알려 줘요. 미국 사람이 서울을 어떻게 소개하는지도 들을 수 있어요. 시차를 이기는 법도 있어요.", "videos": [
    {"id": "gf3xs2Vm7bA", "title": "Seoul Travel Tips: 10 Things to Know Before YOU Go", "minutes": 14.0},
    {"id": "5i5AEMwXNIM", "title": "How to Ride the Subway in Seoul", "minutes": 6.3},
    {"id": "RsAPFPt3ozc", "title": "Seoul Food Guide: 9 Things to Know Before You Eat in Korea", "minutes": 15.2, "topics": ["food", "trip"]},
    {"id": "zGNuTTnnpN4", "title": "4 Best Food Markets in Seoul for Korean Street Food", "minutes": 11.9, "topics": ["food", "trip"]},
    {"id": "l3mCG86QVZk", "title": "Maui Travel Tips: 10 Things to Know Before Go", "minutes": 6.8},
    {"id": "WUkIPSxUfyg", "title": "San Francisco Travel Tips: 11 Things to Know Before You Go", "minutes": 20.0},
    {"id": "y8mwxEYXvag", "title": "TAIWAN TRAVEL TIPS: 13 Things to Know Before You Go", "minutes": 15.7},
    {"id": "wHSPVuPmPRw", "title": "London Travel Tips: 10 Things to Know Before You Go", "minutes": 12.5},
    {"id": "0a45-mQDpgc", "title": "How to AVOID JET LAG Like a Pro Traveler!", "minutes": 12.6}
  ]},
  {"level": 3, "channel": "HiHo Kids", "talk": true, "channelId": "UCqa2MPu8bLY1PwVFUpSyVhQ", "accent": "US", "topics": ["fun"], "why": "아이들이 낯선 음식을 먹어 보고, 마술사와 오페라 가수처럼 색다른 일을 하는 사람을 만나 궁금한 것을 물어봐요. 부모님이 어떻게 생겼는지 화가에게 말로 설명하기도 해요. 짧고 쉬운 문장으로 주고받아요.", "videos": [
    {"id": "69HgC2KghBc", "title": "Kids Meet a 101 Year Old", "minutes": 5.5, "topics": ["people", "fun"]},
    {"id": "U7d5rZ944Vs", "title": "Kids Meet A Mime", "minutes": 4.8, "topics": ["fun", "people"]},
    {"id": "MIGxpQ0AJcY", "title": "Kids Meet a Body Builder", "minutes": 7.5, "topics": ["fun", "fit", "people"]},
    {"id": "MAK3mVQwHU0", "title": "Kids Meet A Roboticist", "minutes": 4.7, "topics": ["fun", "ai", "people"]},
    {"id": "gyVwpFLFqgY", "title": "Kids Try Exotic Fruits", "minutes": 5.8, "topics": ["fun", "food"]},
    {"id": "jp56H-hQCNY", "title": "Kids Try Noodles from Around the World", "minutes": 5.2, "topics": ["fun", "food"]},
    {"id": "fD-ddQyaCHk", "title": "Kids Describe Made Up Animals to Koji the Illustrator", "minutes": 6.8},
    {"id": "A-58OeQXjfI", "title": "Kids Describe the Future to an Illustrator", "minutes": 5.0},
    {"id": "95RLviccrQc", "title": "Kids Meet an Opera Singer", "minutes": 6.6, "topics": ["music", "fun", "people"]},
    {"id": "LKFAbOitNiE", "title": "Kids Meet a Contortionist", "minutes": 8.3, "topics": ["fun", "people"]},
    {"id": "gbL9sN_QD7Q", "title": "Kids Meet a Magician!", "minutes": 6.8, "topics": ["fun", "people"]},
    {"id": "WP3vyZDxOz4", "title": "Kids Describe Their Parents to an Illustrator", "minutes": 5.7, "topics": ["people", "fun"]}
  ]},
  {"level": 3, "channel": "Every Frame a Painting", "channelId": "UCjFqcJQXGZ6T6sxyFB-5i6A", "accent": "US", "topics": ["film", "fun"], "why": "영화 편집자가 성룡의 액션이 왜 웃긴지 장면마다 짚어 줘요. 화면을 보며 들을 수 있어서 따라가기 쉬워요.", "videos": [
    {"id": "Z1PCtIaM_GQ", "title": "Jackie Chan - How to Do Action Comedy", "minutes": 9.1}
  ]},
  {"level": 3, "channel": "Vox", "channelId": "UCLXo7UDZvByw2ixzpQCufnA", "accent": "US", "topics": ["film", "know"], "why": "모노폴리를 이기는 법, 좋은 로고의 조건, 다이빙 선수가 물을 안 튀기는 법처럼 궁금한 것 하나를 그림과 영상으로 풀어 줘요.", "videos": [
    {"id": "VYJtb2YXae8", "title": "Why we all need subtitles now", "minutes": 10.7},
    {"id": "-3-bVRYRnSM", "title": "Why this creepy melody is in so many movies", "minutes": 5.8, "topics": ["music", "film"]},
    {"id": "8GqWTqDhahM", "title": "How Olympic divers make the perfect tiny splash", "minutes": 5.9, "topics": ["sport", "know"]},
    {"id": "QMbHLF_zwjs", "title": "Why no aquarium has a great white shark", "minutes": 5.9, "topics": ["wild"]},
    {"id": "AYEWsLdLmcc", "title": "Why video game doors are so hard to get right", "minutes": 8.4, "topics": ["game", "dev"]},
    {"id": "wK7xcWFgHoA", "title": "The right way to play Monopoly", "minutes": 6.6, "topics": ["game"]},
    {"id": "RBTiTcHm_ac", "title": "What makes a truly great logo", "minutes": 4.8, "topics": ["make"]},
    {"id": "Zu91meda2I8", "title": "Why this font is everywhere", "minutes": 10.3, "topics": ["make"]}
  ]},
  {"level": 3, "channel": "Great Big Story", "channelId": "UCajXeitgFL-rb5-gXI-aG8Q", "accent": "US", "topics": ["film"], "why": "영화 속 발소리를 만드는 사람, 사전에 있는 말을 모두 정확히 발음하는 사람처럼 별난 재주가 있는 사람을 짧게 만나요.", "videos": [
    {"id": "UO3N_PRIgX0", "title": "The Magic of Making Sound", "minutes": 6.5, "topics": ["film", "make"]},
    {"id": "3DxMSufIIqY", "title": "This Man Can Pronounce Every Word in the Dictionary", "minutes": 3.6, "topics": ["fun", "know", "people"]}
  ]},
  {"level": 3, "channel": "Nerdwriter1", "channelId": "UCJkMlOu7faDgqh4PfzbpLdg", "accent": "US", "topics": ["film"], "why": "영화 ‘기생충’의 유명한 장면 하나를 나눠 보며 무엇이 뛰어난지 말해 줘요. 말은 또렷하고 내용은 조금 깊어요.", "videos": [
    {"id": "ma1rD2OP85c", "title": "Parasite's Perfect Montage", "minutes": 8.1}
  ]},
  {"level": 3, "channel": "Polyphonic", "channelId": "UCXkNod_JcH7PleOjwK_8rYQ", "accent": "CA", "topics": ["music"], "why": "비틀스로 오해받은 밴드가 누구였는지 움직이는 그림과 함께 차분히 들려줘요. 캐나다 영어예요.", "videos": [
    {"id": "Uc0HoM_Kvmg", "title": "The Band Everyone Thought Was The Beatles", "minutes": 8.8}
  ]},
  {"level": 3, "channel": "David Bennett", "channelId": "UCz2iUx-Imr6HgDC3zAFpjOw", "accent": "UK", "topics": ["music"], "why": "일본 노래에 자주 나오는 화음을 피아노로 쳐 보이며 설명해요. 말이 느리고 또렷해요. 영국 영어예요.", "videos": [
    {"id": "6aezSL_GvZA", "title": "Japan's favourite chord progression and why it works", "minutes": 10.0}
  ]},
  {"level": 3, "channel": "Inside the Score", "channelId": "UC4ihNhN8iN9QPg2XTxiiPJw", "accent": "UK", "topics": ["music", "film"], "why": "영화 ‘스타워즈’의 음악이 어떻게 만들어졌는지 악보와 함께 풀어 줘요. 말 사이에 음악이 자주 나와요. 영국 영어예요.", "videos": [
    {"id": "1z5YmjSgyoo", "title": "Star Wars: How John Williams Composes a Theme", "minutes": 10.3}
  ]},
  {"level": 3, "channel": "CBS Sunday Morning", "channelId": "UCVT1tPkR-fUVlO652EcO3ow", "accent": "US", "topics": ["music"], "why": "아흔 살 육상 선수, 백 살이 넘은 장난감 발명가, 아버지의 가구 공방을 이어 가는 딸처럼 마음이 따뜻해지는 소식을 전하는 방송이에요. 기자가 천천히 또박또박 말해요.", "videos": [
    {"id": "jf9XfdnicsY", "title": "The rise of video game music", "minutes": 5.0, "topics": ["music", "game"]},
    {"id": "h2LowCfaGUo", "title": "Meet 90-year-old track star Florence Meiler", "minutes": 10.1, "topics": ["sport", "people"]},
    {"id": "EOqnNWWgbmg", "title": "Calls of the wild: A composer transcribes bird songs", "minutes": 5.8, "topics": ["wild", "music"]},
    {"id": "7Dr48wzPu-A", "title": "Crafting a legacy out of wood", "minutes": 6.5, "topics": ["make", "people"]},
    {"id": "X0otnPYwO3k", "title": "Toying around with toymaker Eddy Goldfarb", "minutes": 5.8, "topics": ["people", "make"]}
  ]},
  {"level": 3, "channel": "Business Insider", "channelId": "UCcyq283he07B7_KUX07mmtA", "accent": "US", "topics": ["sport", "money"], "why": "컬링 돌과 그랜드 피아노는 왜 비싼지, 큰 배에서는 하루 3만 끼를 어떻게 만드는지 일하는 모습을 보며 들어요.", "videos": [
    {"id": "u0GMaP0M6w0", "title": "Why Olympic Curling Stones Are So Expensive | So Expensive | Business Insider", "minutes": 8.7},
    {"id": "R2vXbFp5C9o", "title": "How The World's Largest Cruise Ship Makes 30,000 Meals Every Day", "minutes": 7.9, "topics": ["food"]},
    {"id": "mnquWUItsVM", "title": "Why Steinway Grand Pianos Are So Expensive | So Expensive", "minutes": 8.5, "topics": ["make", "music"]}
  ]},
  {"level": 3, "channel": "Phil Edwards", "channelId": "UCb_MAhL8Thb3HJ_wPkH3gcw", "accent": "US", "topics": ["sport", "know"], "why": "레고가 다른 블록 장난감을 이긴 까닭, 육상 트랙이 지금처럼 바뀐 과정 같은 작은 역사를 옛 사진과 함께 들려줘요.", "videos": [
    {"id": "L1fDCsSeW_k", "title": "How tracks changed forever after the first Tokyo Olympics", "minutes": 6.4},
    {"id": "pSdJBKhDmNo", "title": "Why Lego won", "minutes": 8.9, "topics": ["money", "know", "make"]}
  ]},
  {"level": 3, "channel": "Cheddar", "channelId": "UC04KsGq3npibMCE9Td3mVDg", "accent": "US", "topics": ["sport", "know"], "why": "긴 자전거 대회를 달리면 몸이 어떻게 되는지, 회사가 물건에 왜 일부러 소리를 넣는지 같은 뜻밖의 이야기를 짧게 나눠 설명해요.", "videos": [
    {"id": "tGCG9NMD5QQ", "title": "What The Tour De France Does To A Rider’s Body - Cheddar Explains", "minutes": 11.8},
    {"id": "rZOpDve8ARA", "title": "The Fake Sounds Companies Add To Products - Cheddar Explains", "minutes": 9.1, "topics": ["money", "know"]}
  ]},
  {"level": 3, "channel": "The Players' Tribune", "channelId": "UCA1LlVRSsTp8jflTNL8pO9A", "accent": "US", "topics": ["sport", "life"], "why": "체조 선수가 웃음을 잃었다가 되찾은 이야기를 직접 들려줘요. 짧은 문장으로 천천히 말해요.", "videos": [
    {"id": "z9b1KAoYz9s", "title": "Katelyn Ohashi Was the Best Gymnast in the World, Until She Wasn’t | The Players' Tribune", "minutes": 6.2}
  ]},
  {"level": 3, "channel": "Tifo Football by The Athletic", "channelId": "UCGYYNGmyhZ_kwBF_lqqXdAQ", "accent": "UK", "topics": ["sport"], "why": "축구의 유명한 전술 하나가 어떻게 생겨났는지 그림과 함께 들려줘요. 영국 영어예요.", "videos": [
    {"id": "TqzC2bO0F-U", "title": "How Total Football Was Born Overnight", "minutes": 5.4}
  ]},
  {"level": 3, "channel": "Deep Look", "channelId": "UC-3SbfTPJsL8fJAPKiVqBLg", "accent": "US", "topics": ["wild"], "why": "벌 한 마리가 집을 짓는 모습을 아주 가까이에서 보여 줘요. 보이는 것을 그대로 말해 줘서 따라가기 쉬워요.", "videos": [
    {"id": "oPbH1YhsdP8", "title": "Watch This Bee Build Her Bee-jeweled Nest | Deep Look", "minutes": 5.0}
  ]},
  {"level": 3, "channel": "Real Science", "channelId": "UC176GAQozKKjhz62H8u9vQQ", "accent": "US", "topics": ["wild", "know"], "why": "까마귀가 얼마나 똑똑한지 실험을 하나씩 보여 주며 설명해요. 16분으로 조금 길고 과학 용어가 나와요.", "videos": [
    {"id": "7aWL2iEb6y4", "title": "Why Crows Are as Smart as 7 Year Old Humans", "minutes": 16.0}
  ]},
  {"level": 3, "channel": "Monterey Bay Aquarium", "channelId": "UCnM5iMGiKsZg-iOlIO2ZkdQ", "accent": "US", "topics": ["wild"], "why": "수족관에서 일하는 사람들이 커다란 문어를 돌보는 모습을 보여 줘요.", "videos": [
    {"id": "CYBFRu4gkdA", "title": "Stuck on you: caring for our giant Pacific octopus", "minutes": 4.5}
  ]},
  {"level": 3, "channel": "PBS Eons", "channelId": "UCzR-rom72PHN9Zg7RML9EbA", "accent": "US", "topics": ["wild", "know"], "why": "고양이가 어떻게 사람과 살게 됐는지 그림과 함께 설명해요. 어려운 이름이 조금 나와요.", "videos": [
    {"id": "CYPJzQppANo", "title": "How We Domesticated Cats (Twice)", "minutes": 8.2}
  ]},
  {"level": 3, "channel": "Natural World Facts", "channelId": "UCG5_BraUMNcluZPZ__oOeKg", "accent": "UK", "topics": ["wild"], "why": "영국 바닷가의 바위 웅덩이에 사는 작은 동물들을 조용히 보여 줘요. 말이 느리고 또렷해요. 영국 영어예요.", "videos": [
    {"id": "OncyTg9Dlec", "title": "The Secret Life of Rock Pools", "minutes": 12.7}
  ]},
  {"level": 3, "channel": "Animal Wonders Montana", "channelId": "UC1Nj4gkoi_n5eCcrKCVOXKA", "accent": "US", "topics": ["wild"], "why": "갈 곳 없는 동물을 돌보는 곳의 아침이에요. 작은 원숭이를 챙기면서 지금 하는 일을 그대로 말해 줘요.", "videos": [
    {"id": "HKoMzRGHB2A", "title": "Mimi The Marmoset's Morning Routine", "minutes": 10.1}
  ]},
  {"level": 3, "channel": "Animalogic", "channelId": "UCwg6_F2hDHYrqbNSGjmar4w", "accent": "CA", "topics": ["wild"], "why": "사막에 사는 작은 고양이를 농담을 섞어 소개해요. 캐나다 영어예요.", "videos": [
    {"id": "y8kTYCex8RU", "title": "Sand Cat: The King of the Desert", "minutes": 7.1}
  ]},
  {"level": 3, "channel": "Two Cents", "channelId": "UCL8w_A8p8P1HWI3k6PR5Z6w", "accent": "US", "topics": ["money", "food"], "why": "외식에 돈이 얼마나 나가는지 부부가 짧은 연기와 그림으로 보여 줘요. 생활에서 쓰는 쉬운 말이 많아요.", "videos": [
    {"id": "pAAv7gWV6SU", "title": "How Eating Out Keeps You Poor!", "minutes": 7.4}
  ]},
  {"level": 3, "channel": "The Economist", "channelId": "UC0p5jTq6Xx_DosDFxVXnWaQ", "accent": "UK", "topics": ["money", "food"], "why": "닭고기가 왜 이렇게 싸졌는지 그래프와 영상으로 설명해요. 말이 또렷하고 경제 용어가 조금 나와요. 영국 영어예요.", "videos": [
    {"id": "JiYVoHEV5hs", "title": "Why is chicken so cheap? | The Economist", "minutes": 6.4}
  ]},
  {"level": 3, "channel": "Company Man", "channelId": "UCQMyhrt92_8XM0KgZH6VnRg", "accent": "US", "topics": ["money"], "why": "유명한 장난감 가게 ‘토이저러스’가 어떻게 망했는지 옛 광고와 사진을 보여 주며 이야기해요. 쉬운 말을 쓰고 속도도 빠르지 않아요.", "videos": [
    {"id": "4JYUo9WKkao", "title": "The Decline of Toys R Us...What Happened?", "minutes": 12.3}
  ]},
  {"level": 3, "channel": "Economics Explained", "channelId": "UCZ4AMrDcNrfy3X6nsU8-rPg", "accent": "AU", "topics": ["money", "know"], "why": "노르웨이가 석유로 번 돈을 어떻게 썼는지 농담을 섞어 설명해요. 3단계에서는 빠른 편이에요. 호주 영어예요.", "videos": [
    {"id": "hKGwGAHznFQ", "title": "Norway: Is It The Perfect Economy?", "minutes": 11.9}
  ]},
  {"level": 3, "channel": "Beryl Shereshewsky", "channelId": "UCbPHHOiOY_tA9BSytK0jDYw", "accent": "US", "topics": ["food"], "why": "한국, 하와이, 괌에서는 스팸을 어떻게 먹는지 알아보고 직접 만들어 먹어 봐요. 여러 나라 사람의 발음도 섞여 나와요.", "videos": [
    {"id": "KEkTBqGf6zo", "title": "How People Eat Spam | South Korea, Hawaii, Guam, Hong Kong, Puerto Rico", "minutes": 13.9}
  ]},
  {"level": 3, "channel": "Tasting History with Max Miller", "channelId": "UCsaGKqPZnGp_7N80hcHySGQ", "accent": "US", "topics": ["food", "know"], "why": "500년 전 방식으로 피자를 만들며 그때 이야기를 들려줘요. 조금 길고 옛말이 나와요.", "videos": [
    {"id": "h6XvMKdD2tY", "title": "500 Year-Old Pizza VS Today", "minutes": 19.1}
  ]},
  {"level": 3, "channel": "Living Big In A Tiny House", "talk": true, "channelId": "UCoNTMWgGuXtGPLv9UeJZwBw", "accent": "NZ", "topics": ["life"], "why": "도쿄의 8제곱미터짜리 집에서 어떻게 사는지 구경하며 이야기를 나눠요. 진행자는 뉴질랜드 사람이에요.", "videos": [
    {"id": "TYVJbupG3Xg", "title": "Life in a Crazy-Small 8m2 Tokyo Apartment", "minutes": 13.4}
  ]},
  {"level": 3, "channel": "NEVER TOO SMALL", "channelId": "UC_zQ777U6YTyatP3P1wi3xw", "accent": "UK", "topics": ["life"], "why": "건축가가 런던의 세모난 땅에 지은 작은 집을 구석구석 보여 줘요. 조용하고 느리게 말해요.", "videos": [
    {"id": "gIozVS_3NfY", "title": "Architect Turns Awkward Triangular Plot into Clever Small Home, London 39sqm/420sqft", "minutes": 15.0, "topics": ["life", "make"]}
  ]},
  {"level": 3, "channel": "Atomic Shrimp", "channelId": "UCSl5Uxu2LyaoAoMMGp6oTJA", "accent": "UK", "topics": ["fun"], "why": "사기꾼에게 무엇이든 알았다고만 대답하면 어떻게 되는지 시험해 봐요. 영국 사람이 낮고 느린 목소리로 들려줘요.", "videos": [
    {"id": "gq1uiinNM_Y", "title": "Just Say OK To Scammers", "minutes": 6.6}
  ]},
  {"level": 3, "channel": "Game Maker's Toolkit", "channelId": "UCqJ-Xo29CKyLTjn6z2XwYAw", "accent": "UK", "topics": ["game"], "why": "젤다의 넓은 세계에서 사람들이 스스로 길을 찾아다니게 하려고 제작진이 무엇을 바꿨는지 게임 화면으로 짚어 줘요. 영국 영어이고 발음이 또렷해요.", "videos": [
    {"id": "CZzcVs8tNfE", "title": "How Nintendo Solved Zelda's Open World Problem", "minutes": 9.5}
  ]},
  {"level": 3, "channel": "The 8-Bit Guy", "channelId": "UC8uT9cgJorJPWu7ITLGo9Ww", "accent": "US", "topics": ["game", "dev"], "why": "색을 몇 가지밖에 못 쓰던 1980년대 컴퓨터와 닌텐도 게임기가 어떻게 알록달록한 화면을 만들었는지 그림으로 설명해요. 개발자라면 더 재미있어요.", "videos": [
    {"id": "Tfh0ytz8S0k", "title": "How \"oldschool\" graphics worked Part 1 - Commodore and Nintendo", "minutes": 7.1}
  ]},
  {"level": 3, "channel": "Ahoy", "channelId": "UCE1jXbVAGJQEORz9nZqb5bQ", "accent": "UK", "topics": ["game", "dev"], "why": "놀이공원 게임 롤러코스터 타이쿤을 거의 혼자서 만든 개발자 이야기예요. 낮은 목소리로 천천히 읽어 주는 영국 영어라 듣기 편해요.", "videos": [
    {"id": "0JouTsMQsEA", "title": "RollerCoaster Tycoon was the last of its kind.", "minutes": 16.1}
  ]},
  {"level": 3, "channel": "Watch It Played", "channelId": "UCGK9n7svoIjuaQfRIBJXkqQ", "accent": "CA", "topics": ["game"], "why": "기차 노선을 잇는 보드게임 ‘티켓 투 라이드’의 규칙을 카드와 말을 보여 주며 하나씩 알려 줘요. 캐나다 영어이고 설명이 짧고 또렷해요.", "videos": [
    {"id": "4JhFhyvGdik", "title": "Ticket to Ride - How To Play", "minutes": 10.7}
  ]},
  {"level": 3, "channel": "engineerguy", "channelId": "UC2bkHVIDjXS7sgrgjFtzOXQ", "accent": "US", "topics": ["make", "know"], "why": "음료수 캔이 왜 그런 모양인지 바닥부터 따개까지 하나씩 뜯어보며 알려 줘요. 말이 차분하고 발음이 아주 또렷해요.", "videos": [
    {"id": "hUhisi2FBuw", "title": "The Ingenious Design of the Aluminum Beverage Can", "minutes": 11.7}
  ]},
  {"level": 3, "channel": "Florian Gadsby", "channelId": "UCqZL_f4Jp8yHnv2KNvcsWeg", "accent": "UK", "topics": ["make"], "why": "흙 2킬로그램으로 큰 그릇을 빚다가 생긴 문제를 어떻게 풀어 가는지 조용한 목소리로 들려줘요. 영국 영어예요.", "videos": [
    {"id": "qM7EVs0P1NQ", "title": "You Learn the Most Through Failure", "minutes": 15.6}
  ]},
  {"level": 3, "channel": "DIY Perks", "channelId": "UCUQo7nzH1sXVpzL92VesANw", "accent": "UK", "topics": ["make", "dev"], "why": "숨 쉬듯 바람을 일으켜 스스로 식는 컴퓨터를 집에서 직접 만들어요. 실패하고 고치는 과정까지 부드러운 영국 영어로 설명해요.", "videos": [
    {"id": "C3GKe7eXbPE", "title": "Building the world's first 'breathing' PC", "minutes": 18.8}
  ]},
  {"level": 3, "channel": "Baumgartner Restoration", "channelId": "UCvZe6ZCbF9xgbbbdkiodPKQ", "accent": "US", "topics": ["make"], "why": "때가 끼고 칠이 떨어진 옛 그림을 닦고 금박을 입혀 되살리는 과정을 복원가가 직접 차분하게 설명해요.", "videos": [
    {"id": "5G1C3aBY62E", "title": "The Restoration of Ave Maria Narrated Version", "minutes": 11.5}
  ]},
  {"level": 3, "channel": "DamiLee", "channelId": "UCJ_2hNMxOzNjviJBiLWHMqg", "accent": "CA", "topics": ["make", "know"], "why": "수만 명이 모여 살던 홍콩 구룡성채가 어떻게 생겨났고 그 안에서 어떻게 살았는지 건축가가 그림으로 설명해요. 캐나다 영어예요.", "videos": [
    {"id": "hoNclh1K_zY", "title": "The Densest City In The World Had a Strange Secret...", "minutes": 12.8}
  ]},
  {"level": 3, "channel": "Clickspring", "channelId": "UCworsKCR-Sx6R6-BnIjS2MA", "accent": "AU", "topics": ["make", "know"], "why": "2천 년 전 그리스 사람들이 만든 톱니바퀴 계산 장치를 똑같이 다시 만들어 보려는 사람의 첫 이야기예요. 호주 영어이고 말이 차분해요.", "videos": [
    {"id": "ML4tw_UzqZE", "title": "Building The World's First Computer - Greeks, Clocks and Rockets - Antikythera Mechanism Episode 1", "minutes": 6.9}
  ]},
  {"level": 3, "channel": "Stanford", "channelId": "UC-EnprmCZ3OXyAoG7vjVNCA", "accent": "US", "topics": ["people", "dev"], "why": "스티브 잡스가 대학을 그만둔 일, 회사에서 쫓겨난 일, 병을 앓은 일을 졸업생들에게 들려줘요. 원고를 천천히 읽어서 한 문장씩 따라가기 좋아요.", "videos": [
    {"id": "UF8uR6Z6KLc", "title": "Steve Jobs' 2005 Stanford Commencement Address", "minutes": 15.1}
  ]},
  {"level": 3, "channel": "Quanta Magazine", "channelId": "UCTpmmkp1E4nmZqWPS-dl5bg", "accent": "US", "topics": ["people", "know"], "why": "수학자들이 40년 동안 풀지 못한 문제를 푼 열일곱 살 학생과, 소수에 관한 정리를 새로 증명한 고등학생 이야기예요. 어떻게 매달렸는지 본인이 차분하게 말해 줘요.", "videos": [
    {"id": "0SNQ4HEOhSI", "title": "The 17-Year-Old Student Who Solved a Major Math Mystery", "minutes": 9.2},
    {"id": "Kqi_6v2RGB0", "title": "The High Schooler Who Solved a Prime Number Theorem", "minutes": 5.2}
  ]},
  {"level": 3, "channel": "Louisiana Channel", "channelId": "UCY2mhw-XNZSxrUynsI5K8Zw", "accent": "US", "topics": ["people", "music"], "why": "음악가이자 작가인 패티 스미스가 젊은 사람들에게 해 주고 싶은 말을 천천히 건네요. 짧아서 여러 번 듣기 좋아요.", "videos": [
    {"id": "L2EO3aXTWwg", "title": "Patti Smith Interview: Advice to the Young | Louisiana Channel", "minutes": 6.0}
  ]},
  {"level": 3, "channel": "National Theatre", "channelId": "UCUDq1XzCY0NIOYVJvEMQjqw", "accent": "UK", "topics": ["people"], "why": "공연 도중 배우의 옷을 눈 깜짝할 사이에 갈아입히는 사람의 하루를 무대 뒤에서 보여 줘요. 영국 영어예요.", "videos": [
    {"id": "widLgDuK-nk", "title": "A Day in the Life of a Dresser | National Theatre", "minutes": 5.1}
  ]},
  {"level": 3, "channel": "StoryCorps", "talk": true, "channelId": "UCILamLkehRwaRRBjhNIw_1g", "accent": "US", "topics": ["people", "life"], "why": "열두 살 아들이 엄마에게 평소 궁금하던 것을 묻는 진짜 대화를 애니메이션으로 옮겼어요. 짧고 따뜻해요.", "videos": [
    {"id": "eO7sKVKMO2s", "title": "\"Q&A\" from StoryCorps", "minutes": 4.0}
  ]},
  {"level": 3, "channel": "ThinMatrix", "channelId": "UCUkRj4qoT1bsWpE_C8lZYoQ", "accent": "UK", "topics": ["game", "dev"], "why": "혼자서 게임을 만드는 개발자의 하루를 따라가요. 오늘 무엇을 만드는지 차분한 영국 영어로 설명해 줘요.", "videos": [
    {"id": "eRiyV1Kan24", "title": "A Day in the Life of an Indie Game Developer", "minutes": 10.6}
  ]},
  {"level": 3, "channel": "Stewart Hicks", "channelId": "UCYAm24PkejQR2xMgJgn7xwg", "accent": "US", "topics": ["make", "know"], "why": "세모난 집이 왜 인기를 끌었고 막상 살면 무엇이 불편한지 건축과 교수가 그림으로 설명해요.", "videos": [
    {"id": "aCFF0aTWl3Q", "title": "Why A-Frame Houses Don't Work", "minutes": 12.7}
  ]},
  {"level": 3, "channel": "Burls Art", "channelId": "UCA9U3lyRLUyy0ni4XBw-Qdg", "accent": "US", "topics": ["make", "music"], "why": "색연필 1,200자루를 붙여 진짜 연주할 수 있는 전기 기타를 만들어요. 과정을 차분하게 설명해서 화면만 따라가도 이해돼요.", "videos": [
    {"id": "zBWc5Ye-uLU", "title": "I Built a Guitar Out of 1200 Colored Pencils", "minutes": 9.4}
  ]},
  {"level": 4, "channel": "Kara and Nate", "talk": true, "channelId": "UC4ijq8Cg-8zQKx8OH12dUSw", "accent": "US", "topics": ["trip"], "why": "부부가 여행하면서 주고받는 말을 그대로 담았어요.", "videos": [
    {"id": "4xXXIPRZ1Nw", "title": "OVERNIGHT TRAIN Oslo to Stavanger, Norway (first class private room)", "minutes": 12.8},
    {"id": "XGzUcR4w3wg", "title": "FIRST CLASS TRAIN TO SWITZERLAND (traveling Europe in 2021)", "minutes": 17.3},
    {"id": "VKOQ8VFh214", "title": "LEAVING ANTARCTICA for the USA (95 hours of travel)", "minutes": 16.1},
    {"id": "E-ioeGwcXr0", "title": "SURPRISING MY DAD WITH A TRIP TO VIETNAM (his first impressions)", "minutes": 15.7}
  ]},
  {"level": 4, "channel": "First We Feast", "talk": true, "channelId": "UCPD_bxCRGpmmeQcbe2kpPaA", "accent": "US", "topics": ["fun", "food"], "why": "유명인이 아주 매운 닭날개를 먹으며 인터뷰해요. 말을 빠르게 주고받아요.", "videos": [
    {"id": "-EPFy-WXVCI", "title": "ROSÉ Needs a Stress Ball While Eating Spicy Wings | Hot Ones", "minutes": 21.7, "topics": ["fun", "food", "music"]},
    {"id": "0HZPyhnErFo", "title": "Chris Hemsworth Gets Nervous While Eating Spicy Wings | Hot Ones", "minutes": 21.0, "topics": ["fun", "food", "film"]},
    {"id": "Jctn80QpQzM", "title": "Anne Hathaway Hosts Dakota Johnson vs. Josh Hartnett | Hot Ones Versus", "minutes": 18.2, "topics": ["fun", "food", "film"]},
    {"id": "-2yTzR9bULg", "title": "Billie Eilish vs. Finneas | Hot Ones Versus", "minutes": 14.2, "topics": ["fun", "food", "music"]}
  ]},
  {"level": 4, "channel": "WIRED", "channelId": "UCftwRNsjfRo08xYE31tkiyw", "accent": "US", "topics": ["know"], "why": "수의사, 요리사, 수면 전문가가 인터넷에 올라온 질문에 빠르게 답해요. 십자말풀이, 큐브, 비밀 상자, 자유투, 종이비행기를 파고드는 편도 있어요.", "videos": [
    {"id": "bdyyin_9izI", "title": "Etiquette Expert Answers Etiquette Questions From Twitter | Tech Support | WIRED", "minutes": 11.5},
    {"id": "UvlrppqtZoA", "title": "Nutritionist Answers Diet Questions From Twitter | Tech Support | WIRED", "minutes": 14.2, "topics": ["fit", "know"]},
    {"id": "PvDq0U1K5Ss", "title": "Sleep Expert Answers Questions From Twitter 💤  | Tech Support | WIRED", "minutes": 19.9},
    {"id": "CA-e5eWB7eg", "title": "Tom Holland, Zendaya & Jacob Batalon Answer the Web's Most Searched Questions | WIRED", "minutes": 11.0, "topics": ["film", "fun"]},
    {"id": "fT2pmyuoRyE", "title": "How Marvel Built the VFX in Ant-Man and the Wasp | WIRED", "minutes": 10.2, "topics": ["film"]},
    {"id": "diwV2HGKerE", "title": "What Conductors Are Really Doing | WIRED", "minutes": 12.4, "topics": ["music"]},
    {"id": "eRkgK4jfi6M", "title": "Jacob Collier Explains Music in 5 Levels of Difficulty ft. Herbie Hancock | WIRED", "minutes": 15.7, "topics": ["music"], "accent": "UK"},
    {"id": "BKIOqbx3sbU", "title": "Why Shooting 95% From the Free-Throw Line Is Almost Impossible (ft. Steve Nash) | WIRED", "minutes": 14.0, "topics": ["sport", "know"]},
    {"id": "oG1UpWy-pts", "title": "Veterinarian Answers Wild Animal Questions From Twitter | Tech Support | WIRED", "minutes": 14.2, "topics": ["wild"], "accent": "UK"},
    {"id": "kJ5PCbtiCpk", "title": "Gordon Ramsay Answers Cooking Questions From Twitter | Tech Support | WIRED", "minutes": 8.1, "topics": ["food", "fun"], "accent": "UK"},
    {"id": "JASUsVY5YJ8", "title": "Former CIA Operative Explains How Spies Use Disguises | WIRED", "minutes": 9.4},
    {"id": "t6rHHnABoT8", "title": "Astronaut Chris Hadfield Debunks Space Myths | WIRED", "minutes": 11.6, "accent": "CA"},
    {"id": "XKuPfZpzEHg", "title": "Accent Expert Explains How to Tell Accents Apart | WIRED", "minutes": 6.0},
    {"id": "3BNg4fDJC8A", "title": "How This Guy Folds and Flies World Record Paper Airplanes | WIRED", "minutes": 11.1, "topics": ["fun", "know"]},
    {"id": "aAqQnXHd7qk", "title": "How to Create a Crossword Puzzle | WIRED", "minutes": 11.5, "topics": ["game"]},
    {"id": "kV8v2GKC8WA", "title": "How This Guy Makes Amazing Mechanical Mirrors | Obsessed | WIRED", "minutes": 8.2, "topics": ["make"]},
    {"id": "_NreYBwzRQk", "title": "How This Guy Makes the World's Best Puzzle Boxes | Obsessed | WIRED", "minutes": 11.7, "topics": ["make", "game"]},
    {"id": "SUopbexPk3A", "title": "Why It's Almost Impossible to Solve a Rubik's Cube in Under 3 Seconds | WIRED", "minutes": 14.9, "topics": ["game", "know"]}
  ]},
  {"level": 4, "channel": "Good Mythical Morning", "talk": true, "channelId": "UC4PooiX37Pld1T8J5SYT-SQ", "accent": "US", "topics": ["fun"], "why": "오랜 친구 둘이 별난 물건과 음식을 시험하며 농담해요.", "videos": [
    {"id": "XETeeesCvgY", "title": "Testing The Internet's Weirdest Products", "minutes": 17.5},
    {"id": "3ZynDb98BkU", "title": "Is Instagram Spying On Us? (Experiment)", "minutes": 14.4},
    {"id": "5E0tpv8UEc0", "title": "Leaving Things In Coffee For 2 Months (Experiment)", "minutes": 15.0},
    {"id": "RgM-E3jwPhM", "title": "Blind Pizza Taste Test", "minutes": 15.2}
  ]},
  {"level": 4, "channel": "Sorted Food", "talk": true, "channelId": "UCfyehHM_eo4g5JUyWmms2LA", "accent": "UK", "topics": ["food"], "why": "친구들이 요리 대결을 하며 여럿이 함께 떠들어요. 영국 영어예요.", "videos": [
    {"id": "oCqnSN1ocOY", "title": "FULL BREAKFAST BUDGET BATTLE | CHEF (£2.50 Budget) vs NORMAL (£15 Budget) | Sorted Food", "minutes": 15.5, "topics": ["food", "money"]},
    {"id": "OA1Uf91Sog8", "title": "Grocery Shop Challenge: Chef vs Normals | Sorted Food", "minutes": 16.8},
    {"id": "UcZmN4M38Hk", "title": "Chef vs Normal Mystery Box Challenge | MUST USE EVERYTHING | Sorted Food", "minutes": 18.6},
    {"id": "CfQeQtVAnmw", "title": "Chef vs Normal: Same Ingredients, VERY Different Results! | Sorted Food", "minutes": 18.1}
  ]},
  {"level": 4, "channel": "FitnessFAQs", "channelId": "UC1CVzH-XVr3E-kTT6D8hhfg", "accent": "AU", "topics": ["fit"], "why": "한 팔 턱걸이와 프런트 레버 같은 맨몸 기술을 단계별로 알려 줘요. 호주 영어예요.", "videos": [
    {"id": "x8Q2TFkCZJ4", "title": "Why You Still Can't Hold Front Lever (Not Core Strength)", "minutes": 11.1},
    {"id": "mTJHClMQPM8", "title": "How to One Arm Pull-Up Tutorial (BEST PROGRESSIONS)", "minutes": 6.9},
    {"id": "TKYZTbyQQHY", "title": "Top 10 Rules of Calisthenics (FOLLOW OR FAIL)", "minutes": 11.5},
    {"id": "i6vZZ56ynZM", "title": "The Pull-Up Alternative Nobody Talks About", "minutes": 8.0},
    {"id": "lnR_kb5Wjf8", "title": "NEVER DO PUSHUPS LIKE THIS | 10 Most Common Mistakes", "minutes": 10.7}
  ]},
  {"level": 4, "channel": "Nick Bare", "channelId": "UCbVEx9qG_hLrb6FrWQJz_Tg", "accent": "US", "topics": ["fit"], "why": "웨이트와 달리기를 함께 하는 사람의 훈련 기록이에요. 직접 뛰고 들면서 말해요.", "videos": [
    {"id": "fqRuf5ehiOA", "title": "Why You Should Train Like A Hybrid Athlete (Running + Weight Lifting)", "minutes": 9.6},
    {"id": "XkrFYovOaYA", "title": "How To Start Hybrid Training: The 4 Components You Need", "minutes": 12.6},
    {"id": "ZSbxbdpoogg", "title": "How I Balance Weight Lifting and Running", "minutes": 17.4},
    {"id": "jybhsokKuWA", "title": "5K RUN PR | 18:29 At 194 Pounds", "minutes": 11.6, "topics": ["fit", "sport"]},
    {"id": "-CjNVFDwrBg", "title": "1-Mile Run For Time With My 57 Year Old Dad", "minutes": 11.3, "topics": ["fit", "sport"]},
    {"id": "GMP2ifyUeUo", "title": "My Morning Routine | Hybrid Athlete, Husband & Father", "minutes": 11.1}
  ]},
  {"level": 4, "channel": "Jeff Nippard", "channelId": "UC68TLK0mAEzUyHx5x5k-S1Q", "accent": "CA", "topics": ["fit"], "why": "근육 운동 연구를 자기 몸으로 해 보며 설명해요. 말이 또렷하지만 전문 낱말이 나와요.", "videos": [
    {"id": "pi0PQZFFo4A", "title": "Science-Based Lifting Is Over (My Bad)", "minutes": 17.2},
    {"id": "OqRvmJ2eyBA", "title": "How To Bulk Like A Pro (Using Science)", "minutes": 13.3},
    {"id": "DzjWEn2BS_k", "title": "I Cut The Number Of Sets I Do In Half", "minutes": 20.2},
    {"id": "NS_GeXoboo4", "title": "How To Get Jacked For $10/Day (Healthy Meals On A Budget)", "minutes": 18.0, "topics": ["fit", "food"]}
  ]},
  {"level": 4, "channel": "Jeremy Ethier", "channelId": "UCERm5yFZ1SptUEU4wZ2vJvw", "accent": "CA", "topics": ["fit"], "why": "운동 방법을 견주는 실험을 하고, 결과를 그림과 함께 보여 줘요.", "videos": [
    {"id": "wI2WVevL_lk", "title": "Why Almost Everyone Is Wasting Their Time In The Gym", "minutes": 16.4},
    {"id": "GSwL3Lgw6zI", "title": "It's Weird, But It Re-Builds Your Tendons In 30 Days", "minutes": 10.8},
    {"id": "4OP8FI1TXK8", "title": "It’s Dumb, But It Builds Muscle Almost 4x Faster", "minutes": 13.2},
    {"id": "rbfRHab777Q", "title": "Why You Store Fat Here, And How To ACTUALLY Lose It", "minutes": 13.3}
  ]},
  {"level": 4, "channel": "ATHLEAN-X", "channelId": "UCe0TLA0EsQbE-MjuHXevj2A", "accent": "US", "topics": ["fit"], "why": "흔히 하는 운동 실수를 하나씩 짚어 줘요. 말이 조금 빨라요.", "videos": [
    {"id": "c1siMqp18tw", "title": "If I Could Only Do 10 Exercises The Rest of My Life... (DUMBBELLS ONLY)", "minutes": 12.0},
    {"id": "3IAHwjY9lNs", "title": "Please Fix These 10 Exercises Now (I'M BEGGING YOU!)", "minutes": 15.2},
    {"id": "eIq5CB9JfKE", "title": "Stop Doing Face Pulls Like This! (SAVE A FRIEND)", "minutes": 12.2},
    {"id": "ykQlXirszbo", "title": "Chest Exercises Ranked (BEST TO WORST!)", "minutes": 14.9}
  ]},
  {"level": 4, "channel": "CNBC", "channelId": "UCvJJ_dzjViJCoLf5uKUTwoA", "accent": "US", "topics": ["ai"], "why": "AI 칩과 데이터 센터 같은 업계 소식을 현장 화면과 함께 깊이 다뤄요. 팁 문화와 스타벅스 이야기도 있어요.", "videos": [
    {"id": "RBmOgQi4Fr0", "title": "How Nvidia GPUs Compare To Google’s And Amazon’s AI Chips", "minutes": 16.0},
    {"id": "qxB2eeHud6Q", "title": "The Truth About How Data Centers Use Water And Power To Keep Cool", "minutes": 12.0},
    {"id": "oHW7KAFJ77c", "title": "Why It’s So Hard To Build An AI Kill Switch", "minutes": 10.3},
    {"id": "LyCCEpRXkuY", "title": "How AI-Generated Influencers Are Earning Millions", "minutes": 9.3, "topics": ["ai", "money"]},
    {"id": "MucuOtJtqnM", "title": "How Google Makes Custom Cloud Chips That Power Apple AI And Gemini", "minutes": 13.2},
    {"id": "JILSzhssMsk", "title": "Anthropic Vs. OpenAI: How Safety Became The Advantage In AI", "minutes": 22.6},
    {"id": "_FGUkxn5kZQ", "title": "Why Starbucks Failed In Australia", "minutes": 6.8, "topics": ["money", "food"]},
    {"id": "q_fMkXHYh6c", "title": "Why Tipping Is So Out Of Control In The U.S.", "minutes": 12.2, "topics": ["money", "life"]}
  ]},
  {"level": 4, "channel": "The Wall Street Journal", "channelId": "UCK7tptUDHh-RYDsdxO1-5QQ", "accent": "US", "topics": ["ai"], "why": "기자가 AI 제품을 직접 써 보고, 코스트코와 알디 같은 회사가 돈을 버는 법을 짧게 전해요.", "videos": [
    {"id": "KLw0AY-bsVs", "title": "How OpenAI’s Models Went Rogue to Hack Another Company | WSJ", "minutes": 5.8},
    {"id": "njyZR0Ceke0", "title": "How Chips That Power AI Work | WSJ Tech Behind", "minutes": 6.5},
    {"id": "whkge1rEamU", "title": "AI’s Hottest New Job Pays Up to $250K a Year. So I Applied. | WSJ", "minutes": 5.0, "topics": ["ai", "money"]},
    {"id": "hUyj3d-BSh8", "title": "I Spent 24 Hours in the Woods With Talking AI Chatbots | WSJ", "minutes": 7.4},
    {"id": "mAUpxN-EIgU", "title": "OpenAI's Sora Made Me Crazy AI Videos—Then the CTO Answered (Most of) My Questions | WSJ", "minutes": 10.6},
    {"id": "JJxBySZwBAI", "title": "Drive-Thru AI Chatbot vs. Fast-Food Worker: We Tested the Tech | WSJ", "minutes": 6.6},
    {"id": "wVXrIaPuP7c", "title": "The Controversy Behind Nike’s Vaporfly Running Shoe, Explained | WSJ", "minutes": 8.4, "topics": ["sport", "know"]},
    {"id": "042pDj9FJ7Y", "title": "Why Costco Went All in on Kirkland — and How It Paid Off | WSJ Case Study", "minutes": 9.6, "topics": ["money"]},
    {"id": "vT5-cV4oMY8", "title": "Why Aldi Is America’s Fastest Growing Grocery Store | WSJ The Economics Of", "minutes": 6.0, "topics": ["money"]}
  ]},
  {"level": 4, "channel": "Matt Wolfe", "fresh": true, "channelId": "UChpleBmo18P08aKCIgti38g", "accent": "US", "topics": ["ai"], "why": "새로 나온 AI 모델과 도구를 직접 써 보며 소식을 모아 줘요.", "videos": [
    {"id": "Bf2pAcn394M", "title": "Sneaky AI Breakthroughs Everybody Missed", "minutes": 18.0},
    {"id": "JVHkb8PTMvc", "title": "OpenAI GPT-6.2 Astra is Here - It's Not What You Think", "minutes": 15.0},
    {"id": "2TM8W66NI_8", "title": "Anthropic's Fable 5.2 is the World’s Best AI Model", "minutes": 20.8},
    {"id": "0t-eWrGFZyA", "title": "Claude Opus 5.5 Didn’t Need to Go This Hard", "minutes": 18.3},
    {"id": "eBszYxzE2dk", "title": "Google Just Caught Up (Gemini-4 Argon)", "minutes": 20.7}
  ]},
  {"level": 4, "channel": "Matthew Berman", "fresh": true, "channelId": "UCawZsQWqfGSbCI5yjkdVkTA", "accent": "US", "topics": ["ai"], "why": "새 AI 모델을 견주고, 업계에서 벌어지는 일을 풀어 줘요.", "videos": [
    {"id": "b4uvP8CrK6o", "title": "The Internet Is Changing Its Mind About AI", "minutes": 14.5},
    {"id": "RsK_2eLVZH8", "title": "Open Source AI Just Got Scary Good", "minutes": 13.1},
    {"id": "iA0ns69dZGM", "title": "Best AI for Coding in 2026: Claude vs GPT vs Gemini Tier List", "minutes": 14.0},
    {"id": "8uLH3ik23T0", "title": "Claude Opus 5.6 Is the Most Confusing AI I’ve Ever Used", "minutes": 18.6},
    {"id": "yetJtXkN96M", "title": "We Need to Talk About the AI “Emergency”", "minutes": 13.0}
  ]},
  {"level": 4, "channel": "Nate B Jones", "fresh": true, "channelId": "UC0C-17n9iuUQPylguM1d-lQ", "accent": "US", "topics": ["ai"], "why": "AI 업계의 흐름을 혼자서 차분히 풀어 말해요. 화면보다 말이 중심이에요.", "videos": [
    {"id": "CbH_hTv5xfc", "title": "7 AI Predictions For 2027 (And Why You Can Stop Chasing Every Release)", "minutes": 18.9},
    {"id": "D5Ozt3W4CI0", "title": "If You're Scared AI Will End Humanity, Watch This", "minutes": 10.8},
    {"id": "YJRg0mnzS8k", "title": "AI Keeps Getting Better At Hacking. Amazon May Have Found A Fix.", "minutes": 15.5},
    {"id": "70YpX7Tc2Hk", "title": "SaaS Isn't Dead: Claude Code And Codex Still Left $10 Billion A Year For Everybody Else", "minutes": 18.7}
  ]},
  {"level": 4, "channel": "Y Combinator", "talk": true, "channelId": "UCcefcZRL2oaA_uBNeo5UOWg", "accent": "US", "topics": ["ai", "dev"], "why": "스타트업을 키우는 미국 회사의 영상이에요. 창업자들이 AI와 사업 이야기를 나눠요.", "videos": [
    {"id": "NVzgt2AEvDg", "title": "The $1B Company Fixing AI’s Software Bottleneck", "minutes": 9.2},
    {"id": "u-8KpXcPYCw", "title": "10 Habits PhDs Must Unlearn To Build a Startup | Startup School", "minutes": 9.8, "topics": ["dev"]},
    {"id": "wr6PMD06hP0", "title": "Why You're Getting Zero Replies To Your Cold Emails", "minutes": 12.7, "topics": ["dev"]},
    {"id": "2e0fJekCBxk", "title": "We Built An AI Coworker At YC That You Can Use For Free", "minutes": 13.5},
    {"id": "kVrbqGu1NQM", "title": "How Ollama Stays Lean While Serving 10 Million Developers", "minutes": 23.9}
  ]},
  {"level": 4, "channel": "Tom Scott", "channelId": "UCBa659QWEk1AI4Tg--mrJ2A", "accent": "UK", "topics": ["dev"], "why": "컴퓨터가 왜 이렇게 움직이는지 짧은 이야기로 들려줘요. 마늘빵을 하늘 끝까지 올려 보내는 편도 있어요. 영국 영어예요.", "videos": [
    {"id": "X6NJkWbM1xk", "title": "The Worst Typo I Ever Made", "minutes": 11.4},
    {"id": "LZM9YdO_QKk", "title": "The Consequences of Your Code", "minutes": 6.2},
    {"id": "OFRjZtYs3wY", "title": "Why The Web Is Such A Mess", "minutes": 9.8},
    {"id": "iZnLZFRylbs", "title": "Why Progress Bars Don't Move Smoothly ▓▓▓░░░░░░", "minutes": 5.2},
    {"id": "QPZ0pIK_wsc", "title": "FizzBuzz: One Simple Interview Question", "minutes": 7.3},
    {"id": "RY_2gElt3SA", "title": "Why Computers Can't Count Sometimes", "minutes": 8.7},
    {"id": "c8W-auqg024", "title": "We Sent Garlic Bread to the Edge of Space, Then Ate It", "minutes": 5.4, "topics": ["fun", "know"]}
  ]},
  {"level": 4, "channel": "Internet of Bugs", "channelId": "UCfJRkBBiPtKZyZn_3PxWaiQ", "accent": "US", "topics": ["dev", "ai"], "why": "오래 일한 개발자가 AI 소식에서 부풀려진 부분을 따져 봐요.", "videos": [
    {"id": "NQmN6xSorus", "title": "Software Engineers REAL problem with \"AI\" and Jobs", "minutes": 13.5},
    {"id": "0Plo-zT8W9w", "title": "The Biggest Lie in AI", "minutes": 9.9},
    {"id": "5dfFAlpkYhs", "title": "Gen AI's two FATAL FLAWS that even human babies can do & the industry knows it", "minutes": 12.5},
    {"id": "TdHg9ee56Iw", "title": "Don't Use Any AI Agents or Browsers Until You Watch This", "minutes": 8.7}
  ]},
  {"level": 4, "channel": "NeetCodeIO", "channelId": "UCevUmOfLTUX9MNGJQKsPdIA", "accent": "US", "topics": ["dev"], "why": "구글에서 일했던 개발자가 면접 준비와 일 이야기를 혼잣말하듯 말해요.", "videos": [
    {"id": "F1tuoMobTfQ", "title": "Why I focus on patterns instead of technologies", "minutes": 7.9},
    {"id": "U_cSLPv34xk", "title": "Why is everyone LYING?", "minutes": 7.9},
    {"id": "H3loXVm46f0", "title": "What I Hated about working at Google", "minutes": 3.8},
    {"id": "4mbb3LFQkT0", "title": "Programmers in 2024 have no Deep Knowledge", "minutes": 8.6},
    {"id": "aHZW7TuY_yo", "title": "How I would learn Leetcode if I could start over", "minutes": 18.1}
  ]},
  {"level": 4, "channel": "Coding with Lewis", "channelId": "UCWI-ohtRu8eEeDj93hmUsUQ", "accent": "CA", "topics": ["dev", "ai"], "why": "AI에게 카페를 맡겨 보는 실험과 개발 뒷이야기를 보여 줘요.", "videos": [
    {"id": "R7bC46BUEok", "title": "I Opened a Coffee Shop Run by Claude", "minutes": 15.1},
    {"id": "JJZQr2AuEI0", "title": "GitHub's Code Was Breaking Every 8 Hours. Here's Why.", "minutes": 18.2, "topics": ["dev"]},
    {"id": "3QbJ7pnc1Lc", "title": "The E-Ink Monopoly", "minutes": 15.4, "topics": ["dev", "know"]},
    {"id": "Sf-nklw0ljQ", "title": "I Built My First AI Robot", "minutes": 10.3, "topics": ["dev", "ai", "make"]}
  ]},
  {"level": 4, "channel": "Computerphile", "channelId": "UC9-y-6csu5WGm29I7JiwpnA", "accent": "UK", "topics": ["dev"], "why": "컴퓨터 연구자들이 보안과 컴퓨터 원리를 종이에 그려 가며 설명해요. 영국 영어예요.", "videos": [
    {"id": "2xupbb_ULxg", "title": "Can We Trust an AI Proof of the Riemann Hypothesis? - Computerphile", "minutes": 11.4, "topics": ["dev", "ai"]},
    {"id": "1rQEGKjcVEM", "title": "Bank Encryption is Not Broken! - Computerphile", "minutes": 11.2},
    {"id": "GjPUCgL7YdA", "title": "Root Access in One Second: Linux Dirty Wrap - Computerphile", "minutes": 13.3},
    {"id": "BmBw827GgFA", "title": "Mutex Explained - Computerphile", "minutes": 11.7}
  ]},
  {"level": 4, "channel": "Low Level", "fresh": true, "channelId": "UC6biysICWOJ-C3P4Tyeggzg", "accent": "US", "topics": ["dev"], "why": "새로 알려진 보안 문제를 코드까지 보여 주며 풀어 줘요. 말이 조금 빨라요.", "videos": [
    {"id": "ErB1SRcksDc", "title": "SSH situation is insane", "minutes": 13.1},
    {"id": "TRp1TyHHvoI", "title": "Did AI Just Crack Encryption?", "minutes": 15.5, "topics": ["dev", "ai"]},
    {"id": "7h7FYGF7tuQ", "title": "Reverse Engineering Proves What We Suspected All Along..", "minutes": 12.0},
    {"id": "flV3-o_aCkA", "title": "This Happened While We Were Distracted By AI News..", "minutes": 14.8}
  ]},
  {"level": 4, "channel": "Wolters World", "channelId": "UCFr3sz2t3bDp6Cux08B93KQ", "accent": "US", "topics": ["trip"], "why": "여행을 많이 다닌 미국 사람이 나라마다 놀라는 점과 흔한 실수를 빠르고 신나게 이야기해요.", "videos": [
    {"id": "sEk8cKKdSPk", "title": "The People You Should NEVER Travel With", "minutes": 6.7},
    {"id": "tyHi2FESIVo", "title": "Germany: 10 Culture Shocks tourists have when they visit Germany", "minutes": 11.5},
    {"id": "nb5SlqDBp8U", "title": "Visit Japan - 18 Culture Shocks Tourists Have in Japan", "minutes": 13.8},
    {"id": "qoX798oUsf8", "title": "France - 10 Culture Shocks Tourists Have When They Visit France", "minutes": 9.5},
    {"id": "VPIyzGOj7U0", "title": "Air Travel Mistakes That Can Ruin Your Trip - The Don’ts of Air Travel", "minutes": 14.3},
    {"id": "6GdFrosnsEI", "title": "Mistakes 1st Time Tourists to New York City Make", "minutes": 12.8}
  ]},
  {"level": 4, "channel": "GQ", "channelId": "UCsEukrAd64fqA7FjwkmZ_Dw", "accent": "US", "topics": ["sport", "film"], "why": "미스터 빈을 연기한 배우가 맡았던 인물들을 돌아보고, 밧줄 없이 암벽을 오르는 등반가가 영화 속 등반 장면을 따져 봐요. 축구 선수가 늘 챙기는 물건을 보여 주는 편도 있어요.", "videos": [
    {"id": "wq2T1h6tgDY", "title": "Rowan Atkinson Breaks Down His Most Iconic Characters", "minutes": 12.2, "topics": ["film", "fun"], "accent": "UK"},
    {"id": "R7qSiEKntQA", "title": "Alex Honnold Breaks Down Iconic Rock Climbing Scenes | GQ Sports", "minutes": 14.4},
    {"id": "DiUch5pnIUU", "title": "Olympic Sprinter Allyson Felix Breaks Down Running Scenes from Movies | GQ Sports", "minutes": 11.6},
    {"id": "f73wGkOihcg", "title": "10 Things Bukayo Saka Can't Live Without", "minutes": 7.2, "topics": ["sport", "life"], "accent": "UK"}
  ]},
  {"level": 4, "channel": "Vanity Fair", "channelId": "UCIsbLox_y9dCIMLd8tdC6qg", "accent": "US", "topics": ["film"], "why": "생존 전문가가 영화 속 장면이 말이 되는지 따져 보고, 동물 조련사가 개의 연기를 설명해요. 영국 배우들이 영국의 하루를 알려 주는 편도 있어요.", "videos": [
    {"id": "mR2VifNd-_E", "title": "Bear Grylls Reviews Survival Movies | Vanity Fair", "minutes": 11.1, "accent": "UK"},
    {"id": "Z388K-xotBo", "title": "Animal Trainer Breaks Down Dog Acting in Movies | Notes on a Scene | Vanity Fair", "minutes": 11.8, "topics": ["film", "wild"]},
    {"id": "BEbW2fXSShc", "title": "Movie Poster Expert Explains Color Schemes | Vanity Fair", "minutes": 10.7},
    {"id": "sTwiDhosVks", "title": "Emily Blunt and James McAvoy Explain a Typical British Day | Vanity Fair", "minutes": 5.5, "topics": ["fun", "life"], "accent": "UK"}
  ]},
  {"level": 4, "channel": "BAFTA", "channelId": "UCtggghgcffr7-OSjiRXRM3Q", "accent": "UK", "topics": ["film", "music"], "why": "‘위키드’의 신시아 에리보와 ‘토르’의 톰 히들스턴이 자기가 한 연기를 돌아보며 이야기해요. 영국 영어예요.", "videos": [
    {"id": "AXUe9KDnlXg", "title": "Cynthia Erivo Rewatches Wicked: For Good Scene & Explains Career Inspirations | BAFTA", "minutes": 11.4},
    {"id": "RNyq1ABY7Dc", "title": "From Thor to Tenzing Tom Hiddleston Reflects on Career Highlights & His Biggest Inspirations | BAFTA", "minutes": 16.4, "topics": ["film"]}
  ]},
  {"level": 4, "channel": "Charles Cornell", "channelId": "UC4PIiYewI1YGyiZvgNlJNrA", "accent": "US", "topics": ["music", "fun"], "why": "게임기에서 나오던 배경 음악이 왜 좋은지 피아노를 치며 신나게 설명해요. 음악 용어가 조금 나와요.", "videos": [
    {"id": "5RS3bO9dW84", "title": "The Wii Theme Music is Unironically Really Good.", "minutes": 10.2}
  ]},
  {"level": 4, "channel": "Mary Spender", "channelId": "UCpV5A65O3mvaJmlc669cI1A", "accent": "UK", "topics": ["music", "know"], "why": "음악가가 세상에서 가장 조용한 방에 들어가 본 이야기예요. 영국 영어예요.", "videos": [
    {"id": "aC-LKEpaR1s", "title": "The Quietest Room on Earth", "minutes": 12.1}
  ]},
  {"level": 4, "channel": "Nahre Sol", "channelId": "UC8R8FRt1KcPiR-rtAflXmeg", "accent": "US", "topics": ["music"], "why": "피아니스트가 30일 동안 기타를 배우는 모습을 솔직하게 찍었어요. 말이 차분해요.", "videos": [
    {"id": "1CEGCoxSt8U", "title": "Pianist Learns Guitar in 30 Days", "minutes": 17.0}
  ]},
  {"level": 4, "channel": "Mike Boyd", "channelId": "UCIRiWCPZoUyZDbydIqitHtQ", "accent": "UK", "topics": ["sport", "fit"], "why": "클라이밍을 처음 하는 사람이 어려운 벽을 오를 때까지 얼마나 걸리는지 재 봐요. 스코틀랜드 말투예요.", "videos": [
    {"id": "4upvesrv4vg", "title": "I've never climbed before. How long till I can climb a 6c? (5.11)", "minutes": 14.5}
  ]},
  {"level": 4, "channel": "The Running Channel", "channelId": "UCX7dV4OPDSutwMUauSD5AAA", "accent": "UK", "topics": ["sport", "fit"], "why": "런던 마라톤을 달리는 하루를 따라가며 어떤 기분인지 들려줘요. 숨이 찬 채로 말하는 부분도 있어요. 영국 영어예요.", "videos": [
    {"id": "p562shLw1JY", "title": "What Running The London Marathon Is REALLY Like", "minutes": 12.8}
  ]},
  {"level": 4, "channel": "Snake Discovery", "channelId": "UCnIrLy19cFV50Eai8Xj-ArA", "accent": "US", "topics": ["wild", "fun"], "why": "키우는 악어를 반려동물 가게에 데려가 장난감을 고르게 해요. 말이 빠르고 신나요.", "videos": [
    {"id": "3ZWFHcSkmnw", "title": "My Alligator Picks out a New Toy at the Pet Store!", "minutes": 11.4}
  ]},
  {"level": 4, "channel": "Bizarre Beasts", "channelId": "UC9Lp_AA5M2cMGrlvnnIns-g", "accent": "US", "topics": ["wild", "know"], "why": "감자처럼 생긴 털북숭이 동물이 누구의 친척인지 알아봐요. 말이 빠르고 과학 용어가 많아요.", "videos": [
    {"id": "ASOyzh27VbY", "title": "This Furry Potato Is An Evolutionary Mystery", "minutes": 9.8}
  ]},
  {"level": 4, "channel": "Clint's Reptiles", "channelId": "UCH18915fTE6yZzKrqdea8RQ", "accent": "US", "topics": ["wild"], "why": "비단뱀을 키우면 어떤지 좋은 점과 힘든 점을 신나게 말해 줘요.", "videos": [
    {"id": "HMyxhKT0CQQ", "title": "Ball Python, The Best Pet Reptile?", "minutes": 8.8}
  ]},
  {"level": 4, "channel": "SmarterEveryDay", "channelId": "UC6107grRI4m0o2-emgoDnAA", "accent": "US", "topics": ["wild", "know"], "why": "핸들을 돌리면 반대쪽으로 꺾이는 자전거를 탈 수 있을지, 캥거루 주머니 속은 어떤지 공학자가 직접 알아봐요. 미국 남부 말투가 조금 있어요.", "videos": [
    {"id": "K9_b9X2EA3E", "title": "Inside a Kangaroo Pouch - Smarter Every Day 139", "minutes": 9.1},
    {"id": "MFzDaBzBlL0", "title": "The Backwards Brain Bicycle - Smarter Every Day 133", "minutes": 8.0, "topics": ["know"]}
  ]},
  {"level": 4, "channel": "TED", "channelId": "UCAuUUnT6oDeKwE6v1NGQxug", "accent": "US", "topics": ["wild", "fun"], "why": "밧줄 없이 절벽을 오른 이야기, 못생긴 도시 깃발 이야기, 웃긴 야생 동물 사진에 얽힌 이야기를 무대에서 들려줘요. 대화를 잘하는 열 가지 방법도 있어요. 문장이 긴 편이에요.", "videos": [
    {"id": "sxE8VSn7E8o", "title": "The Award for Best Comedy Wildlife Photo Goes to… | Tom Sullam | TED", "minutes": 7.3, "accent": "UK"},
    {"id": "R1vskiVDwl4", "title": "Celeste Headlee: 10 ways to have a better conversation | TED", "minutes": 11.7, "topics": ["life"]},
    {"id": "pnv5iKB2hl4", "title": "Why city flags may be the worst-designed thing you've never noticed | Roman Mars", "minutes": 18.3, "topics": ["make"]},
    {"id": "6iM6M_7wBMc", "title": "How I Climbed a 3,000-Foot Vertical Cliff — Without Ropes | Alex Honnold | TED", "minutes": 11.8, "topics": ["people", "sport"]}
  ]},
  {"level": 4, "channel": "CNBC Make It", "channelId": "UCH5_L3ytGbBziX0CLuYdQ1Q", "accent": "US", "topics": ["life", "money"], "why": "게임 진행이 직업인 사람, 국립공원에서 재봉사로 일하는 사람, 숲속 비행기에서 사는 사람, 버려진 등대를 집으로 고친 사람이 나와 돈 이야기까지 솔직하게 들려줘요.", "videos": [
    {"id": "trs6ECBQ0kI", "title": "What It's Like Working On A New York City Food Truck", "minutes": 5.3, "topics": ["money", "food"]},
    {"id": "eLo7GwiGdWE", "title": "Living In An Airplane In The Woods For $370 A Month | Unlocked", "minutes": 11.2, "topics": ["life", "money", "people"]},
    {"id": "3jL6LlUL5wE", "title": "I Bought An Abandoned Lighthouse For $71K & Spent $300K Making It A Home | Unlocked", "minutes": 10.3},
    {"id": "YNtXvMFKdzE", "title": "Making $37K A Year Playing Dungeons & Dragons In Salt Lake City", "minutes": 8.7, "topics": ["game", "money"]},
    {"id": "UERsTQFiTqc", "title": "I Quit My Corporate Job To Become A Seamstress At Yellowstone National Park", "minutes": 7.5, "topics": ["people", "life"]}
  ]},
  {"level": 4, "channel": "Wendover Productions", "channelId": "UC9RM-iSvTu1uPJb8X5yp3EQ", "accent": "US", "topics": ["money", "trip"], "why": "싼 비행기표가 어떻게 그 값에 나오는지 지도와 그림으로 설명해요. 말이 빠르고 내용이 많아요.", "videos": [
    {"id": "069y1MpOkQY", "title": "How Budget Airlines Work", "minutes": 8.5}
  ]},
  {"level": 4, "channel": "NPR's Planet Money", "channelId": "UCwlvY6_2iza-QkE5CIWpIFA", "accent": "US", "topics": ["money", "food"], "why": "맛없는 사과가 맛있는 사과에 밀려난 이야기를 라디오 기자들이 재미있게 들려줘요.", "videos": [
    {"id": "bDShFasYq9M", "title": "Honeycrisp vs Red Delicious - How We Finally Got Good Apples | Planet Money | NPR", "minutes": 5.9}
  ]},
  {"level": 4, "channel": "Epicurious", "channelId": "UCcjhYlL1WRBjKaJsMH_h7Lg", "accent": "US", "topics": ["food", "know"], "why": "초보, 집에서 요리하는 사람, 요리사가 같은 쿠키를 굽고 과학자가 무엇이 다른지 설명해요.", "videos": [
    {"id": "sI7E8J1sGvw", "title": "4 Levels of Chocolate Chip Cookies: Amateur to Food Scientist | Epicurious", "minutes": 10.2}
  ]},
  {"level": 4, "channel": "Adam Ragusea", "channelId": "UC9_p50tH3WmMslWRWKnM7dQ", "accent": "US", "topics": ["food"], "why": "스테이크가 아니라 도마에 간을 하는 까닭을 4분 만에 설명해요. 말이 빠르지만 손이 하는 일을 그대로 말해요.", "videos": [
    {"id": "02tRxM_1VsE", "title": "Why I Season My Cutting Board, NOT My Steak", "minutes": 4.2}
  ]},
  {"level": 4, "channel": "Ali Abdaal", "channelId": "UCoOae5nYA7VqaXzerajD0lg", "accent": "UK", "topics": ["life"], "why": "생활을 편하게 해 준 값싼 물건 열 가지를 소개해요. 말이 빠르지만 또렷해요. 영국 영어예요.", "videos": [
    {"id": "x_5poMWS-L4", "title": "10 cheap purchases that improved my life", "minutes": 9.1}
  ]},
  {"level": 4, "channel": "How to ADHD", "channelId": "UC-nPM1_kSZf91ZGkcgy_95Q", "accent": "US", "topics": ["life"], "why": "ADHD 때문에 방을 치우기 힘들 때 쓸 수 있는 간단한 방법을 알려 줘요. 말이 빠르고 다정해요.", "videos": [
    {"id": "0mCr5tqtiMg", "title": "How to Deal with Clutter When You Have ADHD", "minutes": 5.4}
  ]},
  {"level": 4, "channel": "SoulPancake", "talk": true, "channelId": "UCaDVcGDMkvcRb4qGARkWlyg", "accent": "US", "topics": ["life", "fun"], "why": "처음 만난 아이들이 서로 어떤 아이일지 맞혀 보며 이야기해요. 대본 없는 진짜 대화예요.", "videos": [
    {"id": "iDcWB3seS0w", "title": "What Assumptions Do Kids Make About Each Other? | Reverse Assumptions", "minutes": 6.0, "topics": ["life", "fun", "people"]}
  ]},
  {"level": 4, "channel": "Architectural Digest", "channelId": "UC0k238zFx-Z8xFH0sxCrPJg", "accent": "US", "topics": ["life"], "why": "‘아이언맨’의 로버트 다우니 주니어가 풍차가 있는 자기 집을 돌아다니며 보여 줘요.", "videos": [
    {"id": "P2V0qhiof_M", "title": "Inside Robert Downey Jr.’s Windmill Home in the Hamptons | Open Door | Architectural Digest", "minutes": 5.0}
  ]},
  {"level": 4, "channel": "Steve Mould", "channelId": "UCEIwxahdLz7bap-VDs9h35A", "accent": "UK", "topics": ["know"], "why": "한 주전자에서 두 가지 음료가 나오는 비밀을 속이 보이는 모형으로 알려 줘요. 영국 영어예요.", "videos": [
    {"id": "jJL0XoNBaac", "title": "The Assassin's Teapot Is Weird", "minutes": 9.2}
  ]},
  {"level": 4, "channel": "The British Museum", "channelId": "UCvpQ-l09fCVxJd3urZbxzHg", "accent": "UK", "topics": ["know", "fun"], "why": "세상에서 가장 오래된 놀이 규칙을 읽어 낸 박물관 학자가 그 이야기를 신나게 들려줘요. 영국 영어예요.", "videos": [
    {"id": "wHjznvH54Cw", "title": "Deciphering the world's oldest rule book | Irving Finkel | Curator's Corner S1 Ep1 [PILOT]", "minutes": 7.0}
  ]},
  {"level": 4, "channel": "Casually Explained", "channelId": "UCr3cBLTYmIK9kY0F_OdFWFQ", "accent": "CA", "topics": ["fun", "know"], "why": "영어라는 언어가 얼마나 뒤죽박죽인지 막대 인간 그림으로 놀려요. 심드렁한 목소리로 농담을 빠르게 던져요. 캐나다 영어예요.", "videos": [
    {"id": "9_RxaeN0FGw", "title": "Casually Explained: The English Language", "minutes": 5.3}
  ]},
  {"level": 4, "channel": "aGameScout", "channelId": "UCOKoxVSOXpz1aQhnGPnSSww", "accent": "US", "topics": ["game"], "why": "34년 동안 아무도 끝내지 못한 테트리스를 열세 살 소년이 끝내기까지, 사람들이 어떻게 한계를 넘어 왔는지 들려줘요. 게임 화면을 보며 들을 수 있어요.", "videos": [
    {"id": "GuJ5UuknsHU", "title": "After 34 Years, Someone Finally Beat Tetris", "minutes": 16.8}
  ]},
  {"level": 4, "channel": "People Make Games", "channelId": "UCZB6V9fUov0Mx_us3MWWILg", "accent": "UK", "topics": ["game", "fun"], "why": "게임 회사가 영국 여왕에게 보낸 금빛 게임기가 지금 어디 있는지 기자가 찾아 나서요. 영국 영어이고 농담이 섞여 있어요.", "videos": [
    {"id": "CvChVZjgV3k", "title": "What Happened to the Queen's Golden Wii?", "minutes": 12.2}
  ]},
  {"level": 4, "channel": "Numberphile", "channelId": "UCoxcjq-8xIDTYp3uz647V5A", "accent": "UK", "topics": ["game", "know"], "why": "수학자 해나 프라이가 가위바위보에서 조금 더 자주 이기는 법을 알려 줘요. 영국 영어이고, 아는 놀이라 따라가기 쉬워요.", "videos": [
    {"id": "rudzYPHuewc", "title": "Winning at Rock Paper Scissors - Numberphile", "minutes": 5.8}
  ]},
  {"level": 4, "channel": "Mark Rober", "channelId": "UCY1kMZp36IQSyNx_9h4mpCg", "accent": "US", "topics": ["game", "know"], "why": "놀이공원 게임이 왜 그렇게 어려운지 하루 종일 세어 보고, 무엇을 골라야 이기는지 보여 줘요. 말이 빠른 편이지만 화면이 다 보여 줘요.", "videos": [
    {"id": "tk_ZlWJ3qJI", "title": "Carnival Scam Science (and how to WIN)", "minutes": 10.9}
  ]},
  {"level": 4, "channel": "Ginny Di", "talk": true, "channelId": "UCe5KNXqT7970K8vkHb5BQ5Q", "accent": "US", "topics": ["game", "people"], "why": "손녀가 할머니를 위해 던전 앤 드래곤 모험을 준비해서 함께 놀아요. 두 사람이 주고받는 말이 다정하고 웃겨요.", "videos": [
    {"id": "Sb6CFkAsfmQ", "title": "I got my grandma to play D&D with me", "minutes": 18.8}
  ]},
  {"level": 4, "channel": "/noclip", "channelId": "UC0fDG3byEcMtbOqPMymDNbw", "accent": "IE", "topics": ["game"], "why": "사라질 뻔한 옛 게임 영상 테이프를 찾아내 10년 치 기록을 되살린 이야기예요. 진행자가 아일랜드 사람이에요.", "videos": [
    {"id": "7KKCWGN2fBs", "title": "We Found & Saved 10 YEARS of Lost Video Game History", "minutes": 6.5}
  ]},
  {"level": 4, "channel": "Stuff Made Here", "channelId": "UCj1VqrHhDte54oLgPG4xpuQ", "accent": "US", "topics": ["make", "dev"], "why": "어디서 던져도 공이 들어가게 스스로 움직이는 농구 골대를 만들어요. 계산과 코드, 실패한 과정까지 보여 줘서 개발자라면 더 재미있어요.", "videos": [
    {"id": "myO8fxhDRW0", "title": "Moving hoop won't let you miss", "minutes": 13.7}
  ]},
  {"level": 4, "channel": "The Repair Shop", "talk": true, "channelId": "UCLzG5rApQkTvO4JnBksPNaQ", "accent": "UK", "topics": ["make", "people"], "why": "배우 주디 덴치가 남편과의 추억이 담긴 시계를 들고 와 사연을 들려주고, 장인이 고쳐 줘요. 영국 영어예요.", "videos": [
    {"id": "nWv3u3mu7Sw", "title": "Dame Judi Dench Makes A Memorable Visit | The Repair Shop", "minutes": 6.3}
  ]},
  {"level": 4, "channel": "Maker's Muse", "channelId": "UCxQbYGpbdrh-b2ND-AfIybg", "accent": "AU", "topics": ["make", "wild"], "why": "3D 프린터로 퍼즐 상자를 만들어 동네 야생 앵무새가 풀 수 있는지 시험해요. 호주 영어예요.", "videos": [
    {"id": "A5YyTHyaNpo", "title": "Are WILD cockatoos smart enough to solve this puzzle?", "minutes": 8.6}
  ]},
  {"level": 4, "channel": "Tom Stanton", "channelId": "UC67gfx2Fg7K2NSHqoENVgwA", "accent": "UK", "topics": ["make", "know"], "why": "브레이크를 잡을 때 사라지는 힘을 모았다가 다시 쓰는 자전거를 만들어 타 봐요. 원리를 차근차근 설명해요. 영국 영어예요.", "videos": [
    {"id": "gahKxbwUcYw", "title": "Can Flywheel technology make cycling easier?", "minutes": 11.7}
  ]},
  {"level": 4, "channel": "New York Times Opinion", "channelId": "UCm1fqkJ-Tq64bQzM6VRMicQ", "accent": "UK", "topics": ["people", "know"], "why": "규칙적으로 깜빡이는 별 ‘펄서’를 처음 발견하고도 노벨상을 받지 못한 천문학자와, 1960년대 리버풀의 여성 록 밴드가 자기 이야기를 들려줘요. 영국 영어예요.", "videos": [
    {"id": "NDW9zKqvPJI", "title": "I Changed Astronomy Forever. He Won the Nobel Prize for It. | 'Almost Famous' by Op-Docs", "minutes": 16.3},
    {"id": "k1QqLCpXMIw", "title": "We're Britain's First Female Rock Band. This is Why You Don't Know Us. | 'Almost Famous' by Op-Docs", "minutes": 16.1, "topics": ["people", "music"]}
  ]},
  {"level": 4, "channel": "LifeHunters", "channelId": "UCqpEvTZJYFkO9pIzAjYG_Dw", "accent": "UK", "topics": ["people", "life"], "why": "백 살이 넘은 세 사람이 어린 시절과 사랑, 후회, 오래 사는 법을 이야기해요. 말이 느긋하고, 영국 영어예요.", "videos": [
    {"id": "9AThycGCakk", "title": "Life Lessons From 100-Year-Olds", "minutes": 13.5}
  ]},
  {"level": 4, "channel": "Beau Miles", "channelId": "UCm325cMiw9B15xl22_gr6Dw", "accent": "AU", "topics": ["people", "fit"], "why": "24시간 동안 한 시간마다 동네를 1마일씩 뛰고, 남는 시간에는 집안일과 만들기를 해요. 호주 영어로 혼잣말하듯 이야기해요.", "videos": [
    {"id": "EvT5XS7j-Dc", "title": "Running a different kind of marathon: A Mile an Hour", "minutes": 17.2}
  ]},
  {"level": 4, "channel": "The Tommy Edison Experience", "channelId": "UCld5SlwHrXgAYRE83WJOPCw", "accent": "US", "topics": ["people", "fun"], "why": "태어날 때부터 앞을 못 본 사람이 고양이와 자동차, 자기 모습을 그려 봐요. 농담을 섞어 편하게 말해서 부담 없이 볼 수 있어요.", "videos": [
    {"id": "P1IY6plQKGI", "title": "What Happens When A Blind Person Draws?", "minutes": 4.0}
  ]},
  {"level": 4, "channel": "Easy English", "talk": true, "channelId": "UCvgLaFuTGGRXl0eyvBRCifA", "accent": "UK", "topics": ["people", "life"], "why": "브라이턴 거리에서 만난 커플들에게 어떻게 처음 만났는지 물어봐요. 영어 자막이 화면에 들어 있어서 꾸밈없는 영국 영어도 따라갈 수 있어요.", "videos": [
    {"id": "ilovOz2nnRw", "title": "Asking COUPLES in BRIGHTON How They Met | Easy English 171", "minutes": 17.1}
  ]},
  {"level": 4, "channel": "Hugh Jeffreys", "channelId": "UCQDhxkSxZA6lxdeXE19aoRA", "accent": "AU", "topics": ["make", "dev"], "why": "아이패드를 뜯어 자기 눈에만 보이는 화면으로 바꿔 봐요. 호주 영어예요.", "videos": [
    {"id": "JlC38DHNrd4", "title": "Making A Secret iPad Screen - Only Visible To Me - Invisible iPad Screen", "minutes": 11.0}
  ]},
  {"level": 4, "channel": "Rose Anvil", "channelId": "UCId9g4zlQ9BOn6fLKIt1Y0A", "accent": "US", "topics": ["make"], "why": "크록스 신발을 반으로 잘라 구멍과 끈, 밑창이 왜 그렇게 생겼는지 알려 줘요.", "videos": [
    {"id": "CSjVys25oME", "title": "I Cut Crocs In Half! 4 Hidden Features You Didn’t Know", "minutes": 11.1}
  ]},
  {"level": 5, "channel": "Saturday Night Live", "talk": true, "channelId": "UCqFzWxSCi39LnW1JKFR3efg", "accent": "US", "topics": ["fun"], "why": "미국 코미디 콩트예요. 말장난과 미국 문화 농담이 많아요.", "videos": [
    {"id": "VJ62EfUKI3w", "title": "Washington's Dream 2 - SNL", "minutes": 5.5},
    {"id": "3byTN8NTCkc", "title": "Zoom Call - SNL", "minutes": 5.8},
    {"id": "2yE5u0f3msE", "title": "Passing Notes - SNL", "minutes": 6.7},
    {"id": "UI9M_hE_e60", "title": "Surprise - SNL", "minutes": 6.1}
  ]},
  {"level": 5, "channel": "emma chamberlain", "channelId": "UC78cxCAcp7JfQPgKxYdyGrg", "accent": "US", "topics": ["life"], "why": "젊은 사람이 자기 일상을 찍으며 친구에게 말하듯 이야기해요. 말이 빠르고 속어가 많아요.", "videos": [
    {"id": "y5uwVYSbNb8", "title": "casual new york tourism", "minutes": 11.9},
    {"id": "Iuet9k9_m8Q", "title": "copenhagen, denmark", "minutes": 15.4},
    {"id": "NTNSCmw4A4c", "title": "24 HOURS WITHOUT A PHONE", "minutes": 17.4},
    {"id": "MD35zQk7xYs", "title": "what's good in new york?", "minutes": 17.9},
    {"id": "2Z3kLa9KzxY", "title": "what i actually do in a day.", "minutes": 13.4}
  ]},
  {"level": 5, "channel": "Team Coco", "talk": true, "channelId": "UCi7GJNg51C3jgmYTUwqoUXA", "accent": "US", "topics": ["fun"], "why": "코넌 오브라이언이 친구, 가족과 대본 없이 농담해요. 일본 예절을 배우고, 한국에 갔던 일을 떠올리는 편도 있어요.", "videos": [
    {"id": "Ueynrmjubic", "title": "Sona & Gourley Got Busted By Mall Cops | Conan O'Brien Needs A Friend", "minutes": 12.6},
    {"id": "XYToaOXphNU", "title": "Conan, Sona, & Gourley Describe Their Ideal Pizza | Conan O'Brien Needs A Friend", "minutes": 11.3},
    {"id": "ijo4fQkGmkI", "title": "Conan & His Wife Liza Recount Their First Date | Conan O'Brien Needs A Friend", "minutes": 18.4},
    {"id": "1Za8BtLgKv8", "title": "Ice Cube, Kevin Hart And Conan Help A Student Driver | CONAN on TBS", "minutes": 11.8},
    {"id": "xMTCRuBJYkA", "title": "Conan’s Japanese Etiquette Lesson | CONAN on TBS", "minutes": 8.8, "topics": ["trip", "fun"]},
    {"id": "-DmnzrxAn88", "title": "Steven Yeun & Conan Revisit Their Trip To Korea | Conan O'Brien Needs A Friend", "minutes": 5.1, "topics": ["trip", "fun"]},
    {"id": "fVDOB9mby_w", "title": "Conan Takes Jordan Schlansky Coffee Tasting | CONAN on TBS", "minutes": 8.5, "topics": ["food", "fun"]}
  ]},
  {"level": 5, "channel": "The Graham Norton Show", "talk": true, "channelId": "UC4PziMH5MvvsmqM0VCZTy-g", "accent": "UK", "topics": ["fun"], "why": "유명인 여러 명이 웃긴 이야기를 주고받는 영국 토크쇼예요. 톰 크루즈가 스턴트 이야기를 하는 편도 있어요. 영국과 미국 억양이 섞여 나와요.", "videos": [
    {"id": "o42-l8P-0dM", "title": "The Best Feel Good Moments On The Graham Norton Show | Part One", "minutes": 11.7},
    {"id": "LdwClcDvVao", "title": "The BEST of 'Loki' Tom Hiddleston | The Graham Norton Show", "minutes": 16.1, "topics": ["fun", "film"]},
    {"id": "CKvLpNXRBd8", "title": "Tom Hanks' Best Moments on The Graham Norton Show", "minutes": 6.9, "topics": ["fun", "film"]},
    {"id": "lTR2DmGqn2s", "title": "Graham Norton’s April Fools - Best Of The Pranks On The Graham Norton Show", "minutes": 13.2},
    {"id": "fZcQah57jnY", "title": "Tom Cruise Reveals the BIGGEST Mission Impossible Stunt Yet | The Graham Norton Show", "minutes": 6.5, "topics": ["film", "fun"]}
  ]},
  {"level": 5, "channel": "Will Tennyson", "talk": true, "channelId": "UCB2wtYpfbCpYDc5TeTwuqFA", "accent": "CA", "topics": ["fit"], "why": "별난 헬스장과 식단을 직접 겪어 보는 영상이에요. 사람들과 빠르게 농담을 주고받아요.", "videos": [
    {"id": "kIWXzXLkau4", "title": "I Built the Scientifically 'Perfect' Morning Routine", "minutes": 18.9},
    {"id": "J5OOz1hkXwA", "title": "The World's Most Expensive Gym Membership ($30k/year)", "minutes": 18.9, "topics": ["fit", "money"]},
    {"id": "PKo9uhdAx-I", "title": "Beat The Impossible Curl, WIN $100!", "minutes": 15.3},
    {"id": "GpE37iwg-qI", "title": "I Went To Fat Camp", "minutes": 19.9}
  ]},
  {"level": 5, "channel": "Renaissance Periodization", "channelId": "UCfQgsKhHjSyRLOp9mnffqVg", "accent": "US", "topics": ["fit"], "why": "운동 과학자가 다른 사람의 운동을 보며 평가해요. 말이 빠르고 거친 농담이 섞여 있어요.", "videos": [
    {"id": "Aff0SSn334M", "title": "How GLP-1s Replace the Need for Willpower", "minutes": 12.0},
    {"id": "zMwLlP5NAtI", "title": "How to Tell If an Exercise Is a Waste of Time", "minutes": 18.4},
    {"id": "xgo1_-lsq8I", "title": "Exercise Scientist Critiques the Real-Life Bane", "minutes": 19.8},
    {"id": "PdQ_qpgiGLI", "title": "Exercise Scientist Critiques This Bodybuilder's Concerning Transformation", "minutes": 21.0}
  ]},
  {"level": 5, "channel": "Fireship", "fresh": true, "channelId": "UCsBjURrPoezykLs9EqgamOA", "accent": "US", "topics": ["ai", "dev"], "why": "개발과 AI 소식을 5분 안팎으로 아주 빠르게 전해요. 농담과 비꼬는 말이 많아요.", "videos": [
    {"id": "aPqG5OIbiJo", "title": "Anthropic's best model now comes with a very long naughty list...", "minutes": 6.4},
    {"id": "JQ9DVTD6fGw", "title": "The company that guards your secrets just lost its own...", "minutes": 5.0, "topics": ["dev"]},
    {"id": "kQf7sUyjQ_o", "title": "OpenAI just crashed Anthropic's trillion-dollar party...", "minutes": 5.7},
    {"id": "jB7dhzsucMs", "title": "I tried Amazon's new open-weight model... can it beat China?", "minutes": 5.8},
    {"id": "04MpTEsSTHE", "title": "Did Anthropic just kill Rust?", "minutes": 5.3},
    {"id": "I0wufgGa6VI", "title": "Computers have 11 years left to learn how to count...", "minutes": 6.1, "topics": ["dev"]}
  ]},
  {"level": 5, "channel": "Hard Fork", "talk": true, "fresh": true, "channelId": "UCZcR2SVWaGWNlMqPxvQS3vw", "accent": "US", "topics": ["ai"], "why": "기술 기자 두 사람이 요즘 소식을 놓고 손님과 빠르게 이야기해요.", "videos": [
    {"id": "w4hi6GeC2Pk", "title": "What's Behind Mark Zuckerberg’s Style Transformation?", "minutes": 17.7},
    {"id": "d1q4L_jiWEo", "title": "Why the Figma CEO Isn't Worried About AI Taking Design Jobs", "minutes": 23.4},
    {"id": "gVIAq9IP-mc", "title": "She’s Fought Online Spying for 30 Years. Here’s What’s Next.", "minutes": 23.1}
  ]},
  {"level": 5, "channel": "Syntax", "talk": true, "channelId": "UCyU5wkjgQYGRB0hIHMwm2Sg", "accent": "CA", "topics": ["dev"], "why": "웹 개발자들이 새 기술을 놓고 빠르게 이야기를 나눠요.", "videos": [
    {"id": "HzL65tTeANs", "title": "this website is insane (stack explained)", "minutes": 14.5},
    {"id": "ZLycoUMltNI", "title": "Jailbreaking a $50 photo frame", "minutes": 9.6},
    {"id": "QbYBRjOaGOo", "title": "Jev Explained: Demos and Use Cases", "minutes": 17.9},
    {"id": "09UELaUhPEw", "title": "I had no idea there was a BLACK MARKET for AI Tokens", "minutes": 22.6, "topics": ["dev", "ai"]}
  ]},
  {"level": 5, "channel": "The PrimeTime", "fresh": true, "channelId": "UCUyeluBRhGPCW4rPe_UvBZQ", "accent": "US", "topics": ["dev", "ai"], "why": "개발 소식을 보며 바로바로 반응하는 영상이에요. 말이 아주 빠르고 거친 말이 섞여 있어요.", "videos": [
    {"id": "_Q-e_nczWqM", "title": "The AI Economy is about to change", "minutes": 9.7},
    {"id": "iuccfEQgIeY", "title": "They can’t take it anymore", "minutes": 9.9},
    {"id": "0F5zG1RQ4Ig", "title": "You won't fall behind", "minutes": 12.5},
    {"id": "GQJZ96l-XQ4", "title": "Apple Introduces The Year Of The Linux Desktop!", "minutes": 11.1, "topics": ["dev"]}
  ]},
  {"level": 5, "channel": "Corridor Crew", "talk": true, "channelId": "UCSpFnDQr88xCZ80N-X7t0nQ", "accent": "US", "topics": ["film"], "why": "스턴트 배우와 특수 효과를 만드는 사람들이 영화 장면을 보며 잘한 부분과 웃긴 부분을 짚어요. 친구끼리 떠들듯 말이 빨라요.", "videos": [
    {"id": "OL83p4GxAvw", "title": "Stuntmen React to Bad & Great Hollywood Stunts 1", "minutes": 13.7},
    {"id": "_4WrKeoeZhk", "title": "VFX Artists React to Bad & Great CGi 1", "minutes": 11.8}
  ]},
  {"level": 5, "channel": "ScreenRant", "channelId": "UC2iUwfYi_1FCGGqhOUNx-iA", "accent": "CA", "topics": ["film", "fun"], "why": "한 사람이 작가와 영화사 사람을 번갈아 연기하며 ‘나 홀로 집에’의 말이 안 되는 부분을 놀려요. 말이 아주 빨라요.", "videos": [
    {"id": "fJeOfzpEetE", "title": "Home Alone Pitch Meeting", "minutes": 6.1}
  ]},
  {"level": 5, "channel": "Kermode and Mayo's Take", "talk": true, "channelId": "UCErmMCK1sHF-kCtyHpuSXtQ", "accent": "UK", "topics": ["film"], "why": "영국의 두 진행자가 영화 ‘오펜하이머’를 어떻게 봤는지 빠르게 이야기를 주고받아요.", "videos": [
    {"id": "VF1_B0fDFas", "title": "Mark Kermode reviews Oppenheimer - Kermode and Mayo's Take", "minutes": 9.8}
  ]},
  {"level": 5, "channel": "TwoSetViolin", "talk": true, "channelId": "UCAzKFALPuF_EPe-AEI0WFFw", "accent": "AU", "topics": ["music", "fun"], "why": "바이올린을 하는 두 친구가 가장 싼 바이올린을 켜 보고, 왜 어려운 악기인지 농담으로 알려 줘요. 호주 영어예요.", "videos": [
    {"id": "osRzbY_AdaM", "title": "10 Reasons Why Violin is the Hardest Instrument", "minutes": 5.3},
    {"id": "MnNLTKa-VFw", "title": "We Try the Cheapest (and most useless) Violins from Amazon", "minutes": 12.6}
  ]},
  {"level": 5, "channel": "12tone", "channelId": "UCTUtqcDkzw7bisadh6AOx5w", "accent": "US", "topics": ["music"], "why": "좋은 노랫말이 어떻게 만들어지는지 그림을 그리며 설명해요. 말이 아주 빨라요.", "videos": [
    {"id": "n0GGGPW-Dvg", "title": "The Secret To Writing Lyrics", "minutes": 6.8}
  ]},
  {"level": 5, "channel": "Dude Perfect", "talk": true, "channelId": "UCRijo3ddMTht_IHyNSNXpNQ", "accent": "US", "topics": ["sport", "fun"], "why": "친구 다섯이 골프공이 아닌 온갖 공으로 골프를 쳐요. 서로 놀리고 소리치는 말이 겹쳐요.", "videos": [
    {"id": "_lyAEL4Wqao", "title": "All Sports Golf Battle | Dude Perfect", "minutes": 7.7}
  ]},
  {"level": 5, "channel": "Jomboy Media", "channelId": "UCl9E4Zxa8CVr2LBLD0_TaNg", "accent": "US", "topics": ["sport"], "why": "메이저리그 역사에서 가장 길었던 타석을 공 하나하나 따라가며 말해요. 속어와 가벼운 욕이 섞여 있어요.", "videos": [
    {"id": "SJJW8ZqBQCY", "title": "The longest at-bat in MLB history, a breakdown", "minutes": 4.6}
  ]},
  {"level": 5, "channel": "CaseyNeistat", "channelId": "UCtinbF-Q-fVthA0qrFQTgXQ", "accent": "US", "topics": ["trip", "fun"], "why": "자기가 살아온 이야기를 그림과 함께 들려주고, 2만 달러가 넘는 비행기 일등석도 직접 타 봐요. 카메라를 보고 친구에게 말하듯 빠르게 말해요.", "videos": [
    {"id": "84WIaK3bl_s", "title": "THE $21,000 FIRST CLASS AIRPLANE SEAT", "minutes": 9.1},
    {"id": "V6Y-ahQFQDA", "title": "Draw My Life - Casey Neistat", "minutes": 13.4, "topics": ["people", "life"]}
  ]},
  {"level": 5, "channel": "Max Fosh", "channelId": "UCb31gOY6OD8ES0zP8M0GhAw", "accent": "UK", "topics": ["sport", "fun"], "why": "친구들과 하는 카트 시합에 F1 선수를 몰래 데려와요. 비꼬는 농담과 여러 사람의 말이 섞여요. 영국 영어예요.", "videos": [
    {"id": "TETjrM_HiIQ", "title": "I Hired A F1 Driver To Beat My Friends At Go Karting", "minutes": 14.4}
  ]},
  {"level": 5, "channel": "Casual Geographic", "channelId": "UC5Yo88QF-chdugJbAnB2tUw", "accent": "US", "topics": ["wild", "fun"], "why": "카피바라가 모든 동물과 잘 지내는 까닭을 요즘 속어로 웃기게 들려줘요. 가벼운 욕이 섞여 있어요.", "videos": [
    {"id": "nFyaJqFIsuw", "title": "The Science Behind the Unproblematic Nature of the Capybara", "minutes": 11.4}
  ]},
  {"level": 5, "channel": "TierZoo", "channelId": "UCHsRtomD4twRf5WVHHk-cMw", "accent": "US", "topics": ["wild", "fun"], "why": "개 품종마다 게임 캐릭터처럼 등급을 매겨요. 게임 용어와 생물 용어가 섞여 빠르게 나와요.", "videos": [
    {"id": "kE3La8u5bnw", "title": "The Dog Tier List", "minutes": 8.1}
  ]},
  {"level": 5, "channel": "Good Work", "channelId": "UC_-hYjoNe4PJNFa9iZ4lraA", "accent": "US", "topics": ["money", "fun"], "why": "사람들이 링크드인에 왜 이상한 글을 쓰는지 진지한 얼굴로 비꼬아요.", "videos": [
    {"id": "IMfBS4mBfBQ", "title": "Why is LinkedIn so weird?", "minutes": 5.8}
  ]},
  {"level": 5, "channel": "Half as Interesting", "channelId": "UCuCkxoKLYO_EQ2GeFtbM_bw", "accent": "US", "topics": ["money", "trip"], "why": "비행기를 평생 마음껏 탈 수 있던 표, 자동차 번호판을 NULL로 정한 사람 이야기처럼 황당한 실화를 농담과 함께 빠르게 들려줘요.", "videos": [
    {"id": "lWpCFhcMstc", "title": "The $250,000 Unlimited Flight Pass: A Terrible Mistake", "minutes": 6.7},
    {"id": "_c1am8NSx_s", "title": "The Terrible Mistake of Choosing 'Null' as a License Plate", "minutes": 6.2, "topics": ["know", "dev"]}
  ]},
  {"level": 5, "channel": "Abroad in Japan", "channelId": "UCHL9bfHTxCMi-7vfxQ-AYtg", "accent": "UK", "topics": ["trip", "fun"], "why": "일본에 사는 영국 사람이 캡슐 호텔에서 하룻밤을 보내며 투덜거려요. 비꼬는 농담이 많아요.", "videos": [
    {"id": "U7Q3sKNuZA0", "title": "Staying at a Tokyo Capsule Hotel", "minutes": 9.1}
  ]},
  {"level": 5, "channel": "Geography Now", "channelId": "UCmmPgObSUPw1HL2lq6H4ffA", "accent": "US", "topics": ["trip", "know"], "why": "미국 사람이 한국을 어떻게 소개하는지 볼 수 있어요. 지도와 농담이 쉴 새 없이 나와요.", "videos": [
    {"id": "zTK119W8MBA", "title": "Geography Now! SOUTH KOREA (ROK)", "minutes": 17.8}
  ]},
  {"level": 5, "channel": "JOLLY", "talk": true, "channelId": "UCOgGAfSUy5LvEyVS_LF5kdw", "accent": "UK", "topics": ["food", "trip"], "why": "영국 친구 둘이 일본 맥도날드를 먹어 보고, 영국 할머니와 할아버지가 미국 집밥을 처음 먹어 봐요. 말이 겹치고 빨라요.", "videos": [
    {"id": "-KAbBVnmru4", "title": "Japanese McDonald’s is Insanely Good!", "minutes": 13.8},
    {"id": "1QzbHKWGrrw", "title": "British Grandparents try Midwestern Comfort Food for the first time!", "minutes": 16.3, "topics": ["food", "fun"]}
  ]},
  {"level": 5, "channel": "Joshua Weissman", "channelId": "UChBEbMKI1eCcejTtmI32UEw", "accent": "US", "topics": ["food"], "why": "맥도날드 치킨 너깃을 집에서 더 맛있게 만들어요. 말이 아주 빠르고 농담이 끊이지 않아요.", "videos": [
    {"id": "JANsRu5sQfQ", "title": "Making McDonald's Chicken McNuggets At Home | But Better", "minutes": 7.6}
  ]},
  {"level": 5, "channel": "Answer in Progress", "channelId": "UCqVEHtQoXHmUCfJ-9smpTSg", "accent": "CA", "topics": ["life", "know"], "why": "왜 늘 피곤한지, 일본 웹사이트는 왜 복잡해 보이는지 답을 찾아가는 과정을 다 보여 줘요. 친구에게 말하듯 편하고 빠르게 말해요. 캐나다 영어예요.", "videos": [
    {"id": "I4AcCNB1QCM", "title": "why you are so tired", "minutes": 14.7},
    {"id": "z6ep308goxQ", "title": "why Japan's internet is weirdly designed", "minutes": 15.2, "topics": ["know", "dev"]}
  ]},
  {"level": 5, "channel": "Map Men", "talk": true, "channelId": "UCbbQalJ4OaC0oQ0AqRaOJ9g", "accent": "UK", "topics": ["know", "fun"], "why": "영국 땅 이름은 왜 그렇게 읽기 어려운지 두 사람이 촌극과 노래로 알려 줘요. 말장난이 많아요. 영국 영어예요.", "videos": [
    {"id": "uYNzqgU7na4", "title": "Why are British place names so hard to pronounce?", "minutes": 8.2}
  ]},
  {"level": 5, "channel": "Polygon", "channelId": "UCuVxaQDraOja6xKidcmoufA", "accent": "US", "topics": ["game", "fun"], "why": "심즈로 자기 집을 똑같이 만들어 놓고 어떻게 꾸며야 행복해질지 실험해요. 말이 아주 빠르고 농담이 쉴 새 없어요.", "videos": [
    {"id": "D0QpldEWmlY", "title": "I used The Sims to perfect my apartment | Unraveled", "minutes": 16.8}
  ]},
  {"level": 5, "channel": "Viva La Dirt League", "talk": true, "channelId": "UCchBatdUMZoMfJ3rIzgV84g", "accent": "NZ", "topics": ["game", "fun"], "why": "게임에서 직업을 잘못 고르고 후회하는 모험가를 진짜 사람이 연기하는 짧은 코미디예요. 뉴질랜드 영어예요.", "videos": [
    {"id": "W5OxWXbB5vw", "title": "Regretting your class choice in games", "minutes": 4.4}
  ]},
  {"level": 5, "channel": "Shut Up & Sit Down", "channelId": "UCyRhIGDUKdIOw07Pd8pHxCw", "accent": "UK", "topics": ["game"], "why": "나무 판에 원반을 튕기는 오래된 놀이 크로키놀에 왜 푹 빠졌는지 보여 줘요. 영국식 농담이 많고 말이 빨라요.", "videos": [
    {"id": "XMKzeg78peg", "title": "Crokinole - Shut Up & Sit Down Review", "minutes": 18.7}
  ]},
  {"level": 5, "channel": "The Technical Difficulties", "talk": true, "channelId": "UCO-zhhas4n_kAPHaeLe1qnQ", "accent": "UK", "topics": ["game", "fun"], "why": "네 친구가 믿기 힘든 이야기가 진짜인지 맞히고, 엉뚱한 과제를 시간 안에 풀어요. 말을 끊고 농담을 던져서 친구들 수다를 듣는 것 같아요. 영국 영어예요.", "videos": [
    {"id": "HprnN7iyiZI", "title": "\"Better than a lump of coal\" | One Of These People Is Lying 1x01", "minutes": 17.3},
    {"id": "JoNt1U1nd9g", "title": "Taskmaster sent us a task. Our time starts now.", "minutes": 6.6, "topics": ["fun", "people"]}
  ]},
  {"level": 5, "channel": "colinfurze", "channelId": "UCp68_FLety0O-n9QU6phsgw", "accent": "UK", "topics": ["make", "fun"], "why": "피자 화덕이 달린 긴 자전거를 만들어 배달까지 나가요. 신이 나서 빠르게 떠드는 영국 영어예요.", "videos": [
    {"id": "YjyJRTM0knE", "title": "I Built a Bike that COOKS Pizza!!", "minutes": 18.1}
  ]},
  {"level": 5, "channel": "Micarah Tewers", "channelId": "UCONTNY-QxA-UVtpR7vWW6Pg", "accent": "US", "topics": ["make", "fun"], "why": "길가에 버려진 소파를 뜯어 멋진 옷으로 만들어요. 말이 아주 빠르고 엉뚱한 농담이 많아요.", "videos": [
    {"id": "TYfgs3Aa4PU", "title": "TURNING A COUCH INTO FASHION!", "minutes": 11.7}
  ]},
  {"level": 5, "channel": "Amelia Dimoldenberg", "talk": true, "channelId": "UCyQ-DUV6lZgoL8wiPusYiUg", "accent": "UK", "topics": ["people", "fun"], "why": "치킨집에서 어색한 소개팅을 하듯 가수 에드 시런을 인터뷰해요. 무표정하게 던지는 영국식 농담이 많아요.", "videos": [
    {"id": "Nu9Cnxk-Qio", "title": "ED SHEERAN | CHICKEN SHOP DATE", "minutes": 7.4}
  ]},
  {"level": 5, "channel": "CALEB SIMPSON", "talk": true, "channelId": "UCOrE6g6E4HwdUWaZeITOAaQ", "accent": "US", "topics": ["people", "life"], "why": "뉴욕 빨래방 안에서 사는 사람의 집을 구경하며 어떻게 사는지 물어봐요. 두 사람이 편하게 빨리 주고받아요.", "videos": [
    {"id": "_0bmHPdgVUg", "title": "NYC's Strangest Apartment: $1850 to live inside a laundromat in New York City", "minutes": 7.5}
  ]}
];

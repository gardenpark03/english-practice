// 듣기 단계, 예시 음성, 레벨 테스트 문항.
// 음성은 tools/make_audio.py 가 이 파일을 읽어 만든다. 영어 문장을 고치면 음성도 다시 만든다.
(function (root, data) {
  if (typeof module === 'object' && module.exports) module.exports = data;
  else root.LEVEL_DATA = data;
})(typeof self !== 'undefined' ? self : this, {
  // voice: 음성을 만들 때 쓰는 빠르기. speed 는 음성 모델의 빠르기(0.7이 가장 느림), stretch 는 그보다 더 늦출 때, gap 은 문장 사이 쉬는 초
  levels: [
    { level: 1, voice: { speed: 0.70, stretch: 0.72, gap: 0.6 }, name: '천천히, 아주 쉬운 말', about: '짧은 문장을 또박또박 말해요.', videos: '영어를 처음 배우는 사람을 위해 천천히 말하는 영상' },
    { level: 2, voice: { speed: 0.70, stretch: 0.84, gap: 0.4 }, name: '조금 천천히, 쉬운 일상 말', about: '쉬운 단어로 두세 문장을 이어 말해요.', videos: '배우는 사람을 위한 일상 영상, 차분한 어린이 방송' },
    { level: 3, voice: { speed: 0.72 }, name: '보통 속도의 일상 대화', about: '자주 쓰는 표현과 줄임말이 섞여요.', videos: '혼자 차분히 말하는 일상 영상, 쉬운 설명 영상' },
    { level: 4, voice: { speed: 0.88 }, name: '빠른 일상 대화', about: 'gonna, kinda처럼 뭉개진 소리가 많아요.', videos: '인터뷰, 여행 영상, 친구끼리 떠드는 영상' },
    { level: 5, voice: { speed: 1.05 }, name: '빠르고 표현이 어려운 말', about: '관용 표현이 많고, 돌려 말하기도 해요.', videos: '코미디, 토크쇼, 말 빠른 일상 영상' }
  ],

  // 직접 고르기 화면에서 들려주는 예시
  samples: [
    { id: 's1', level: 1, lines: [['F1', "Hi, I'm Anna. I live in a small town. On Saturday, I go to the market with my mom. We buy fruit and bread."]],
      ko: '안녕하세요, 저는 애나예요. 작은 마을에 살아요. 토요일에는 엄마와 시장에 가요. 과일과 빵을 사요.' },
    { id: 's2', level: 2, lines: [['M1', "Last night I tried to cook dinner for my friends. The soup was fine, but I burned the rice, so we ordered pizza."]],
      ko: '어젯밤에 친구들에게 저녁을 해 주려고 했어요. 국은 괜찮았는데 밥을 태워서 피자를 시켰어요.' },
    { id: 's3', level: 3, lines: [['F4', "So my car wouldn't start this morning, and of course it was the one day I had an early meeting. I ended up getting a ride from my neighbor."]],
      ko: '오늘 아침에 차 시동이 안 걸렸는데, 하필 일찍 회의가 있는 날이었어요. 결국 이웃 차를 얻어 탔어요.' },
    { id: 's4', level: 4, lines: [['M3', "I was gonna stay in and watch a movie, but then my roommate talked me into going to this party, and honestly, I'm kinda glad he did."]],
      ko: '집에서 영화나 보려고 했는데 룸메이트가 꼬드겨서 파티에 갔어요. 솔직히 가길 잘했다 싶어요.' },
    { id: 's5', level: 5, lines: [['F2', "Everyone keeps telling me to play it by ear, but with this deadline breathing down my neck, I'd rather have a backup plan than get caught flat-footed."]],
      ko: '다들 상황을 봐 가며 하라는데, 마감이 코앞이라 허둥대느니 대비책을 마련해 두는 게 나아요.' }
  ],

  // lines: [목소리, 문장]. options 가운데 answer 번째가 정답. fixed 는 보기 순서를 섞지 않는다. key 는 답을 가르는 표현.
  items: [
    // 1단계
    { id: 'q11', level: 1, lines: [['F2', "It's ten thirty now. The bus comes at ten forty."]], q: '버스는 몇 분 뒤에 오나요?',
      options: ['10분 뒤', '20분 뒤', '30분 뒤', '40분 뒤'], answer: 0, fixed: true, key: 'ten forty', ko: '지금 10시 30분이에요. 버스는 10시 40분에 와요.' },
    { id: 'q12', level: 1, lines: [['M2', "I don't eat meat, but I eat fish."]], q: '이 사람이 먹는 것은 무엇인가요?',
      options: ['고기', '생선', '고기와 생선 둘 다', '둘 다 안 먹는다'], answer: 1, key: 'I eat fish', ko: '저는 고기는 안 먹지만 생선은 먹어요.' },
    { id: 'q13', level: 1, lines: [['F3', "My brother is a nurse. He works at night."]], q: '간호사인 가족은 언제 일하나요?',
      options: ['아침', '낮', '밤', '주말'], answer: 2, fixed: true, key: 'at night', ko: '우리 오빠는 간호사예요. 밤에 일해요.' },
    { id: 'q14', level: 1, lines: [['M4', "It's cold in here. Can you close the window?"]], q: '무엇을 해 달라고 하나요?',
      options: ['창문을 열어 달라고', '창문을 닫아 달라고', '문을 닫아 달라고', '불을 켜 달라고'], answer: 1, key: 'close the window', ko: '여기 춥네요. 창문 좀 닫아 줄래요?' },
    { id: 'q15', level: 1, lines: [['F4', "I left my phone at home, so I can't call her."]], q: '왜 전화를 못 하나요?',
      options: ['배터리가 없어서', '번호를 몰라서', '휴대폰을 집에 두고 와서', '휴대폰이 고장 나서'], answer: 2, key: 'left my phone at home', ko: '휴대폰을 집에 두고 와서 그분께 전화를 못 해요.' },
    { id: 'q16', level: 1, lines: [['M5', "We have three chairs, but we need five."]], q: '의자가 몇 개 더 있어야 하나요?',
      options: ['2개', '3개', '5개', '8개'], answer: 0, fixed: true, key: 'we need five', ko: '의자가 세 개 있는데 다섯 개가 필요해요.' },

    // 2단계
    { id: 'q21', level: 2, lines: [['M2', "I was going to take the train, but I missed it, so I took a taxi."]], q: '결국 무엇을 탔나요?',
      options: ['기차', '버스', '택시', '지하철'], answer: 2, key: 'took a taxi', ko: '기차를 타려고 했는데 놓쳐서 택시를 탔어요.' },
    { id: 'q22', level: 2, lines: [['F1', "The shirt was thirty dollars, but I got it for half price."]], q: '셔츠를 얼마에 샀나요?',
      options: ['13달러', '15달러', '30달러', '60달러'], answer: 1, fixed: true, key: 'half price', ko: '셔츠가 30달러였는데 반값에 샀어요.' },
    { id: 'q23', level: 2, lines: [['F2', 'Do you want to eat out tonight?'], ['M1', "I'm pretty tired. Let's just order something."]], q: '남자는 저녁을 어떻게 하자고 하나요?',
      options: ['나가서 먹자고', '시켜 먹자고', '직접 만들어 먹자고', '먹지 말자고'], answer: 1, key: "Let's just order something", ko: '“오늘 저녁 나가서 먹을래?” “나 꽤 피곤해. 그냥 뭐 시켜 먹자.”' },
    { id: 'q24', level: 2, lines: [['M3', "I've lived here for two years, but I still don't know my neighbors."]], q: '이 사람에 대해 맞는 것은 무엇인가요?',
      options: ['최근에 이사 왔다', '이웃과 친하다', '이웃을 아직 모른다', '곧 이사 간다'], answer: 2, key: "still don't know my neighbors", ko: '여기 2년째 사는데 아직도 이웃을 몰라요.' },
    { id: 'q25', level: 2, lines: [['F5', "Could you turn the music down a little? I'm trying to study."]], q: '음악을 어떻게 해 달라고 하나요?',
      options: ['꺼 달라고', '소리를 줄여 달라고', '소리를 키워 달라고', '다른 곡으로 바꿔 달라고'], answer: 1, key: 'turn the music down', ko: '음악 소리 좀 줄여 줄래요? 공부하려고 해서요.' },
    { id: 'q26', level: 2, lines: [['M4', 'My flight leaves at six, so I should get to the airport by four.']], q: '공항에는 몇 시까지 가야 하나요?',
      options: ['2시', '4시', '5시', '6시'], answer: 1, fixed: true, key: 'by four', ko: '비행기가 6시에 떠나서 공항에 4시까지는 가야 해요.' },

    // 3단계
    { id: 'q31', level: 3, lines: [['F1', 'How was the interview?'], ['M2', 'Honestly, I thought I blew it, but they called me back the next day.']], q: '면접은 어떻게 됐나요?',
      options: ['잘 봤다고 생각했는데 떨어졌다', '망친 줄 알았는데 연락이 왔다', '예상대로 떨어졌다', '아직 연락을 기다린다'], answer: 1, key: 'I thought I blew it', ko: '“면접 어땠어?” “솔직히 망친 줄 알았는데, 다음 날 연락이 왔어.”' },
    { id: 'q32', level: 3, lines: [['M1', "I'm running a little late. Go ahead and order without me."]], q: '상대에게 무엇을 하라고 하나요?',
      options: ['올 때까지 기다리라고', '먼저 주문하라고', '약속을 미루자고', '주문을 취소하라고'], answer: 1, key: 'Go ahead and order without me', ko: '나 조금 늦을 것 같아. 나 기다리지 말고 먼저 주문해.' },
    { id: 'q33', level: 3, lines: [['F4', "I used to drink coffee every day, but I cut back because I couldn't sleep."]], q: '지금은 커피를 어떻게 하나요?',
      options: ['완전히 끊었다', '전보다 적게 마신다', '전보다 많이 마신다', '전과 똑같이 마신다'], answer: 1, key: 'cut back', ko: '예전에는 커피를 매일 마셨는데, 잠이 안 와서 줄였어요.' },
    { id: 'q34', level: 3, lines: [['M5', 'Did you end up getting the apartment?'], ['F2', 'No, somebody else got to it first.']], q: '집을 왜 구하지 못했나요?',
      options: ['너무 비싸서', '다른 사람이 먼저 잡아서', '마음에 들지 않아서', '집주인이 마음을 바꿔서'], answer: 1, key: 'got to it first', ko: '“그 집 결국 구했어?” “아니, 다른 사람이 먼저 잡았어.”' },
    { id: 'q35', level: 3, lines: [['F5', "I'd love to come, but I've got a lot on my plate this week."]], q: '이 사람의 말은 무슨 뜻인가요?',
      options: ['기꺼이 가겠다', '할 일이 많아서 못 간다', '음식을 가져가겠다', '다음 주에 가겠다'], answer: 1, key: "a lot on my plate", ko: '정말 가고 싶은데 이번 주에 할 일이 너무 많아요.' },
    { id: 'q36', level: 3, lines: [['M3', 'They were supposed to fix it on Monday, but nobody showed up.']], q: '월요일에 무슨 일이 있었나요?',
      options: ['수리가 끝났다', '고치다가 더 망가졌다', '아무도 오지 않았다', '날짜를 바꾸자는 연락이 왔다'], answer: 2, key: 'nobody showed up', ko: '월요일에 고쳐 주기로 했는데 아무도 안 왔어요.' },

    // 4단계
    { id: 'q41', level: 4, lines: [['F3', 'Are you guys still doing the trip?'], ['M1', 'We were gonna, but it kinda fell through.']], q: '여행은 어떻게 됐나요?',
      options: ['예정대로 간다', '없던 일이 됐다', '이미 다녀왔다', '날짜를 미뤘다'], answer: 1, key: 'fell through', ko: '“너희 여행 아직 가는 거야?” “가려고 했는데 흐지부지됐어.”' },
    { id: 'q42', level: 4, lines: [['F1', "I should've just told her, but I didn't wanna make it weird."]], q: '그 말을 했나요?',
      options: ['말했더니 어색해졌다', '어색해질까 봐 하지 않았다', '다른 사람이 대신 말했다', '곧 말할 생각이다'], answer: 1, key: "should've just told her", ko: '그냥 말할 걸 그랬는데, 괜히 어색해지는 게 싫었어요.' },
    { id: 'q43', level: 4, lines: [['M4', "He said he'd be here by noon, which, knowing him, means like two."]], q: '이 사람은 그가 언제 올 거라고 생각하나요?',
      options: ['정오 전', '정오', '2시쯤', '오지 않을 것이다'], answer: 2, fixed: true, key: 'knowing him, means like two', ko: '정오까지 온다고 했는데, 걔 성격이면 두 시쯤이라는 뜻이죠.' },
    { id: 'q44', level: 4, lines: [['F2', 'You look exhausted.'], ['M2', "Yeah, I was up all night trying to get this thing to work, and it turns out it wasn't even plugged in."]], q: '왜 작동하지 않았나요?',
      options: ['부품이 망가져서', '전원이 꽂혀 있지 않아서', '설정을 잘못해서', '너무 오래된 제품이라서'], answer: 1, key: "wasn't even plugged in", ko: '“너 진짜 피곤해 보인다.” “응, 이거 작동시키려고 밤을 새웠는데, 알고 보니 전원도 안 꽂혀 있었어.”' },
    { id: 'q45', level: 4, lines: [['F5', "I mean, it's not the nicest place in the world, but for what we're paying, I can't really complain."]], q: '지금 사는 집을 어떻게 생각하나요?',
      options: ['아주 마음에 든다', '값에 비하면 괜찮다', '값에 비해 별로다', '당장 나가고 싶다'], answer: 1, key: "for what we're paying", ko: '뭐, 세상에서 제일 좋은 집은 아니지만, 내는 돈을 생각하면 불평할 건 없어요.' },
    { id: 'q46', level: 4, lines: [['M5', "I ran into Mike the other day, and he had no idea we'd moved."]], q: '마이크에 대해 맞는 것은 무엇인가요?',
      options: ['이사를 도와줬다', '우리가 이사한 것을 몰랐다', '최근에 이사했다', '이사할 집을 찾고 있다'], answer: 1, key: "had no idea we'd moved", ko: '얼마 전에 마이크를 우연히 만났는데, 우리가 이사한 걸 전혀 모르더라고요.' },

    // 5단계
    { id: 'q51', level: 5, lines: [['M3', 'On paper it looked like a no-brainer, but once we factored in the maintenance, we were barely breaking even.']], q: '따져 보니 어땠나요?',
      options: ['예상대로 이익이 컸다', '겨우 본전이었다', '손해가 아주 컸다', '계산을 끝내지 못했다'], answer: 1, key: 'barely breaking even', ko: '서류로는 고민할 것도 없어 보였는데, 유지비까지 넣어 보니 겨우 본전이었어요.' },
    { id: 'q52', level: 5, lines: [['F1', "She didn't come right out and say it, but reading between the lines, I don't think they're renewing his contract."]], q: '이 사람은 무엇을 짐작하나요?',
      options: ['계약이 연장되지 않을 것이다', '계약이 곧 연장될 것이다', '그가 스스로 그만둘 것이다', '계약서에 잘못이 있다'], answer: 0, key: 'reading between the lines', ko: '그분이 대놓고 말하진 않았지만, 속뜻을 읽어 보면 그 사람 계약을 연장하지 않을 것 같아요.' },
    { id: 'q53', level: 5, lines: [['F4', "I'm all for giving people the benefit of the doubt, but this is the third time he's bailed on us at the last minute."]], q: '이 사람의 태도는 어떤가요?',
      options: ['한 번 더 믿어 보자고 한다', '더는 봐주기 어렵다고 본다', '사정이 있었을 거라고 감싼다', '처음 있는 일이라 괜찮다고 한다'], answer: 1, key: "bailed on us at the last minute", ko: '웬만하면 좋게 봐주자는 쪽이지만, 그 사람이 직전에 약속을 깬 게 이번이 세 번째예요.' },
    { id: 'q54', level: 5, lines: [['M1', "What gets me isn't that they raised the price. It's that they tried to pass it off as an upgrade."]], q: '무엇이 불만인가요?',
      options: ['가격을 올린 것 자체', '가격 인상을 개선인 척한 것', '업그레이드를 해 주지 않은 것', '환불을 해 주지 않은 것'], answer: 1, key: 'pass it off as an upgrade', ko: '제가 화나는 건 가격을 올린 게 아니라, 그걸 업그레이드인 척했다는 거예요.' },
    { id: 'q55', level: 5, lines: [['F3', "We're not out of the woods yet, but compared with where we were last quarter, I'll take it."]], q: '지금 상황을 어떻게 보나요?',
      options: ['문제가 다 풀렸다', '아직 안심은 못 하지만 나아졌다', '지난 분기보다 나빠졌다', '포기할 때가 됐다'], answer: 1, key: 'not out of the woods yet', ko: '아직 고비를 다 넘긴 건 아니지만, 지난 분기에 비하면 이 정도면 만족해요.' },
    { id: 'q56', level: 5, lines: [['M4', "He talks a big game, but when push comes to shove, he's nowhere to be found."]], q: '그는 어떤 사람인가요?',
      options: ['큰 경기에 강한 사람', '말만 앞서고 필요할 때 없는 사람', '말은 없지만 늘 도와주는 사람', '어디서나 잘 어울리는 사람'], answer: 1, key: 'nowhere to be found', ko: '그 사람은 말은 거창한데, 정작 필요할 때는 코빼기도 안 보여요.' }
  ]
});

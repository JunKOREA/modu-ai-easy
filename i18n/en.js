// English text. {name} slots are filled by app.js; **bold** becomes bold text.
window.I18N = {
  speech: 'en-US',
  t: {
    title: 'Modu AI Easy Guide (모두의 AI)',
    skip: 'Skip to content',
    brandAria: 'Modu AI Easy Guide — home',
    toolsAria: 'Display settings',
    font: 'Text', fs1: 'Normal', fs2: 'Large', fs3: 'Extra large',
    say: 'Read aloud',
    langLabel: 'Language',
    pillOn: 'Modu AI · Free to use now',
    pillSoon: 'D-{d} · Official launch on Dec 15, 2026',
    h1: 'Start using AI the way you already do',
    lead: '“Modu AI” (모두의 AI, “AI for everyone”) is Korea’s free AI service for the public. Which way feels easiest? Pick one and we’ll show you how to start.',
    go: 'Start {name} →',
    choiceAria: 'Start {how}: {name}',
    emptyH: 'Not sure which to choose?',
    emptySub: 'Tap the one that sounds most like you.',
    guideH: '‘{name}’ — {how}',
    official: 'Official introduction',
    startH: 'Get started',
    dev: 'You seem to be on **{dev}**, so the matching button is at the top.',
    callTop: '{name} phone AI · Tap to call',
    callNote: 'Call or text this same number.',
    askH: 'Just ask the way you talk',
    askSub: 'No special words needed. Tap a question to copy its Korean version, then paste it into the service you chose.',
    catsAria: 'Topics',
    askNote: 'These questions are examples.',
    copyHint: 'Tap to copy in Korean',
    copied: 'Copied the Korean sentence. Paste it into {name}.',
    copyFail: 'Couldn’t copy. Please type the question yourself.',
    cmpH: 'How the three services differ',
    cmpStart: 'To start', cmpCall: 'How to reach it', cmpGood: 'Best for', cmpBtn: 'See how to start',
    safeH: 'Four rules for using AI safely',
    safeSub: 'AI is a smart helper, but you make the final check.',
    faqH: 'Frequently asked questions',
    foot1: '**Modu AI Easy Guide** (모두의 AI 쉬운길) is an unofficial guide, not affiliated with the government or the companies. Based on the official website as of December 14, 2026.',
    footOfficial: 'Official website',
    footTm: 'Service names and trademarks belong to their respective companies.',
    sayOn: 'Read aloud is on. Tap any text to hear it.',
    sayFail: 'Read aloud isn’t available in this browser.'
  },
  devs: { ios: 'an iPhone or iPad', android: 'an Android phone', pc: 'a computer' },
  tips: [
    '**Never tell AI your passwords or card numbers.** Pay only on the official payment screen the service shows you.',
    '**Check the amount and date before paying or booking.** Press “confirm” only when they’re right.',
    '**Double-check important information.** For benefits, health or taxes, confirm on the agency’s website or by phone.',
    '**Ask when you’re unsure.** Family, community centers (주민센터) or digital learning centers (디지털배움터) can help. For travel help, the Korea Travel Hotline **1330** answers in English.'
  ],
  faq: [
    ['Is it free?', 'According to the official introduction, Modu AI lets all citizens use Korean-made AI services for free. Anything you book or buy through the AI is paid for separately.'],
    ['Can I use it if I’m not Korean?', 'The official introduction describes it as a service for all citizens (국민). It doesn’t say whether every feature is open to foreign residents or visitors, so please check the official website. The services are built for Korea and are mostly in Korean.'],
    ['Do I have to write in Korean?', 'Not necessarily. Try your own language first. If the answer comes back in Korean, add “Please answer in English.” The example questions on this page copy in Korean, which works most reliably.'],
    ['When can I start?', 'All three services are scheduled to launch officially on December 15, 2026. The A.ll phone AI number is 1532-1000; check the official website for other access details.'],
    ['Is this the official website?', 'No. This is an unofficial guide to help you get started. For accurate, up-to-date information, see the official website (ai4all.go.kr).']
  ],
  svc: {
    kakao: {
      how: 'via KakaoTalk', by: 'Kakao consortium',
      who: 'Ask right in the KakaoTalk chat you already use',
      one: 'Chat with AI inside KakaoTalk — no extra app needed. It is being prepared so you can go from looking up information to applying for public services and making bookings, all within the chat. Its Korean name is **톡톡박사** (“Toktok Baksa”).',
      steps: [
        ['Open KakaoTalk', 'The KakaoTalk app you already use is enough.'],
        ['Find and add the ‘톡톡박사’ channel', 'Use **channel search**, not “add friend” (contacts or ID).',
          ['Tap the **Friends** tab (**[친구]**) at the bottom left of KakaoTalk.', 'Tap the **magnifying glass (search)** icon at the top right.',
           'Type **톡톡박사** in Korean in the search box.', 'Under **Channels** (**[채널]**) in the results, pick 톡톡박사 and tap **Add Channel** (**[채널 추가]**) — the chat opens right away.'],
          'Before the official launch on December 15 it may not appear in search results yet.'],
        ['Ask the way you talk', 'Applications and bookings are also guided step by step in the chat.']
      ],
      links: { ios: ['Get KakaoTalk', 'App Store'], android: ['Get KakaoTalk', 'Google Play'], pc: ['Use on the web', 'PC/Mac web version'] },
      chips: [['Chat', 'search answers, voice chat'], ['Public', 'benefit alerts, KTX trains, National Pension'], ['Special', 'health, senior quizzes, taxes']],
      start: 'Find it in KakaoTalk (nothing to install)', call: 'Chat or voice', good: 'Checking and applying for benefits or pensions'
    },
    phone: {
      how: 'by phone or text', by: 'SKT consortium',
      who: 'Not good with apps? One call to 1532-1000 is enough',
      one: 'The AI has its own phone number (1532-1000). Call or text it with what you need, and it aims to handle everyday tasks such as bookings for you.',
      steps: [
        ['Call or text 1532-1000', 'No app needed — just ask by phone the way you’re used to.', null, null, 'It’s designed for Korea, so Korean works most reliably.'],
        ['Say what you need', 'For example: “Call my favorite restaurant and book a table.”'],
        ['The AI handles it and tells you the result', 'You’ll be told what was done.']
      ],
      links: { ios: ['Get the A. app', 'App Store'], android: ['Get the A. app', 'Google Play'], pc: ['Use on the web', 'PC/Mac web version'] },
      chips: [['Access', 'app, web, phone, text'], ['Public', 'benefit alerts, KTX trains, e-certificates'], ['Special', 'calls on your behalf, job support']],
      start: 'Call or text 1532-1000 (no app needed)', call: 'Phone, text, app, web', good: 'Letting it make restaurant or clinic booking calls for you'
    },
    search: {
      how: 'while searching online', by: 'KT consortium',
      who: 'Call up AI right where you search',
      one: 'Use the conversational AI ‘이음’ (“Ieum”) inside services you already know, like search and shopping. Nothing to install — just log in with a Kakao account in your web browser and start asking.',
      steps: [
        ['Tap the ‘Open 이음큐브’ button', 'It’s the blue button under **Get started** on this page. It opens 이음큐브 on the Daum portal in a new window.'],
        ['Log in with a Kakao account', 'If you use KakaoTalk, you already have one.',
          ['On the screen “로그인 후 이음큐브를 사용할 수 있어요” (log in to use 이음큐브), tap the blue **[로그인]** (log in) button.',
           'Enter your **Kakao account (email or phone number)** and **password**. If your phone is nearby, **QR code login** works too.',
           'Once you’re logged in, you return to 이음큐브 automatically.'],
          null, 'No Kakao account? Create one first with **[회원가입]** (sign up) on the login screen.'],
        ['Ask in a full sentence', 'Write it the way you’d ask a friend, not as keywords. E.g. “What’s the fastest way to Seoul Station right now?”'],
        ['Read the summarized answer', 'The answer is organized using real-time information. If it’s not enough, follow up with “Tell me more.”']
      ],
      links: { ios: ['Open 이음큐브', 'Daum mobile web'], android: ['Open 이음큐브', 'Daum mobile web'], pc: ['Open 이음큐브', 'Daum web · PC/Mac'] },
      chips: [['Daily life', 'real-time search, TV'], ['Public', 'advice based on public procurement (나라장터) and the government assistant (국민비서)'], ['Special', 'real estate, education, transport']],
      start: 'Log in with a Kakao account on the Daum website (nothing to install)', call: 'Ask in a full sentence in your browser', good: 'Real-time info such as transport or real estate'
    }
  },
  // [topic, question, service, Korean question to copy]
  qs: [
    ['Benefits', 'Am I eligible for youth rent support?', 'kakao', '청년 월세 지원 받을 수 있는지 알려 줘'],
    ['Benefits', 'What senior welfare benefits can my parents get?', 'kakao', '우리 부모님이 받을 수 있는 노인 복지 혜택 알려 줘'],
    ['Benefits', 'How do I check my expected National Pension payment?', 'kakao', '국민연금 예상 수령액은 어떻게 확인해?'],
    ['Getting around', 'What’s the fastest way to Seoul Station right now?', 'search', '지금 서울역까지 가장 빨리 가는 방법 알려 줘'],
    ['Getting around', 'Show me KTX times to Busan this Saturday morning', 'phone', '이번 주 토요일 오전에 부산 가는 KTX 시간 알려 줘'],
    ['Getting around', 'Recommend a nearby place to go with kids this weekend', 'search', '주말에 아이랑 가기 좋은 가까운 곳 추천해 줘'],
    ['Bookings & errands', 'Call my regular restaurant and book a table for 4 at 6 pm on Saturday', 'phone', '단골 식당에 전화해서 토요일 저녁 6시 4명 예약해 줘'],
    ['Bookings & errands', 'Please call the dentist for me to book tomorrow morning', 'phone', '내일 오전에 치과 예약 전화 좀 대신 걸어 줘'],
    ['Health & home', 'What exercises can I do at home when my knees hurt?', 'kakao', '무릎이 아플 때 집에서 할 수 있는 운동 알려 줘'],
    ['Health & home', 'Tell me, step by step, what to do when moving house', 'search', '이사할 때 해야 할 일을 순서대로 알려 줘'],
    ['Work & learning', 'Find job programs I can apply for at my age', 'phone', '내 나이에 지원할 수 있는 취업 프로그램 찾아 줘'],
    ['Work & learning', 'What should I check for the year-end tax settlement?', 'kakao', '연말정산 때 꼭 챙겨야 할 것 알려 줘']
  ]
};

// Textes en français. Les {name} sont remplis par app.js ; **gras** devient du texte en gras.
window.I18N = {
  speech: 'fr-FR',
  t: {
    title: 'Guide facile de Modu AI (모두의 AI)',
    skip: 'Aller au contenu',
    brandAria: 'Guide facile de Modu AI — accueil',
    toolsAria: 'Réglages d’affichage',
    font: 'Texte', fs1: 'Normal', fs2: 'Grand', fs3: 'Très grand',
    say: 'Écouter',
    langLabel: 'Langue',
    pillOn: 'Modu AI · Gratuit dès maintenant',
    pillSoon: 'J-{d} · Lancement officiel le 15 décembre 2026',
    h1: 'Utilisez l’IA comme vous en avez déjà l’habitude',
    lead: '« Modu AI » (모두의 AI, « l’IA pour tous ») est le service d’IA gratuit proposé au public en Corée. Quelle méthode vous convient le mieux ? Choisissez-en une, nous vous montrons comment commencer.',
    go: 'Démarrer {name} →',
    choiceAria: 'Commencer {how} : {name}',
    emptyH: 'Vous hésitez ?',
    emptySub: 'Touchez la proposition qui vous ressemble le plus.',
    guideH: '« {name} » — {how}',
    official: 'Présentation officielle',
    startH: 'Pour commencer',
    dev: 'Vous semblez utiliser **{dev}** : le bouton adapté est placé en haut.',
    callTop: 'IA téléphonique {name} · Touchez pour appeler',
    callNote: 'Appelez ou envoyez un SMS à ce même numéro.',
    askH: 'Posez vos questions comme vous parlez',
    askSub: 'Pas besoin de mots compliqués. Touchez une question pour copier sa version coréenne, puis collez-la dans le service choisi.',
    catsAria: 'Thèmes',
    askNote: 'Ces questions sont des exemples.',
    copyHint: 'Touchez pour copier en coréen',
    copied: 'Phrase coréenne copiée. Collez-la dans {name}.',
    copyFail: 'Copie impossible. Saisissez la question vous-même.',
    cmpH: 'Ce qui distingue les trois services',
    cmpStart: 'Pour commencer', cmpCall: 'Comment l’utiliser', cmpGood: 'Idéal pour', cmpBtn: 'Voir comment commencer',
    safeH: 'Quatre règles pour utiliser l’IA en toute sécurité',
    safeSub: 'L’IA est une aide précieuse, mais c’est vous qui vérifiez en dernier.',
    faqH: 'Questions fréquentes',
    foot1: '**Guide facile de Modu AI** (모두의 AI 쉬운길) est un guide non officiel, sans lien avec le gouvernement ni les entreprises. Rédigé d’après le site officiel au 14 décembre 2026.',
    footOfficial: 'Site officiel',
    footTm: 'Les noms de services et les marques appartiennent à leurs sociétés respectives.',
    sayOn: 'Lecture à voix haute activée. Touchez un texte pour l’écouter.',
    sayFail: 'La lecture à voix haute n’est pas disponible dans ce navigateur.'
  },
  devs: { ios: 'un iPhone ou un iPad', android: 'un téléphone Android', pc: 'un ordinateur' },
  tips: [
    '**Ne donnez jamais vos mots de passe ni vos numéros de carte à l’IA.** Ne payez que sur l’écran de paiement officiel affiché par le service.',
    '**Vérifiez le montant et la date avant de payer ou de réserver.** Ne confirmez que si tout est correct.',
    '**Revérifiez les informations importantes.** Pour les aides, la santé ou les impôts, confirmez auprès de l’organisme concerné, sur son site ou par téléphone.',
    '**En cas de doute, demandez.** Votre famille, le centre administratif du quartier (주민센터) ou un centre d’apprentissage numérique (디지털배움터) peuvent vous aider. Pour les voyageurs, la Korea Travel Hotline **1330** répond notamment en anglais.'
  ],
  faq: [
    ['Est-ce payant ?', 'Selon la présentation officielle, Modu AI permet à tous les citoyens d’utiliser gratuitement des services d’IA coréens. Ce que vous réservez ou achetez via l’IA reste à votre charge.'],
    ['Puis-je l’utiliser si je ne suis pas coréen ?', 'La présentation officielle parle d’un service pour tous les citoyens (국민). Elle ne précise pas si toutes les fonctions sont ouvertes aux résidents étrangers ou aux visiteurs : vérifiez sur le site officiel. Les services sont conçus pour la Corée et surtout en coréen.'],
    ['Dois-je écrire en coréen ?', 'Pas forcément. Essayez d’abord dans votre langue. Si la réponse arrive en coréen, ajoutez « Répondez en français, s’il vous plaît ». Les exemples de cette page se copient en coréen, ce qui fonctionne le plus sûrement.'],
    ['Quand puis-je commencer ?', 'Les trois services doivent être lancés officiellement le 15 décembre 2026. Le numéro de l’IA téléphonique A.ll est le 1532-1000 ; les autres accès sont indiqués sur le site officiel.'],
    ['Est-ce le site officiel ?', 'Non. C’est un guide non officiel pour vous aider à démarrer. Pour des informations exactes et à jour, consultez le site officiel (ai4all.go.kr).']
  ],
  svc: {
    kakao: {
      how: 'via KakaoTalk', by: 'Consortium Kakao',
      who: 'Posez vos questions dans la discussion KakaoTalk que vous utilisez déjà',
      one: 'Discutez avec l’IA directement dans KakaoTalk, sans autre application. Le service est prévu pour aller de la recherche d’informations jusqu’aux démarches publiques et aux réservations, sans quitter la discussion. Son nom coréen est **톡톡박사** (« Toktok Baksa »).',
      steps: [
        ['Ouvrez KakaoTalk', 'L’application KakaoTalk que vous utilisez déjà suffit.'],
        ['Trouvez et ajoutez la chaîne « 톡톡박사 »', 'Passez par la **recherche de chaînes**, pas par « ajouter un ami » (contacts ou ID).',
          ['Touchez l’onglet **Amis** (**[친구]**) en bas à gauche de KakaoTalk.', 'Touchez la **loupe (recherche)** en haut à droite.',
           'Tapez **톡톡박사** en coréen dans la barre de recherche.', 'Dans la rubrique **Chaînes** (**[채널]**) des résultats, choisissez 톡톡박사 puis touchez **Ajouter la chaîne** (**[채널 추가]**) : la discussion s’ouvre aussitôt.'],
          'Avant le lancement officiel du 15 décembre, il peut ne pas encore apparaître dans les résultats.'],
        ['Posez vos questions naturellement', 'Les demandes et les réservations sont aussi guidées pas à pas dans la discussion.']
      ],
      links: { ios: ['Installer KakaoTalk', 'App Store'], android: ['Installer KakaoTalk', 'Google Play'], pc: ['Utiliser sur le web', 'Version web PC/Mac'] },
      chips: [['Discussion', 'réponses de recherche, conversation vocale'], ['Public', 'alertes d’aides, trains KTX, retraite nationale'], ['Spécial', 'santé, quiz pour seniors, impôts']],
      start: 'Le trouver dans KakaoTalk (rien à installer)', call: 'Par écrit ou à la voix', good: 'Se renseigner sur les aides ou la retraite et faire la demande'
    },
    phone: {
      how: 'par téléphone ou SMS', by: 'Consortium SKT',
      who: 'Pas à l’aise avec les applis ? Un appel au 1532-1000 suffit',
      one: 'L’IA a son propre numéro de téléphone (1532-1000). Appelez-la ou envoyez-lui un SMS pour lui confier une tâche : elle vise à gérer pour vous les tâches du quotidien, comme les réservations.',
      steps: [
        ['Appelez ou écrivez au 1532-1000', 'Aucune appli nécessaire : demandez simplement par téléphone.', null, null, 'Le service est conçu pour la Corée : le coréen fonctionne le plus sûrement.'],
        ['Dites ce dont vous avez besoin', 'Par exemple : « Appelle mon restaurant habituel et réserve une table. »'],
        ['L’IA s’en charge et vous donne le résultat', 'Vous êtes informé de ce qui a été fait.']
      ],
      links: { ios: ['Installer l’appli A.', 'App Store'], android: ['Installer l’appli A.', 'Google Play'], pc: ['Utiliser sur le web', 'Version web PC/Mac'] },
      chips: [['Accès', 'appli, web, téléphone, SMS'], ['Public', 'alertes d’aides, trains KTX, certificats électroniques'], ['Spécial', 'appels passés pour vous, aide à l’emploi']],
      start: 'Appeler ou écrire au 1532-1000 (sans appli)', call: 'Téléphone, SMS, appli, web', good: 'Confier vos appels de réservation (restaurant, clinique)'
    },
    search: {
      how: 'en cherchant sur Internet', by: 'Consortium KT',
      who: 'Appelez l’IA là où vous faites vos recherches',
      one: 'Utilisez l’IA conversationnelle « 이음 » (« Ieum ») dans des services que vous connaissez déjà, comme la recherche et les achats. Rien à installer : connectez-vous avec un compte Kakao dans votre navigateur et posez vos questions.',
      steps: [
        ['Touchez le bouton « Ouvrir 이음큐브 »', 'C’est le bouton bleu sous **Pour commencer** sur cette page. Il ouvre 이음큐브 sur le portail Daum dans une nouvelle fenêtre.'],
        ['Connectez-vous avec un compte Kakao', 'Si vous utilisez KakaoTalk, vous en avez déjà un.',
          ['Sur l’écran « 로그인 후 이음큐브를 사용할 수 있어요 » (connectez-vous pour utiliser 이음큐브), touchez le bouton bleu **[로그인]** (connexion).',
           'Saisissez votre **compte Kakao (e-mail ou numéro de téléphone)** et votre **mot de passe**. Si votre téléphone est à portée de main, la **connexion par QR code** fonctionne aussi.',
           'Une fois connecté, vous revenez automatiquement sur 이음큐브.'],
          null, 'Pas de compte Kakao ? Créez-en un d’abord avec **[회원가입]** (inscription) sur l’écran de connexion.'],
        ['Posez une question complète', 'Écrivez comme si vous demandiez à un ami, pas avec des mots-clés. Ex. : « Quel est le moyen le plus rapide d’aller à la gare de Séoul maintenant ? »'],
        ['Lisez la réponse résumée', 'La réponse s’appuie sur des informations en temps réel. Si ce n’est pas assez, enchaînez avec « Dis-m’en plus ».']
      ],
      links: { ios: ['Ouvrir 이음큐브', 'Daum, web mobile'], android: ['Ouvrir 이음큐브', 'Daum, web mobile'], pc: ['Ouvrir 이음큐브', 'Daum, web · PC/Mac'] },
      chips: [['Quotidien', 'recherche en temps réel, TV'], ['Public', 'conseils basés sur les marchés publics (나라장터) et l’assistant public (국민비서)'], ['Spécial', 'immobilier, éducation, transports']],
      start: 'Connexion avec un compte Kakao sur le site Daum (rien à installer)', call: 'Une question complète dans le navigateur', good: 'Les infos en temps réel : transports, immobilier'
    }
  },
  // [thème, question, service, question en coréen à copier]
  qs: [
    ['Aides', 'Ai-je droit à l’aide au loyer pour les jeunes ?', 'kakao', '청년 월세 지원 받을 수 있는지 알려 줘'],
    ['Aides', 'Quelles aides sociales mes parents âgés peuvent-ils recevoir ?', 'kakao', '우리 부모님이 받을 수 있는 노인 복지 혜택 알려 줘'],
    ['Aides', 'Comment connaître le montant prévu de ma retraite nationale ?', 'kakao', '국민연금 예상 수령액은 어떻게 확인해?'],
    ['Déplacements', 'Quel est le moyen le plus rapide d’aller à la gare de Séoul maintenant ?', 'search', '지금 서울역까지 가장 빨리 가는 방법 알려 줘'],
    ['Déplacements', 'Donne-moi les horaires des KTX pour Busan samedi matin', 'phone', '이번 주 토요일 오전에 부산 가는 KTX 시간 알려 줘'],
    ['Déplacements', 'Conseille-moi un endroit proche où aller avec les enfants ce week-end', 'search', '주말에 아이랑 가기 좋은 가까운 곳 추천해 줘'],
    ['Réservations', 'Appelle mon restaurant habituel et réserve pour 4 personnes samedi à 18 h', 'phone', '단골 식당에 전화해서 토요일 저녁 6시 4명 예약해 줘'],
    ['Réservations', 'Appelle le dentiste à ma place pour un rendez-vous demain matin', 'phone', '내일 오전에 치과 예약 전화 좀 대신 걸어 줘'],
    ['Santé & maison', 'Quels exercices faire à la maison quand j’ai mal aux genoux ?', 'kakao', '무릎이 아플 때 집에서 할 수 있는 운동 알려 줘'],
    ['Santé & maison', 'Dis-moi dans l’ordre tout ce qu’il faut faire pour un déménagement', 'search', '이사할 때 해야 할 일을 순서대로 알려 줘'],
    ['Travail & études', 'Trouve des programmes d’emploi accessibles à mon âge', 'phone', '내 나이에 지원할 수 있는 취업 프로그램 찾아 줘'],
    ['Travail & études', 'Que dois-je vérifier pour la régularisation fiscale de fin d’année ?', 'kakao', '연말정산 때 꼭 챙겨야 할 것 알려 줘']
  ]
};

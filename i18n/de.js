// Deutsche Texte. {name}-Platzhalter füllt app.js; **fett** wird fett dargestellt.
window.I18N = {
  speech: 'de-DE',
  t: {
    title: 'Modu AI leicht gemacht (모두의 AI)',
    skip: 'Zum Inhalt springen',
    brandAria: 'Modu AI leicht gemacht – Startseite',
    toolsAria: 'Anzeigeeinstellungen',
    font: 'Schrift', fs1: 'Normal', fs2: 'Groß', fs3: 'Sehr groß',
    say: 'Vorlesen',
    langLabel: 'Sprache',
    pillOn: 'Modu AI · Jetzt kostenlos nutzbar',
    pillSoon: 'T-{d} · Offizieller Start am 15. Dezember 2026',
    h1: 'KI nutzen – so, wie Sie es schon gewohnt sind',
    lead: '„Modu AI“ (모두의 AI, „KI für alle“) ist Koreas kostenloser KI-Dienst für die Öffentlichkeit. Welcher Weg ist für Sie am einfachsten? Wählen Sie einen aus – wir zeigen Ihnen, wie Sie starten.',
    go: '{name} starten →',
    choiceAria: '{how} starten: {name}',
    emptyH: 'Sie wissen nicht, was Sie wählen sollen?',
    emptySub: 'Tippen Sie auf das, was am besten zu Ihnen passt.',
    guideH: '„{name}“ – {how}',
    official: 'Offizielle Vorstellung',
    startH: 'Jetzt starten',
    dev: 'Sie nutzen anscheinend **{dev}** – deshalb steht der passende Button oben.',
    callTop: '{name} Telefon-KI · Zum Anrufen tippen',
    callNote: 'Anruf oder SMS – beides unter dieser Nummer.',
    askH: 'Fragen Sie einfach, wie Sie sprechen',
    askSub: 'Keine Fachbegriffe nötig. Tippen Sie auf eine Frage, um die koreanische Fassung zu kopieren, und fügen Sie sie im gewählten Dienst ein.',
    catsAria: 'Themen',
    askNote: 'Die Fragen sind Beispiele.',
    copyHint: 'Tippen: auf Koreanisch kopieren',
    copied: 'Koreanischen Satz kopiert. Fügen Sie ihn in {name} ein.',
    copyFail: 'Kopieren fehlgeschlagen. Bitte tippen Sie die Frage selbst ein.',
    cmpH: 'So unterscheiden sich die drei Dienste',
    cmpStart: 'So starten Sie', cmpCall: 'So erreichen Sie ihn', cmpGood: 'Ideal für', cmpBtn: 'Anleitung ansehen',
    safeH: 'Vier Regeln für den sicheren Umgang mit KI',
    safeSub: 'KI ist ein kluger Helfer – die letzte Prüfung machen Sie selbst.',
    faqH: 'Häufige Fragen',
    foot1: '**Modu AI leicht gemacht** (모두의 AI 쉬운길) ist ein inoffizieller Leitfaden ohne Verbindung zur Regierung oder zu den Unternehmen. Erstellt auf Grundlage der offiziellen Website, Stand 14. Dezember 2026.',
    footOfficial: 'Offizielle Website',
    footTm: 'Dienstnamen und Marken gehören den jeweiligen Unternehmen.',
    sayOn: 'Vorlesen ist an. Tippen Sie auf einen Text, um ihn zu hören.',
    sayFail: 'Vorlesen ist in diesem Browser nicht verfügbar.'
  },
  devs: { ios: 'ein iPhone oder iPad', android: 'ein Android-Handy', pc: 'einen Computer' },
  tips: [
    '**Geben Sie der KI niemals Passwörter oder Kartennummern.** Bezahlen Sie nur auf der offiziellen Zahlungsseite, die der Dienst anzeigt.',
    '**Prüfen Sie Betrag und Datum vor dem Bezahlen oder Buchen.** Bestätigen Sie erst, wenn alles stimmt.',
    '**Prüfen Sie wichtige Informationen doppelt.** Bei Leistungen, Gesundheit oder Steuern fragen Sie lieber auf der Website oder telefonisch bei der zuständigen Stelle nach.',
    '**Fragen Sie, wenn Sie unsicher sind.** Familie, Bürgerämter (주민센터) oder digitale Lernzentren (디지털배움터) helfen gern. Für Reisende gibt es die Korea Travel Hotline **1330** (u. a. auf Englisch).'
  ],
  faq: [
    ['Kostet das etwas?', 'Laut offizieller Vorstellung können alle Bürgerinnen und Bürger koreanische KI-Dienste über Modu AI kostenlos nutzen. Was Sie über die KI buchen oder kaufen, bezahlen Sie aber separat.'],
    ['Kann ich es auch als Ausländer nutzen?', 'Die offizielle Vorstellung spricht von einem Dienst für alle Bürger (국민). Ob ausländische Einwohner oder Reisende alle Funktionen nutzen können, steht dort nicht – bitte prüfen Sie die offizielle Website. Die Dienste sind für Korea gemacht und überwiegend auf Koreanisch.'],
    ['Muss ich auf Koreanisch schreiben?', 'Nicht unbedingt. Probieren Sie es zuerst in Ihrer Sprache. Kommt die Antwort auf Koreanisch, ergänzen Sie „Bitte antworte auf Deutsch.“ Die Beispielfragen auf dieser Seite werden auf Koreanisch kopiert – das funktioniert am zuverlässigsten.'],
    ['Ab wann kann ich es nutzen?', 'Alle drei Dienste sollen am 15. Dezember 2026 offiziell starten. Die Nummer der A.ll-Telefon-KI ist 1532-1000; weitere Zugangswege finden Sie auf der offiziellen Website.'],
    ['Ist das die offizielle Website?', 'Nein. Dies ist ein inoffizieller Leitfaden für den Einstieg. Genaue und aktuelle Informationen finden Sie auf der offiziellen Website (ai4all.go.kr).']
  ],
  svc: {
    kakao: {
      how: 'über KakaoTalk', by: 'Kakao-Konsortium',
      who: 'Fragen Sie direkt im gewohnten KakaoTalk-Chat',
      one: 'Chatten Sie mit der KI direkt in KakaoTalk – ohne zusätzliche App. Geplant ist, von der Informationssuche über Behördenanträge bis zu Buchungen alles im Chat zu erledigen. Der koreanische Name ist **톡톡박사** („Toktok Baksa“).',
      steps: [
        ['KakaoTalk öffnen', 'Ihr vorhandenes KakaoTalk reicht völlig.'],
        ['Den Kanal „톡톡박사“ finden und hinzufügen', 'Nutzen Sie die **Kanalsuche**, nicht „Freund hinzufügen“ (Kontakte oder ID).',
          ['Tippen Sie unten ganz links in KakaoTalk auf den Tab **Freunde** (**[친구]**).', 'Tippen Sie oben rechts auf die **Lupe (Suche)**.',
           'Geben Sie **톡톡박사** auf Koreanisch ins Suchfeld ein.', 'Wählen Sie in den Ergebnissen unter **Kanäle** (**[채널]**) 톡톡박사 und tippen Sie auf **Kanal hinzufügen** (**[채널 추가]**) – der Chat öffnet sich sofort.'],
          'Vor dem offiziellen Start am 15. Dezember erscheint er eventuell noch nicht in den Suchergebnissen.'],
        ['Fragen Sie ganz natürlich', 'Auch Anträge und Buchungen werden im Chat Schritt für Schritt erklärt.']
      ],
      links: { ios: ['KakaoTalk laden', 'App Store'], android: ['KakaoTalk laden', 'Google Play'], pc: ['Im Web nutzen', 'Web-Version PC/Mac'] },
      chips: [['Chat', 'Suchantworten, Sprachchat'], ['Öffentlich', 'Leistungshinweise, KTX-Züge, staatliche Rente'], ['Spezial', 'Gesundheit, Seniorenquiz, Steuern']],
      start: 'In KakaoTalk suchen (keine Installation)', call: 'Per Chat oder Sprache', good: 'Leistungen oder Rente prüfen und gleich beantragen'
    },
    phone: {
      how: 'per Telefon oder SMS', by: 'SKT-Konsortium',
      who: 'Keine Lust auf Apps? Ein Anruf bei 1532-1000 genügt',
      one: 'Die KI hat eine eigene Telefonnummer (1532-1000). Rufen Sie an oder schreiben Sie eine SMS mit Ihrem Anliegen – Ziel ist, Alltagsaufgaben wie Reservierungen für Sie zu erledigen.',
      steps: [
        ['1532-1000 anrufen oder per SMS schreiben', 'Keine App nötig – fragen Sie einfach wie gewohnt per Telefon.', null, null, 'Der Dienst ist für Korea gemacht; auf Koreanisch funktioniert er am zuverlässigsten.'],
        ['Sagen Sie, was Sie brauchen', 'Zum Beispiel: „Ruf mein Stammrestaurant an und reserviere einen Tisch.“'],
        ['Die KI erledigt es und meldet das Ergebnis', 'Sie erfahren, was erledigt wurde.']
      ],
      links: { ios: ['A.-App laden', 'App Store'], android: ['A.-App laden', 'Google Play'], pc: ['Im Web nutzen', 'Web-Version PC/Mac'] },
      chips: [['Nutzung', 'App, Web, Telefon, SMS'], ['Öffentlich', 'Leistungshinweise, KTX-Züge, E-Bescheinigungen'], ['Spezial', 'Anrufe in Ihrem Auftrag, Jobhilfe']],
      start: '1532-1000 anrufen oder SMS (ohne App)', call: 'Telefon, SMS, App, Web', good: 'Reservierungsanrufe bei Restaurant oder Praxis abgeben'
    },
    search: {
      how: 'beim Suchen im Internet', by: 'KT-Konsortium',
      who: 'Rufen Sie die KI genau dort auf, wo Sie suchen',
      one: 'Nutzen Sie die Dialog-KI „이음“ („Ieum“) in vertrauten Diensten wie Suche und Shopping. Keine Installation: einfach im Browser mit einem Kakao-Konto anmelden und loslegen.',
      steps: [
        ['Auf „이음큐브 öffnen“ tippen', 'Das ist der blaue Button unter **Jetzt starten** auf dieser Seite. Er öffnet 이음큐브 im Portal Daum in einem neuen Fenster.'],
        ['Mit einem Kakao-Konto anmelden', 'Wenn Sie KakaoTalk nutzen, haben Sie schon eines.',
          ['Tippen Sie auf dem Bildschirm „로그인 후 이음큐브를 사용할 수 있어요“ (nach der Anmeldung 이음큐브 nutzen) auf den blauen Button **[로그인]** (Anmelden).',
           'Geben Sie Ihr **Kakao-Konto (E-Mail oder Telefonnummer)** und Ihr **Passwort** ein. Mit dem Handy in der Nähe geht auch die **Anmeldung per QR-Code**.',
           'Nach der Anmeldung kehren Sie automatisch zu 이음큐브 zurück.'],
          null, 'Kein Kakao-Konto? Legen Sie zuerst über **[회원가입]** (Registrieren) auf dem Anmeldebildschirm eines an.'],
        ['In ganzen Sätzen fragen', 'Schreiben Sie, wie Sie einen Freund fragen würden – nicht in Stichworten. Z. B.: „Wie komme ich jetzt am schnellsten zum Bahnhof Seoul?“'],
        ['Die zusammengefasste Antwort lesen', 'Die Antwort nutzt Echtzeit-Informationen. Reicht sie nicht, fragen Sie nach: „Erzähl mir mehr.“']
      ],
      links: { ios: ['이음큐브 öffnen', 'Daum, mobiles Web'], android: ['이음큐브 öffnen', 'Daum, mobiles Web'], pc: ['이음큐브 öffnen', 'Daum, Web · PC/Mac'] },
      chips: [['Alltag', 'Echtzeitsuche, TV'], ['Öffentlich', 'Beratung auf Basis öffentlicher Ausschreibungen (나라장터) und des Bürgerassistenten (국민비서)'], ['Spezial', 'Immobilien, Bildung, Verkehr']],
      start: 'Auf der Daum-Website mit Kakao-Konto anmelden (keine Installation)', call: 'Im Browser in ganzen Sätzen fragen', good: 'Echtzeit-Infos wie Verkehr oder Immobilien'
    }
  },
  // [Thema, Frage, Dienst, koreanische Frage zum Kopieren]
  qs: [
    ['Leistungen', 'Habe ich Anspruch auf Mietzuschuss für junge Leute?', 'kakao', '청년 월세 지원 받을 수 있는지 알려 줘'],
    ['Leistungen', 'Welche Sozialleistungen für Senioren können meine Eltern bekommen?', 'kakao', '우리 부모님이 받을 수 있는 노인 복지 혜택 알려 줘'],
    ['Leistungen', 'Wie prüfe ich meine voraussichtliche staatliche Rente?', 'kakao', '국민연금 예상 수령액은 어떻게 확인해?'],
    ['Unterwegs', 'Wie komme ich jetzt am schnellsten zum Bahnhof Seoul?', 'search', '지금 서울역까지 가장 빨리 가는 방법 알려 줘'],
    ['Unterwegs', 'Zeig mir die KTX-Zeiten nach Busan für Samstagvormittag', 'phone', '이번 주 토요일 오전에 부산 가는 KTX 시간 알려 줘'],
    ['Unterwegs', 'Empfiehl mir einen Ausflug in der Nähe mit Kindern am Wochenende', 'search', '주말에 아이랑 가기 좋은 가까운 곳 추천해 줘'],
    ['Buchungen & Erledigungen', 'Ruf mein Stammrestaurant an und reserviere für 4 Personen am Samstag um 18 Uhr', 'phone', '단골 식당에 전화해서 토요일 저녁 6시 4명 예약해 줘'],
    ['Buchungen & Erledigungen', 'Ruf für mich beim Zahnarzt an und buche einen Termin für morgen Vormittag', 'phone', '내일 오전에 치과 예약 전화 좀 대신 걸어 줘'],
    ['Gesundheit & Alltag', 'Welche Übungen kann ich zu Hause machen, wenn mir die Knie wehtun?', 'kakao', '무릎이 아플 때 집에서 할 수 있는 운동 알려 줘'],
    ['Gesundheit & Alltag', 'Sag mir der Reihe nach, was bei einem Umzug zu tun ist', 'search', '이사할 때 해야 할 일을 순서대로 알려 줘'],
    ['Arbeit & Lernen', 'Finde Jobprogramme, für die ich mich in meinem Alter bewerben kann', 'phone', '내 나이에 지원할 수 있는 취업 프로그램 찾아 줘'],
    ['Arbeit & Lernen', 'Was muss ich beim koreanischen Jahressteuerausgleich beachten?', 'kakao', '연말정산 때 꼭 챙겨야 할 것 알려 줘']
  ]
};

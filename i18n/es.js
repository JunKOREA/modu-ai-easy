// Textos en español. app.js rellena los {name}; **negrita** se muestra en negrita.
window.I18N = {
  speech: 'es-ES',
  t: {
    title: 'Guía fácil de Modu AI (모두의 AI)',
    skip: 'Ir al contenido',
    brandAria: 'Guía fácil de Modu AI — inicio',
    toolsAria: 'Ajustes de visualización',
    font: 'Texto', fs1: 'Normal', fs2: 'Grande', fs3: 'Muy grande',
    say: 'Leer en voz alta',
    langLabel: 'Idioma',
    pillOn: 'Modu AI · Ya disponible gratis',
    pillSoon: 'D-{d} · Lanzamiento oficial el 15 de diciembre de 2026',
    h1: 'Empieza a usar la IA como ya sabes hacerlo',
    lead: '«Modu AI» (모두의 AI, «IA para todos») es el servicio de IA gratuito de Corea para el público. ¿Qué forma te resulta más fácil? Elige una y te mostramos cómo empezar.',
    go: 'Empezar con {name} →',
    choiceAria: 'Empezar {how}: {name}',
    emptyH: '¿No sabes cuál elegir?',
    emptySub: 'Toca la opción que más se parezca a ti.',
    guideH: '«{name}» — {how}',
    official: 'Presentación oficial',
    startH: 'Empieza ya',
    dev: 'Parece que usas **{dev}**, así que el botón adecuado está arriba.',
    callTop: 'IA telefónica {name} · Toca para llamar',
    callNote: 'Llama o envía un SMS a este mismo número.',
    askH: 'Pregunta como si hablaras',
    askSub: 'No hacen falta palabras difíciles. Toca una pregunta para copiar su versión en coreano y pégala en el servicio que elegiste.',
    catsAria: 'Temas',
    askNote: 'Estas preguntas son ejemplos.',
    copyHint: 'Toca para copiar en coreano',
    copied: 'Frase en coreano copiada. Pégala en {name}.',
    copyFail: 'No se pudo copiar. Escribe la pregunta tú mismo.',
    cmpH: 'En qué se diferencian los tres servicios',
    cmpStart: 'Cómo empezar', cmpCall: 'Cómo usarlo', cmpGood: 'Ideal para', cmpBtn: 'Ver cómo empezar',
    safeH: 'Cuatro reglas para usar la IA con seguridad',
    safeSub: 'La IA es una ayuda inteligente, pero la última comprobación la haces tú.',
    faqH: 'Preguntas frecuentes',
    foot1: '**Guía fácil de Modu AI** (모두의 AI 쉬운길) es una guía no oficial, sin relación con el gobierno ni con las empresas. Elaborada a partir del sitio web oficial a fecha del 14 de diciembre de 2026.',
    footOfficial: 'Sitio web oficial',
    footTm: 'Los nombres de los servicios y las marcas pertenecen a sus respectivas empresas.',
    sayOn: 'Lectura en voz alta activada. Toca un texto para escucharlo.',
    sayFail: 'La lectura en voz alta no está disponible en este navegador.'
  },
  devs: { ios: 'un iPhone o iPad', android: 'un teléfono Android', pc: 'un ordenador' },
  tips: [
    '**Nunca le des a la IA tus contraseñas ni números de tarjeta.** Paga solo en la pantalla de pago oficial que muestra el servicio.',
    '**Revisa el importe y la fecha antes de pagar o reservar.** Pulsa «confirmar» solo cuando todo esté bien.',
    '**Comprueba dos veces la información importante.** Para ayudas, salud o impuestos, confírmalo en la web o por teléfono con el organismo correspondiente.',
    '**Si tienes dudas, pregunta.** Tu familia, el centro vecinal (주민센터) o un centro de aprendizaje digital (디지털배움터) pueden ayudarte. Si viajas, la línea Korea Travel Hotline **1330** atiende, entre otros idiomas, en inglés.'
  ],
  faq: [
    ['¿Tiene algún coste?', 'Según la presentación oficial, Modu AI permite a todos los ciudadanos usar gratis servicios de IA coreanos. Lo que reserves o compres a través de la IA se paga aparte.'],
    ['¿Puedo usarlo si no soy coreano?', 'La presentación oficial habla de un servicio para todos los ciudadanos (국민). No dice si los residentes extranjeros o los visitantes pueden usar todas las funciones, así que consulta el sitio web oficial. Los servicios están pensados para Corea y son principalmente en coreano.'],
    ['¿Tengo que escribir en coreano?', 'No necesariamente. Prueba primero en tu idioma. Si la respuesta llega en coreano, añade «Responde en español, por favor». Las preguntas de ejemplo de esta página se copian en coreano, que es lo más fiable.'],
    ['¿Cuándo puedo empezar?', 'Está previsto que los tres servicios se lancen oficialmente el 15 de diciembre de 2026. El número de la IA telefónica A.ll es el 1532-1000; consulta otras formas de acceso en el sitio web oficial.'],
    ['¿Es este el sitio web oficial?', 'No. Es una guía no oficial para ayudarte a empezar. Para información exacta y actualizada, consulta el sitio web oficial (ai4all.go.kr).']
  ],
  svc: {
    kakao: {
      how: 'por KakaoTalk', by: 'Consorcio Kakao',
      who: 'Pregunta directamente en el chat de KakaoTalk que ya usas',
      one: 'Chatea con la IA dentro de KakaoTalk, sin instalar otra aplicación. Se está preparando para que puedas pasar de buscar información a solicitar servicios públicos y hacer reservas, todo dentro del chat. Su nombre en coreano es **톡톡박사** («Toktok Baksa»).',
      steps: [
        ['Abre KakaoTalk', 'Con el KakaoTalk que ya usas es suficiente.'],
        ['Busca y añade el canal «톡톡박사»', 'Usa la **búsqueda de canales**, no «añadir amigo» (contactos o ID).',
          ['Toca la pestaña **Amigos** (**[친구]**) abajo a la izquierda de KakaoTalk.', 'Toca la **lupa (búsqueda)** arriba a la derecha.',
           'Escribe **톡톡박사** en coreano en el cuadro de búsqueda.', 'En **Canales** (**[채널]**) de los resultados, elige 톡톡박사 y toca **Añadir canal** (**[채널 추가]**): el chat se abre al instante.'],
          'Antes del lanzamiento oficial del 15 de diciembre puede que aún no aparezca en los resultados.'],
        ['Pregunta con naturalidad', 'Las solicitudes y reservas también se guían paso a paso en el chat.']
      ],
      links: { ios: ['Descargar KakaoTalk', 'App Store'], android: ['Descargar KakaoTalk', 'Google Play'], pc: ['Usar en la web', 'Versión web PC/Mac'] },
      chips: [['Chat', 'respuestas de búsqueda, chat por voz'], ['Público', 'avisos de ayudas, trenes KTX, pensión nacional'], ['Especial', 'salud, juegos de preguntas para mayores, impuestos']],
      start: 'Búscalo en KakaoTalk (sin instalar nada)', call: 'Por chat o por voz', good: 'Consultar ayudas o la pensión y solicitarlas'
    },
    phone: {
      how: 'por teléfono o SMS', by: 'Consorcio SKT',
      who: '¿No te llevas bien con las apps? Basta una llamada al 1532-1000',
      one: 'La IA tiene su propio número de teléfono (1532-1000). Llama o envía un SMS con lo que necesitas: su objetivo es encargarse por ti de tareas cotidianas como las reservas.',
      steps: [
        ['Llama o escribe al 1532-1000', 'No hace falta ninguna app: pregunta por teléfono como siempre.', null, null, 'Está pensado para Corea, así que en coreano funciona de forma más fiable.'],
        ['Di lo que necesitas', 'Por ejemplo: «Llama a mi restaurante de siempre y reserva una mesa».'],
        ['La IA se encarga y te dice el resultado', 'Te informará de lo que se ha hecho.']
      ],
      links: { ios: ['Descargar la app A.', 'App Store'], android: ['Descargar la app A.', 'Google Play'], pc: ['Usar en la web', 'Versión web PC/Mac'] },
      chips: [['Acceso', 'app, web, teléfono, SMS'], ['Público', 'avisos de ayudas, trenes KTX, certificados electrónicos'], ['Especial', 'llamadas en tu nombre, ayuda para el empleo']],
      start: 'Llamar o escribir al 1532-1000 (sin app)', call: 'Teléfono, SMS, app, web', good: 'Delegar las llamadas para reservar en restaurantes o clínicas'
    },
    search: {
      how: 'mientras buscas en internet', by: 'Consorcio KT',
      who: 'Llama a la IA justo donde buscas',
      one: 'Usa la IA conversacional «이음» («Ieum») dentro de servicios que ya conoces, como la búsqueda y las compras. Sin instalar nada: inicia sesión con una cuenta Kakao en tu navegador y empieza a preguntar.',
      steps: [
        ['Toca el botón «Abrir 이음큐브»', 'Es el botón azul de **Empieza ya** en esta página. Abre 이음큐브 en el portal Daum en una ventana nueva.'],
        ['Inicia sesión con una cuenta Kakao', 'Si usas KakaoTalk, ya tienes una.',
          ['En la pantalla «로그인 후 이음큐브를 사용할 수 있어요» (inicia sesión para usar 이음큐브), toca el botón azul **[로그인]** (iniciar sesión).',
           'Escribe tu **cuenta Kakao (correo o número de teléfono)** y tu **contraseña**. Si tienes el móvil a mano, también puedes usar el **inicio de sesión con código QR**.',
           'Al terminar, vuelves automáticamente a 이음큐브.'],
          null, '¿No tienes cuenta Kakao? Crea una primero con **[회원가입]** (registrarse) en la pantalla de inicio de sesión.'],
        ['Pregunta con una frase completa', 'Escribe como si se lo preguntaras a un amigo, no con palabras clave. Ej.: «¿Cuál es la forma más rápida de llegar ahora a la estación de Seúl?»'],
        ['Lee la respuesta resumida', 'La respuesta se basa en información en tiempo real. Si no es suficiente, sigue con «Cuéntame más».']
      ],
      links: { ios: ['Abrir 이음큐브', 'Daum, web móvil'], android: ['Abrir 이음큐브', 'Daum, web móvil'], pc: ['Abrir 이음큐브', 'Daum, web · PC/Mac'] },
      chips: [['Día a día', 'búsqueda en tiempo real, TV'], ['Público', 'asesoría basada en contratación pública (나라장터) y el asistente público (국민비서)'], ['Especial', 'inmobiliaria, educación, transporte']],
      start: 'Iniciar sesión con cuenta Kakao en la web de Daum (sin instalar nada)', call: 'Una frase completa en el navegador', good: 'Información en tiempo real, como transporte o vivienda'
    }
  },
  // [tema, pregunta, servicio, pregunta en coreano para copiar]
  qs: [
    ['Ayudas', '¿Puedo recibir la ayuda al alquiler para jóvenes?', 'kakao', '청년 월세 지원 받을 수 있는지 알려 줘'],
    ['Ayudas', '¿Qué ayudas para mayores pueden recibir mis padres?', 'kakao', '우리 부모님이 받을 수 있는 노인 복지 혜택 알려 줘'],
    ['Ayudas', '¿Cómo consulto cuánto cobraré de pensión nacional?', 'kakao', '국민연금 예상 수령액은 어떻게 확인해?'],
    ['Desplazamientos', '¿Cuál es la forma más rápida de llegar ahora a la estación de Seúl?', 'search', '지금 서울역까지 가장 빨리 가는 방법 알려 줘'],
    ['Desplazamientos', 'Dime los horarios del KTX a Busan para el sábado por la mañana', 'phone', '이번 주 토요일 오전에 부산 가는 KTX 시간 알려 줘'],
    ['Desplazamientos', 'Recomiéndame un sitio cercano para ir con niños este fin de semana', 'search', '주말에 아이랑 가기 좋은 가까운 곳 추천해 줘'],
    ['Reservas y gestiones', 'Llama a mi restaurante de siempre y reserva para 4 el sábado a las 18:00', 'phone', '단골 식당에 전화해서 토요일 저녁 6시 4명 예약해 줘'],
    ['Reservas y gestiones', 'Llama por mí al dentista para pedir cita mañana por la mañana', 'phone', '내일 오전에 치과 예약 전화 좀 대신 걸어 줘'],
    ['Salud y hogar', '¿Qué ejercicios puedo hacer en casa si me duelen las rodillas?', 'kakao', '무릎이 아플 때 집에서 할 수 있는 운동 알려 줘'],
    ['Salud y hogar', 'Dime en orden todo lo que hay que hacer en una mudanza', 'search', '이사할 때 해야 할 일을 순서대로 알려 줘'],
    ['Trabajo y estudios', 'Busca programas de empleo a los que pueda apuntarme a mi edad', 'phone', '내 나이에 지원할 수 있는 취업 프로그램 찾아 줘'],
    ['Trabajo y estudios', '¿Qué debo revisar en el ajuste fiscal de fin de año?', 'kakao', '연말정산 때 꼭 챙겨야 할 것 알려 줘']
  ]
};

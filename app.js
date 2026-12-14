{
const LAUNCH = new Date(2026, 11, 15); // 2026-12-15 local
const SITE = 'https://ai4all.go.kr/page/service/';

const ART = {
  kakao: `<svg class="art" viewBox="0 0 320 200" aria-hidden="true">
    <rect width="320" height="200" fill="#ffd43b"/><circle cx="270" cy="30" r="70" fill="#ffe27a"/>
    <ellipse cx="150" cy="188" rx="70" ry="9" fill="#d9ab00"/>
    <rect x="100" y="22" width="104" height="170" rx="18" fill="#1d2433"/><rect x="107" y="32" width="90" height="150" rx="11" fill="#fff"/>
    <rect x="107" y="32" width="90" height="22" rx="11" fill="#eef1f7"/><circle cx="121" cy="43" r="5" fill="#ffd43b"/><rect x="131" y="40" width="34" height="6" rx="3" fill="#c3cad9"/>
    <rect x="114" y="64" width="56" height="20" rx="9" fill="#eef1f7"/><rect x="134" y="92" width="56" height="28" rx="9" fill="#ffd43b"/>
    <rect x="114" y="128" width="64" height="20" rx="9" fill="#eef1f7"/><rect x="146" y="156" width="44" height="16" rx="8" fill="#ffd43b"/>
    <path d="M214 60h70a16 16 0 0 1 16 16v30a16 16 0 0 1-16 16h-46l-18 14 4-14h-10a16 16 0 0 1-16-16V76a16 16 0 0 1 16-16z" fill="#1d2433"/>
    <text x="249" y="99" fill="#ffd43b" font-size="24" font-weight="900" text-anchor="middle" font-family="sans-serif">AI</text></svg>`,
  phone: `<svg class="art" viewBox="0 0 320 200" aria-hidden="true">
    <rect width="320" height="200" fill="#ff6b4a"/><circle cx="60" cy="170" r="90" fill="#ff8466"/>
    <ellipse cx="128" cy="184" rx="80" ry="9" fill="#cc4a2e"/>
    <path d="M62 70c0-20 30-34 66-34s66 14 66 34v12c0 8-6 12-14 10l-22-6c-6-2-8-6-8-12v-6c-14-4-30-4-44 0v6c0 6-2 10-8 12l-22 6c-8 2-14-2-14-10z" fill="#fff"/>
    <path d="M62 82c0 8 6 12 14 10l22-6c6-2 8-6 8-12h-44z" fill="#ffd9cf"/>
    <rect x="74" y="104" width="108" height="74" rx="16" fill="#fff"/><rect x="74" y="160" width="108" height="18" rx="9" fill="#ffd9cf"/>
    ${[0,1,2].map(r=>[0,1,2].map(c=>`<circle cx="${102+c*26}" cy="${120+r*16}" r="5.5" fill="#ff6b4a"/>`).join('')).join('')}
    <path d="M210 40h76a14 14 0 0 1 14 14v34a14 14 0 0 1-14 14h-52l-18 14 4-14h-10a14 14 0 0 1-14-14V54a14 14 0 0 1 14-14z" fill="#1d2433"/>
    <circle cx="228" cy="71" r="6" fill="#fff"/><circle cx="248" cy="71" r="6" fill="#fff"/><circle cx="268" cy="71" r="6" fill="#fff"/>
    <path d="M206 128a30 30 0 0 1 0 40M222 118a46 46 0 0 1 0 60" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`,
  search: `<svg class="art" viewBox="0 0 320 200" aria-hidden="true">
    <rect width="320" height="200" fill="#4dabf7"/><circle cx="290" cy="180" r="90" fill="#74c0fc"/>
    <ellipse cx="160" cy="190" rx="120" ry="8" fill="#2f86cc"/>
    <rect x="36" y="22" width="248" height="164" rx="16" fill="#fff"/><path d="M36 38a16 16 0 0 1 16-16h216a16 16 0 0 1 16 16v8H36z" fill="#1d2433"/>
    <circle cx="52" cy="34" r="4" fill="#ff6b4a"/><circle cx="66" cy="34" r="4" fill="#ffd43b"/><circle cx="80" cy="34" r="4" fill="#4dabf7"/>
    <rect x="58" y="62" width="204" height="34" rx="17" fill="#eef5ff" stroke="#4dabf7" stroke-width="3"/>
    <circle cx="80" cy="79" r="8" stroke="#1d2433" stroke-width="3.5" fill="none"/><path d="M86 85l7 7" stroke="#1d2433" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="100" y="75" width="90" height="8" rx="4" fill="#c3cad9"/><rect x="214" y="67" width="42" height="24" rx="12" fill="#1b4ddb"/>
    <text x="235" y="84" fill="#fff" font-size="12" font-weight="800" text-anchor="middle" font-family="sans-serif">AI</text>
    <rect x="58" y="110" width="150" height="62" rx="12" fill="#eef5ff"/><rect x="70" y="122" width="100" height="8" rx="4" fill="#4dabf7"/>
    <rect x="70" y="138" width="124" height="7" rx="3.5" fill="#c3cad9"/><rect x="70" y="152" width="84" height="7" rx="3.5" fill="#c3cad9"/>
    <rect x="218" y="110" width="44" height="62" rx="12" fill="#ffd43b"/><path d="M230 148l10-14 10 14z" fill="#1d2433"/></svg>`
};

const SVC = [
  { id:'kakao', how:'카카오톡으로', name:'톡톡박사', by:'카카오 컨소시엄', c:'#ffd43b',
    who:'늘 쓰던 카카오톡 대화창에서 물어봐요',
    one:'따로 앱을 깔 필요 없이 카카오톡에서 AI와 대화해요. 정보 검색부터 공공서비스 신청, 예약까지 대화 안에서 이어 갈 수 있도록 준비 중이에요.',
    steps:[['카카오톡을 열어요','지금 쓰고 계신 카카오톡이면 충분해요.'],
      ['‘톡톡박사’ 채널을 찾아 추가해요','친구 찾기(연락처·ID 추가)가 아니라 **채널 검색**으로 찾아요.',
        ['카카오톡 아래쪽 맨 왼쪽 **[친구]** 탭을 눌러요.','오른쪽 위의 **돋보기(검색)** 모양을 눌러요.',
         '검색창에 **톡톡박사**를 입력해요.','검색 결과의 **[채널]** 항목에서 톡톡박사를 고르고 **[채널 추가]**를 누르면 바로 대화창이 열려요.'],
        '12월 15일 정식 출시 전에는 검색 결과에 아직 나오지 않을 수 있어요.'],['말하듯이 물어보세요','신청이나 예약도 대화창에서 차례로 안내받아요.']],
    links:{ ios:['카카오톡 받기','App Store','https://itunes.apple.com/kr/app/id362057947'],
            android:['카카오톡 받기','Google Play','https://play.google.com/store/apps/details?id=com.kakao.talk'],
            pc:['웹에서 바로 쓰기','PC·Mac 웹 버전','https://ai4all.kakao.com/'] },
    chips:[['대화','검색 답변, 음성 대화'],['공공','혜택알리미·KTX·국민연금'],['특화','건강, 시니어 퀴즈, 세무']],
    start:'카카오톡에서 찾기 (설치 필요 없음)', call:'채팅으로 묻기, 음성 대화', good:'지원금·연금을 알아보고 신청까지 하고 싶을 때' },
  { id:'phone', how:'전화·문자로', name:'A.ll', by:'SKT 컨소시엄', c:'#ff6b4a',
    who:'앱이 어려워도 1532-1000 전화 한 통이면 돼요',
    one:'AI에게 전용 전화번호(1532-1000)가 있어요. 전화하거나 문자를 보내 필요한 일을 맡기면, 예약처럼 일상의 일을 대신 처리하는 것을 목표로 해요.',
    tel:'1532-1000',
    steps:[['1532-1000으로 전화나 문자를 해요','앱을 몰라도 익숙한 전화로 편하게 물어보면 돼요.'],['필요한 일을 말해요','“단골 식당에 전화해서 예약해 줘”처럼 편하게요.'],['AI가 처리하고 결과를 알려 줘요','처리한 내용을 다시 안내받아요.']],
    links:{ ios:['A. 앱 받기','App Store','https://my-adot.onelink.me/MAbS/9zfiiam1'],
            android:['A. 앱 받기','Google Play','https://my-adot.onelink.me/MAbS/9zfiiam1'],
            pc:['웹에서 바로 쓰기','PC·Mac 웹 버전','https://all.adot.ai/'] },
    chips:[['이용','앱·웹·전화·문자'],['공공','혜택알리미·KTX·전자증명'],['특화','전화 대신 걸기·취업지원']],
    start:'1532-1000으로 전화·문자 (앱 몰라도 괜찮음)', call:'전화, 문자, 앱, 웹', good:'식당·병원 예약 전화를 대신 맡기고 싶을 때' },
  { id:'search', how:'인터넷 검색하다가', name:'이음큐브', by:'KT 컨소시엄', c:'#4dabf7',
    who:'검색하던 그 자리에서 AI를 불러요',
    one:'대화형 AI ‘이음’을 검색·쇼핑처럼 익숙한 서비스 안에서 불러 써요. 앱을 깔 필요 없이, 인터넷 창에서 카카오계정으로 로그인만 하면 바로 물어볼 수 있어요.',
    steps:[
      ['‘이음큐브 바로 쓰기’ 버튼을 눌러요','이 화면의 **바로 시작하기**에 있는 파란 버튼이에요. 누르면 포털 다음(Daum)의 이음큐브 화면이 새 창으로 열려요.'],
      ['카카오계정으로 로그인해요','카카오톡을 쓰신다면 이미 카카오계정이 있어요.',
        ['“로그인 후 이음큐브를 사용할 수 있어요” 화면에서 파란 **[로그인]** 버튼을 눌러요.',
         '카카오톡에 쓰는 **카카오계정(이메일 또는 전화번호)**과 **비밀번호**를 넣어요. 휴대폰이 옆에 있다면 **QR코드 로그인**도 돼요.',
         '로그인이 끝나면 이음큐브 화면으로 저절로 돌아와요.'],
        null, '카카오계정이 없다면 로그인 화면의 **[회원가입]**으로 먼저 만들어요.'],
      ['궁금한 것을 문장으로 물어봐요','검색어 대신 친구에게 묻듯 적고 보내요. 예) “지금 서울역까지 가장 빨리 가는 방법 알려 줘”'],
      ['정리된 답을 확인해요','실시간 정보로 정리된 답이 나와요. 부족하면 “더 자세히 알려 줘”처럼 이어서 물어보면 돼요.']],
    links:{ ios:['이음큐브 바로 쓰기','다음(Daum) 모바일 웹','https://ai.daum.net/moai?w=ai'],
            android:['이음큐브 바로 쓰기','다음(Daum) 모바일 웹','https://ai.daum.net/moai?w=ai'],
            pc:['이음큐브 바로 쓰기','다음(Daum) 웹 · PC·Mac','https://ai.daum.net/moai?w=ai'] },
    chips:[['생활','실시간 검색·TV'],['공공','나라장터·국민비서 기반 상담'],['특화','부동산, 교육, 교통']],
    start:'다음(Daum) 웹에서 카카오계정 로그인 (설치 필요 없음)', call:'인터넷 창에 문장으로 묻기', good:'교통·부동산처럼 실시간 정보가 필요할 때' }
];
const OFFICIAL = { kakao:'kakao', phone:'skt', search:'kt' };

const QS = [
  ['복지·혜택','청년 월세 지원 받을 수 있는지 알려 줘','kakao'],
  ['복지·혜택','우리 부모님이 받을 수 있는 노인 복지 혜택 알려 줘','kakao'],
  ['복지·혜택','국민연금 예상 수령액은 어떻게 확인해?','kakao'],
  ['교통·나들이','지금 서울역까지 가장 빨리 가는 방법 알려 줘','search'],
  ['교통·나들이','이번 주 토요일 오전에 부산 가는 KTX 시간 알려 줘','phone'],
  ['교통·나들이','주말에 아이랑 가기 좋은 가까운 곳 추천해 줘','search'],
  ['예약·대신하기','단골 식당에 전화해서 토요일 저녁 6시 4명 예약해 줘','phone'],
  ['예약·대신하기','내일 오전에 치과 예약 전화 좀 대신 걸어 줘','phone'],
  ['건강·생활','무릎이 아플 때 집에서 할 수 있는 운동 알려 줘','kakao'],
  ['건강·생활','이사할 때 해야 할 일을 순서대로 알려 줘','search'],
  ['일·배움','내 나이에 지원할 수 있는 취업 프로그램 찾아 줘','phone'],
  ['일·배움','연말정산 때 꼭 챙겨야 할 것 알려 줘','kakao']
];
const CATS = [...new Set(QS.map(q => q[0]))];

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId = id => SVC.find(s => s.id === id);
const store = { get:k => { try { return localStorage.getItem(k); } catch { return null; } },
                set:(k,v) => { try { localStorage.setItem(k, v); } catch {} } };

const ua = navigator.userAgent;
const DEVICE = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios'
  : /Android/.test(ua) ? 'android' : 'pc';
const DEV_NAME = { ios:'아이폰·아이패드', android:'안드로이드 휴대폰', pc:'컴퓨터' };

const today = new Date(); today.setHours(0,0,0,0);
const daysLeft = Math.round((LAUNCH - today) / 864e5);
const launched = daysLeft <= 0;
$('#status').textContent = launched ? '모두의 AI · 지금 무료로 쓸 수 있어요'
  : `D-${daysLeft} · 12월 15일 정식 출시 예정`;

$('#choices').innerHTML = SVC.map(s => `
  <a class="choice" role="listitem" href="#${s.id}" data-id="${s.id}" aria-label="${esc(s.how)} 시작하기: ${esc(s.name)}">
    ${ART[s.id]}
    <span class="how">${esc(s.how)}</span>
    <span class="who">${esc(s.who)}</span>
    <span class="go" style="background:${s.c};color:#111">${esc(s.name)} 시작하기 →</span>
  </a>`).join('');

const linkBtn = (l, main) => `<a class="btn${main ? ' main' : ''}" href="${esc(l[2])}" rel="noopener" target="_blank">
  <span>${esc(l[0])}<br><small>${esc(l[1])}</small></span><span class="ar" aria-hidden="true">→</span></a>`;

const renderEmpty = () => {
  $('#guide').innerHTML = `<div class="wrap">
    <h2>어떤 걸 고를지 모르겠다면</h2>
    <p class="sub">아래 셋 중 나와 가장 비슷한 것을 누르세요.</p>
    <div class="btns">${SVC.map(s => `<a class="btn" href="#${s.id}" style="border-left:10px solid ${s.c}">
      <span>${esc(s.good)}<br><small>${esc(s.name)} · ${esc(s.how)}</small></span><span class="ar" aria-hidden="true">→</span></a>`).join('')}</div></div>`;
};

// **굵게** 표시만 허용하고 나머지는 모두 이스케이프
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
// [제목, 설명, 세부 단계, 출시 전 안내, 항상 보이는 도움말]
const renderStep = ([title, desc, subs, preNote, tip]) => `<li><div><b>${esc(title)}</b><span>${fmt(desc)}</span>
  ${subs ? `<ol class="sub">${subs.map(x => `<li>${fmt(x)}</li>`).join('')}</ol>` : ''}
  ${preNote && !launched ? `<small class="snote">${esc(preNote)}</small>` : ''}
  ${tip ? `<small class="snote">${fmt(tip)}</small>` : ''}</div></li>`;

const renderGuide = s => {
  const order = [DEVICE, ...['ios','android','pc'].filter(d => d !== DEVICE)];
  const seen = new Set();
  const others = order.slice(1).map(d => s.links[d]).filter(l => !seen.has(l[2]) && l[2] !== s.links[DEVICE][2] && seen.add(l[2]));
  const call = s.tel ? `<a class="call" href="tel:${s.tel.replace(/\D/g, '')}">
    <small>${esc(s.name)} 전화 AI · 눌러서 전화 걸기</small><b>${esc(s.tel)}</b>
    <span>전화도 문자도 이 번호로 하면 돼요.</span></a>` : '';
  $('#guide').innerHTML = `<div class="wrap" style="--c:${s.c}">
    <div class="gh"><div>
      <span class="tag" style="background:${s.c}">${esc(s.by)}</span>
      <h2>${esc(s.how)} 쓰는 ‘${esc(s.name)}’</h2>
      <p>${esc(s.one)}</p></div>
      <a class="btn" href="${SITE}${OFFICIAL[s.id]}" rel="noopener" target="_blank"><span>공식 소개 보기<br><small>ai4all.go.kr</small></span><span class="ar" aria-hidden="true">→</span></a>
    </div>
    <div class="ggrid">
      <ol class="steps">${s.steps.map(renderStep).join('')}</ol>
      <div class="start">
        <h3>바로 시작하기</h3>
        <p class="dev">지금 <b>${DEV_NAME[DEVICE]}</b>로 보고 계신 것 같아 맞는 버튼을 맨 위에 두었어요.</p>
        ${call}
        <div class="btns">${linkBtn(s.links[DEVICE], !s.tel)}${others.map(l => linkBtn(l, false)).join('')}</div>
        <ul class="chips">${s.chips.map(c => `<li><b>${esc(c[0])}</b>${esc(c[1])}</li>`).join('')}</ul>
      </div>
    </div></div>`;
};

const route = (scroll) => {
  const s = byId(location.hash.slice(1));
  document.querySelectorAll('.choice').forEach(a => a.setAttribute('aria-current', String(!!s && a.dataset.id === s.id)));
  if (!s) { renderEmpty(); return; }
  renderGuide(s);
  if (scroll) { const g = $('#guide'); g.scrollIntoView({ block:'start' }); g.focus({ preventScroll:true }); }
};
window.addEventListener('hashchange', () => route(true));
route(true);

let cat = CATS[0];
const renderCats = () => {
  $('#cats').innerHTML = CATS.map(c => `<button class="cat" role="tab" id="cat-${CATS.indexOf(c)}" aria-selected="${c === cat}">${esc(c)}</button>`).join('');
  $('#qs').innerHTML = QS.filter(q => q[0] === cat).map(q => { const s = byId(q[2]); return `<li style="--c:${s.c}">
    <button class="q" data-q="${esc(q[1])}" data-s="${s.id}"><span class="t">“${esc(q[1])}”</span>
    <span class="m"><i>${esc(s.name)}</i><span>눌러서 복사</span></span></button></li>`; }).join('');
};
$('#cats').addEventListener('click', e => { const b = e.target.closest('.cat'); if (!b) return; cat = b.textContent; renderCats(); });
renderCats();

let tt;
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); };
$('#qs').addEventListener('click', async e => {
  const b = e.target.closest('.q'); if (!b) return;
  const s = byId(b.dataset.s);
  try { await navigator.clipboard.writeText(b.dataset.q); toast(`복사했어요. ${s.name}에 붙여 넣어 보세요.`); }
  catch { toast('복사가 안 됐어요. 질문을 보고 그대로 적어 주세요.'); }
});

$('#cmp').innerHTML = SVC.map(s => `<div class="col" style="--c:${s.c}">
  <h3><small>${esc(s.by)}</small>${esc(s.name)}</h3>
  <dl><div><dt>시작하려면</dt><dd>${esc(s.start)}</dd></div>
  <div><dt>이렇게 불러요</dt><dd>${esc(s.call)}</dd></div>
  <div><dt>이럴 때 좋아요</dt><dd>${esc(s.good)}</dd></div></dl>
  <a class="btn" style="margin-top:16px" href="#${s.id}"><span>시작 방법 보기</span><span class="ar" aria-hidden="true">→</span></a></div>`).join('');

const setFs = v => {
  document.documentElement.dataset.fs = v;
  document.querySelectorAll('.fs').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.fs === v)));
  store.set('easy-ai-fs', v);
};
document.querySelectorAll('.fs').forEach(b => b.addEventListener('click', () => setFs(b.dataset.fs)));
setFs(['1','2','3'].includes(store.get('easy-ai-fs')) ? store.get('easy-ai-fs') : '1');

const synth = window.speechSynthesis;
if (synth && window.SpeechSynthesisUtterance) {
  const sayBtn = $('#say'); let on = false, last;
  sayBtn.hidden = false;
  const speak = (text, el) => {
    try {
      synth.cancel(); last?.classList.remove('speaking');
      const u = new SpeechSynthesisUtterance(text); u.lang = 'ko-KR'; u.rate = .92;
      if (el) { el.classList.add('speaking'); last = el; u.onend = () => el.classList.remove('speaking'); }
      synth.speak(u);
    } catch { toast('이 브라우저에서는 소리로 듣기를 쓸 수 없어요.'); }
  };
  sayBtn.addEventListener('click', () => {
    on = !on; sayBtn.setAttribute('aria-pressed', String(on));
    on ? speak('소리로 듣기를 켰어요. 듣고 싶은 글을 누르세요.') : (synth.cancel(), last?.classList.remove('speaking'));
  });
  document.addEventListener('click', e => {
    if (!on || e.target.closest('.tools')) return;
    const el = e.target.closest('h1,h2,h3,p,li,summary,.choice,.btn,dd');
    if (el) speak(el.innerText.replace(/[→“”]/g, ' '), el);
  });
}
}

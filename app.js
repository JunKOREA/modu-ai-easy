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

// 파일이 바뀌면 이 값을 올려 브라우저가 새 파일을 받게 합니다 (index.html의 ?v=도 함께).
const VER = '20261215a';
const LANGS = [['ko', '한국어'], ['en', 'English'], ['fr', 'Français'], ['ja', '日本語'], ['de', 'Deutsch'], ['zh', '简体中文'], ['es', 'Español'], ['vi', 'Tiếng Việt'], ['th', 'ภาษาไทย'], ['id', 'Bahasa Indonesia']];

// 언어와 상관없는 정보: 서비스 이름, 색, 주소, 전화번호
const META = {
  kakao: { name: '톡톡박사', c: '#ffd43b', official: 'kakao',
    urls: { ios: 'https://itunes.apple.com/kr/app/id362057947', android: 'https://play.google.com/store/apps/details?id=com.kakao.talk', pc: 'https://ai4all.kakao.com/' } },
  phone: { name: 'A.ll', c: '#ff6b4a', official: 'skt', tel: '1532-1000',
    urls: { ios: 'https://my-adot.onelink.me/MAbS/9zfiiam1', android: 'https://my-adot.onelink.me/MAbS/9zfiiam1', pc: 'https://all.adot.ai/' } },
  search: { name: '이음큐브', c: '#4dabf7', official: 'kt',
    urls: { ios: 'https://ai.daum.net/moai?w=ai', android: 'https://ai.daum.net/moai?w=ai', pc: 'https://ai.daum.net/moai?w=ai' } }
};
const DEVICES = ['ios', 'android', 'pc'];

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// **굵게** 표시만 허용하고 나머지는 모두 이스케이프
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const tpl = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } },
                set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

const isLang = c => LANGS.some(l => l[0] === c);
const pickLang = () => {
  const q = new URLSearchParams(location.search).get('lang');
  if (isLang(q)) return q;
  const saved = store.get('easy-ai-lang');
  if (isLang(saved)) return saved;
  for (const n of navigator.languages || [navigator.language || '']) {
    const c = String(n).slice(0, 2).toLowerCase();
    if (isLang(c)) return c;
  }
  return 'ko';
};

const ua = navigator.userAgent;
const DEVICE = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios'
  : /Android/.test(ua) ? 'android' : 'pc';

const today = new Date(); today.setHours(0, 0, 0, 0);
const daysLeft = Math.round((LAUNCH - today) / 864e5);
const launched = daysLeft <= 0;

let tt;
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); };

const applyStatic = (code, L) => {
  document.documentElement.lang = code;
  document.title = L.t.title;
  document.querySelectorAll('[data-t]').forEach(el => { const v = L.t[el.dataset.t]; if (v != null) el.innerHTML = fmt(v); });
  document.querySelectorAll('[data-ta]').forEach(el => { const v = L.t[el.dataset.ta]; if (v != null) el.setAttribute('aria-label', v); });
  $('#tips').innerHTML = L.tips.map(x => `<li>${fmt(x)}</li>`).join('');
  $('#faqs').innerHTML = L.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${fmt(a)}</p></details>`).join('');
  $('#status').textContent = launched ? L.t.pillOn : tpl(L.t.pillSoon, { d: daysLeft });
};

const setupLangMenu = code => {
  const sel = $('#lang');
  sel.innerHTML = LANGS.map(([c, n]) => `<option value="${c}" lang="${c}"${c === code ? ' selected' : ''}>${esc(n)}</option>`).join('');
  sel.addEventListener('change', () => {
    store.set('easy-ai-lang', sel.value);
    const url = new URL(location.href);
    url.searchParams.set('lang', sel.value);
    location.href = url.toString();
  });
};

const start = (code, L) => {
  const T = L.t;
  store.set('easy-ai-lang', code);
  applyStatic(code, L);
  setupLangMenu(code);

  const SVC = Object.keys(META).map(id => ({ id, ...META[id], ...L.svc[id],
    links: Object.fromEntries(DEVICES.map(d => [d, [...L.svc[id].links[d], META[id].urls[d]]])) }));
  const byId = id => SVC.find(s => s.id === id);

  $('#choices').innerHTML = SVC.map(s => `
    <a class="choice" role="listitem" href="#${s.id}" data-id="${s.id}" aria-label="${esc(tpl(T.choiceAria, { how: s.how, name: s.name }))}">
      ${ART[s.id]}
      <span class="how">${esc(s.how)}</span>
      <span class="who">${esc(s.who)}</span>
      <span class="go" style="background:${s.c};color:#111">${esc(tpl(T.go, { name: s.name }))}</span>
    </a>`).join('');

  const linkBtn = (l, main) => `<a class="btn${main ? ' main' : ''}" href="${esc(l[2])}" rel="noopener" target="_blank">
    <span>${esc(l[0])}<br><small>${esc(l[1])}</small></span><span class="ar" aria-hidden="true">→</span></a>`;

  const renderEmpty = () => {
    $('#guide').innerHTML = `<div class="wrap">
      <h2>${esc(T.emptyH)}</h2>
      <p class="sub">${esc(T.emptySub)}</p>
      <div class="btns">${SVC.map(s => `<a class="btn" href="#${s.id}" style="border-left:10px solid ${s.c}">
        <span>${esc(s.good)}<br><small>${esc(s.name)} · ${esc(s.how)}</small></span><span class="ar" aria-hidden="true">→</span></a>`).join('')}</div></div>`;
  };

  // [제목, 설명, 세부 단계, 출시 전에만 보이는 안내, 항상 보이는 도움말]
  const renderStep = ([title, desc, subs, preNote, tip]) => `<li><div><b>${esc(title)}</b><span>${fmt(desc)}</span>
    ${subs ? `<ol class="sub">${subs.map(x => `<li>${fmt(x)}</li>`).join('')}</ol>` : ''}
    ${preNote && !launched ? `<small class="snote">${fmt(preNote)}</small>` : ''}
    ${tip ? `<small class="snote">${fmt(tip)}</small>` : ''}</div></li>`;

  const renderGuide = s => {
    const seen = new Set([s.links[DEVICE][2]]);
    const others = DEVICES.filter(d => d !== DEVICE).map(d => s.links[d]).filter(l => !seen.has(l[2]) && seen.add(l[2]));
    const call = s.tel ? `<a class="call" href="tel:${s.tel.replace(/\D/g, '')}">
      <small>${esc(tpl(T.callTop, { name: s.name }))}</small><b>${esc(s.tel)}</b>
      <span>${esc(T.callNote)}</span></a>` : '';
    $('#guide').innerHTML = `<div class="wrap" style="--c:${s.c}">
      <div class="gh"><div>
        <span class="tag" style="background:${s.c}">${esc(s.by)}</span>
        <h2>${esc(tpl(T.guideH, { how: s.how, name: s.name }))}</h2>
        <p>${fmt(s.one)}</p></div>
        <a class="btn" href="${SITE}${s.official}" rel="noopener" target="_blank"><span>${esc(T.official)}<br><small>ai4all.go.kr</small></span><span class="ar" aria-hidden="true">→</span></a>
      </div>
      <div class="ggrid">
        <ol class="steps">${s.steps.map(renderStep).join('')}</ol>
        <div class="start">
          <h3>${esc(T.startH)}</h3>
          <p class="dev">${fmt(tpl(T.dev, { dev: L.devs[DEVICE] }))}</p>
          ${call}
          <div class="btns">${linkBtn(s.links[DEVICE], !s.tel)}${others.map(l => linkBtn(l, false)).join('')}</div>
          <ul class="chips">${s.chips.map(c => `<li><b>${esc(c[0])}</b>${esc(c[1])}</li>`).join('')}</ul>
        </div>
      </div></div>`;
  };

  const route = scroll => {
    const s = byId(location.hash.slice(1));
    document.querySelectorAll('.choice').forEach(a => a.setAttribute('aria-current', String(!!s && a.dataset.id === s.id)));
    if (!s) { renderEmpty(); return; }
    renderGuide(s);
    if (scroll) { const g = $('#guide'); g.scrollIntoView({ block: 'start' }); g.focus({ preventScroll: true }); }
  };
  window.addEventListener('hashchange', () => route(true));
  route(true);

  // 질문 예시: [분야, 질문, 서비스, (외국어판) 한국어 질문]
  const CATS = [...new Set(L.qs.map(q => q[0]))];
  let cat = CATS[0];
  const renderCats = () => {
    $('#cats').innerHTML = CATS.map((c, i) => `<button class="cat" role="tab" id="cat-${i}" data-i="${i}" aria-selected="${c === cat}">${esc(c)}</button>`).join('');
    $('#qs').innerHTML = L.qs.filter(q => q[0] === cat).map(q => { const s = byId(q[2]); return `<li style="--c:${s.c}">
      <button class="q" data-q="${esc(q[3] || q[1])}" data-s="${s.id}"><span class="t">“${esc(q[1])}”</span>
      ${q[3] ? `<span class="ko" lang="ko">${esc(q[3])}</span>` : ''}
      <span class="m"><i>${esc(s.name)}</i><span>${esc(T.copyHint)}</span></span></button></li>`; }).join('');
  };
  $('#cats').addEventListener('click', e => { const b = e.target.closest('.cat'); if (!b) return; cat = CATS[+b.dataset.i]; renderCats(); });
  renderCats();

  $('#qs').addEventListener('click', async e => {
    const b = e.target.closest('.q'); if (!b) return;
    const s = byId(b.dataset.s);
    try { await navigator.clipboard.writeText(b.dataset.q); toast(tpl(T.copied, { name: s.name })); }
    catch { toast(T.copyFail); }
  });

  $('#cmp').innerHTML = SVC.map(s => `<div class="col" style="--c:${s.c}">
    <h3><small>${esc(s.by)}</small>${esc(s.name)}</h3>
    <dl><div><dt>${esc(T.cmpStart)}</dt><dd>${esc(s.start)}</dd></div>
    <div><dt>${esc(T.cmpCall)}</dt><dd>${esc(s.call)}</dd></div>
    <div><dt>${esc(T.cmpGood)}</dt><dd>${esc(s.good)}</dd></div></dl>
    <a class="btn" style="margin-top:16px" href="#${s.id}"><span>${esc(T.cmpBtn)}</span><span class="ar" aria-hidden="true">→</span></a></div>`).join('');

  const synth = window.speechSynthesis;
  if (synth && window.SpeechSynthesisUtterance) {
    const sayBtn = $('#say'); let on = false, last;
    sayBtn.hidden = false;
    const speak = (text, el) => {
      try {
        synth.cancel(); last?.classList.remove('speaking');
        const u = new SpeechSynthesisUtterance(text); u.lang = L.speech; u.rate = .92;
        if (el) { el.classList.add('speaking'); last = el; u.onend = () => el.classList.remove('speaking'); }
        synth.speak(u);
      } catch { toast(T.sayFail); }
    };
    sayBtn.addEventListener('click', () => {
      on = !on; sayBtn.setAttribute('aria-pressed', String(on));
      on ? speak(T.sayOn) : (synth.cancel(), last?.classList.remove('speaking'));
    });
    document.addEventListener('click', e => {
      if (!on || e.target.closest('.tools')) return;
      const el = e.target.closest('h1,h2,h3,p,li,summary,.choice,.btn,dd');
      if (el) speak(el.innerText.replace(/[→“”]/g, ' '), el);
    });
  }
};

const setFs = v => {
  document.documentElement.dataset.fs = v;
  document.querySelectorAll('.fs').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.fs === v)));
  store.set('easy-ai-fs', v);
};
document.querySelectorAll('.fs').forEach(b => b.addEventListener('click', () => setFs(b.dataset.fs)));
setFs(['1', '2', '3'].includes(store.get('easy-ai-fs')) ? store.get('easy-ai-fs') : '1');

// 고른 언어 파일을 불러온 뒤 화면을 그림. 실패하면 한국어로 되돌아감.
const load = (code, onFail) => {
  window.I18N = null;
  const s = document.createElement('script');
  s.src = `i18n/${code}.js?v=${VER}`;
  s.onload = () => (window.I18N ? start(code, window.I18N) : onFail?.());
  s.onerror = () => onFail?.();
  document.body.appendChild(s);
};
const LANG = pickLang();
load(LANG, LANG === 'ko' ? () => toast('Failed to load text. 새로고침해 주세요.') : () => load('ko'));
}

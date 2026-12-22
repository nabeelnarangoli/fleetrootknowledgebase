/* =====================================================================
   Fleetroot Knowledge Base — customer app (/help)
   Sign up → confirm email → sign in → browse and watch guides.
   ===================================================================== */
(function () {
  const app = document.getElementById('app');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const md = window.FRmd;
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} },
  };
  const LOGO = '<img class="logo-img on-light" src="/img/fleetroot-logo.png" alt="Fleetroot"><img class="logo-img on-dark" src="/img/fleetroot-logo-light.png" alt="Fleetroot">';
  const I = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    fold: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16M15 10l-2 2 2 2"/></svg>',
    unfold: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16M13 10l2 2-2 2"/></svg>',
    chev: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  };
  // simple line icons for each product box
  const PICON = {
    fleet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    lastmile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/></svg>',
    addons: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4h4v3a2 2 0 1 0 0 0h3v4a2 2 0 1 1 0 4v3h-4a2 2 0 1 0-2 0H4v-4a2 2 0 1 0 0-4V7h4"/><path d="M10 4a2 2 0 1 1 4 0"/></svg>',
    school: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 10h16M8 20v-3M16 20v-3"/><circle cx="8" cy="13.5" r=".6"/><circle cx="16" cy="13.5" r=".6"/></svg>',
    orders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/></svg>',
  };
  const API = {
    token: () => store.get('fr-kb-token'),
    async call(path, { method = 'GET', body } = {}) {
      const h = { 'content-type': 'application/json' }; const t = API.token(); if (t) h.authorization = 'Bearer ' + t;
      let r; try { r = await fetch('/api' + path, { method, headers: h, body: body ? JSON.stringify(body) : undefined }); } catch (e) { throw new Error('Can\'t reach the server. Check your internet connection.'); }
      let d = {}; try { d = await r.json(); } catch (e) {}
      if (r.status === 401 && t && !['/login', '/me'].includes(path)) { expired(); }
      if (!r.ok) { const er = new Error(d.error || 'Something went wrong. Please try again.'); er.data = d; er.status = r.status; throw er; }
      return d;
    },
  };
  // the session ended elsewhere (for example the admin signed this account out)
  let expiring = false;
  function expired() { if (expiring) return; expiring = true; setTimeout(() => { expiring = false; store.set('fr-kb-token', null); ME = null; window.FRBot && window.FRBot.unmount(); authView('signin', '<p class="banner">Your session has ended. Please sign in again.</p>'); }, 0); }
  function toast(msg, bad) { const t = document.createElement('div'); t.className = 'toast' + (bad ? ' bad' : ''); t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 3200); }

  let ME = null, VIEWED = {}, VOTES = {}, CONFIG = { allowSignup: true, modules: { fleet: true } }, MODULE = 'fleet', player = null;
  const AR = () => store.get('fr-kb-ar') === '1'; // Arabic lines are off until the user switches them on
  document.body.classList.toggle('noar', !AR());
  const topicsOf = (m) => KB.topics.filter((t) => t.module === m);
  // Some products have sections (Last Mile Delivery: On-demand / Scheduled). A guide's section is t.sub, else the first one.
  const subsOf = (m) => (KB.subs && KB.subs[m]) || null;
  const subOfTopic = (t) => { const ss = subsOf(t.module); return ss ? (t.sub || ss[0].id) : null; };
  const SUB = {};
  const curSub = (m) => { const ss = subsOf(m); if (!ss) return null; if (!SUB[m]) SUB[m] = store.get('fr-kb-sub-' + m) || ss[0].id; return ss.some((x) => x.id === SUB[m]) ? SUB[m] : ss[0].id; };
  const setSub = (m, id) => { SUB[m] = id; store.set('fr-kb-sub-' + m, id); };
  const topicsIn = (m) => { const sb = curSub(m); return sb ? topicsOf(m).filter((t) => subOfTopic(t) === sb) : topicsOf(m); };
  const subTabs = (m, cls) => { const ss = subsOf(m); if (!ss) return ''; const sb = curSub(m);
    return `<div class="subtabs ${cls || ''}" role="tablist" aria-label="${esc(KB.modules.find((x) => x.id === m).name.en)} sections">${ss.map((x) => `<a role="tab" aria-selected="${x.id === sb}" class="${x.id === sb ? 'on' : ''}" href="#p/${m}/${x.id}"><b>${esc(x.en)}</b><span class="ar">${esc(x.ar)}</span></a>`).join('')}</div>`; };
  const L = (o) => o.en;

  /* ---------------- auth screens ---------------- */
  function authShell(inner) {
    app.innerHTML = `<main class="auth wrap"><div class="authcard"><a href="/" aria-label="Fleetroot home">${LOGO}</a>${inner}</div></main>`;
  }
  const pwField = (id, label, ar, auto) => `<div class="field"><label for="${id}">${label}<span class="ar">${ar}</span></label><div class="pwwrap"><input id="${id}" type="password" autocomplete="${auto}" required minlength="8"><button type="button" class="pwshow" data-for="${id}">Show</button></div></div>`;
  function wirePw() { $$('.pwshow').forEach((b) => (b.onclick = () => { const i = $('#' + b.dataset.for); const on = i.type === 'password'; i.type = on ? 'text' : 'password'; b.textContent = on ? 'Hide' : 'Show'; })); }

  function authView(mode = 'signin', banner = '', email = '') {
    const signup = mode === 'signup';
    authShell(`<div><h1>${signup ? 'Create your account' : 'Welcome back'}</h1><p class="ar sub">${signup ? 'أنشئ حسابك' : 'مرحبًا بعودتك'}</p></div>
      ${banner}
      <div class="tabs" role="tablist"><button type="button" class="${signup ? '' : 'on'}" data-m="signin">Sign in</button><button type="button" class="${signup ? 'on' : ''}" data-m="signup">Create account</button></div>
      ${signup && !CONFIG.allowSignup ? '<p class="banner warn">Sign-up is closed at the moment. Contact Fleetroot support at <b>support@fleetroot.com</b> for access.</p>' : `
      <form class="authform" novalidate>
        ${signup ? `<div class="field"><label for="f-name">Full name<span class="ar">الاسم الكامل</span></label><input id="f-name" autocomplete="name" required maxlength="60"></div>
        <div class="row2"><div class="field"><label for="f-company">Company<span class="ar">الشركة</span></label><input id="f-company" autocomplete="organization" maxlength="80"></div>
        <div class="field"><label for="f-phone">Mobile<span class="ar">الجوال</span></label><input id="f-phone" type="tel" autocomplete="tel" maxlength="24" placeholder="+971 …"></div></div>` : ''}
        <div class="field"><label for="f-email">${signup ? 'Company email ID' : 'Email'}<span class="ar">${signup ? 'البريد الإلكتروني للشركة' : 'البريد الإلكتروني'}</span></label><input id="f-email" type="email" autocomplete="${signup ? 'work email' : 'email'}" required maxlength="100" value="${esc(email)}" placeholder="${signup ? 'name@yourcompany.com' : ''}"></div>
        ${pwField('f-pw', 'Password', 'كلمة المرور', signup ? 'new-password' : 'current-password')}
        ${signup ? '<p class="hint muted" style="font-size:13px;margin-top:-6px">At least 8 characters. We\'ll email you a link to confirm your address.</p>' : ''}
        <p class="formerr" role="alert"></p>
        <button class="btn" type="submit">${signup ? 'Create account' : 'Sign in'}</button>
      </form>`}
      <div class="authfoot">${signup ? '<span>Already have an account? <button type="button" class="linkbtn" data-m="signin">Sign in</button></span>' : '<button type="button" class="linkbtn" id="forgot">Forgot your password?</button><a href="/">Back to home</a>'}</div>`);
    $$('[data-m]').forEach((b) => (b.onclick = () => authView(b.dataset.m, '', $('#f-email')?.value || email)));
    const fg = $('#forgot'); if (fg) fg.onclick = () => forgotView($('#f-email')?.value || '');
    wirePw();
    const form = $('.authform'); if (!form) return;
    (signup ? $('#f-name') : (email ? $('#f-pw') : $('#f-email'))).focus();
    form.onsubmit = async (e) => {
      e.preventDefault(); const b = $('button[type=submit]', form); const err = $('.formerr'); err.textContent = ''; $$('.field.err').forEach((f) => f.classList.remove('err'));
      const em = $('#f-email').value.trim(), pw = $('#f-pw').value;
      b.disabled = true;
      try {
        if (signup) {
          const d = await API.call('/signup', { method: 'POST', body: { name: $('#f-name').value, company: $('#f-company').value, phone: $('#f-phone').value, email: em, password: pw } });
          checkEmailView(d.email, d.note);
        } else {
          const d = await API.call('/login', { method: 'POST', body: { email: em, password: pw } });
          store.set('fr-kb-token', d.token); ME = d.user; start();
        }
      } catch (x) {
        err.textContent = x.message; b.disabled = false;
        if (x.data?.field) $('#f-' + ({ password: 'pw' }[x.data.field] || x.data.field))?.closest('.field')?.classList.add('err');
        if (x.data?.unverified) err.innerHTML = esc(x.message) + ' <button type="button" class="linkbtn" id="rs">Send it again</button>', $('#rs').onclick = () => resend(em);
      }
    };
  }
  async function resend(email) {
    try { await API.call('/resend', { method: 'POST', body: { email } }); toast('Confirmation email sent again'); } catch (x) { toast(x.message, true); }
  }
  function checkEmailView(email, note) {
    authShell(`<span class="mailicon">${I.mail}</span><div><h1>Check your email</h1><p class="ar sub">تحقق من بريدك الإلكتروني</p></div>
      <p>We sent a confirmation link to <b>${esc(email)}</b>. Open it to switch on your account, then sign in.</p>
      <p class="ar" style="color:var(--muted);text-align:right">أرسلنا رابط تأكيد إلى بريدك. افتحه لتفعيل حسابك ثم سجّل الدخول.</p>
      ${note ? `<p class="banner warn">${esc(note)}</p>` : ''}
      <p class="muted" style="font-size:14px">Can't find it? Look in your spam or junk folder. The link works for 48 hours.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="btn ghost" id="again">Send the email again</button><button type="button" class="btn" id="tosignin">Go to sign in</button></div>`);
    $('#again').onclick = () => resend(email);
    $('#tosignin').onclick = () => authView('signin', '', email);
  }
  function forgotView(email = '') {
    authShell(`<div><h1>Reset your password</h1><p class="ar sub">إعادة تعيين كلمة المرور</p></div>
      <p class="muted">Enter your email and we'll send you a link to choose a new password.</p>
      <form class="authform"><div class="field"><label for="f-email">Email<span class="ar">البريد الإلكتروني</span></label><input id="f-email" type="email" required value="${esc(email)}"></div>
      <p class="formerr" role="alert"></p><button class="btn" type="submit">Send reset link</button></form>
      <div class="authfoot"><button type="button" class="linkbtn" id="back">Back to sign in</button></div>`);
    $('#back').onclick = () => authView('signin', '', $('#f-email').value);
    $('#f-email').focus();
    $('.authform').onsubmit = async (e) => {
      e.preventDefault(); const em = $('#f-email').value.trim();
      try { await API.call('/forgot', { method: 'POST', body: { email: em } }); authView('signin', `<p class="banner ok">If an account exists for <b>${esc(em)}</b>, a reset link is on its way. It works for 2 hours.</p>`, em); }
      catch (x) { $('.formerr').textContent = x.message; }
    };
  }
  function resetView(token) {
    authShell(`<div><h1>Choose a new password</h1><p class="ar sub">اختر كلمة مرور جديدة</p></div>
      <form class="authform">${pwField('f-pw', 'New password', 'كلمة المرور الجديدة', 'new-password')}${pwField('f-pw2', 'Type it again', 'أعد كتابتها', 'new-password')}
      <p class="formerr" role="alert"></p><button class="btn" type="submit">Save password</button></form>`);
    wirePw(); $('#f-pw').focus();
    $('.authform').onsubmit = async (e) => {
      e.preventDefault(); const p1 = $('#f-pw').value, p2 = $('#f-pw2').value;
      if (p1 !== p2) { $('.formerr').textContent = 'The two passwords are different. Type them again.'; return; }
      try { const d = await API.call('/reset', { method: 'POST', body: { token, password: p1 } }); history.replaceState(null, '', '/help'); authView('signin', '<p class="banner ok">Password saved. Sign in with your new password.</p>', d.email); }
      catch (x) { $('.formerr').textContent = x.message; }
    };
  }

  /* ---------------- signed-in app ---------------- */
  async function start() {
    try { const d = await API.call('/me'); ME = d.user; VIEWED = d.viewed || {}; VOTES = d.votes || {}; }
    catch (x) { store.set('fr-kb-token', null); return authView('signin', x.status === 401 ? '' : `<p class="banner bad">${esc(x.message)}</p>`); }
    if (!CONFIG.modules[MODULE]) MODULE = Object.keys(CONFIG.modules).find((k) => CONFIG.modules[k]) || 'fleet';
    shell(); route(); heartbeat();
  }
  // tells the admin page who is online; only while the tab is open and visible
  let beat = null;
  function heartbeat() {
    clearInterval(beat);
    beat = setInterval(() => { if (ME && document.visibilityState === 'visible') API.call('/ping', { method: 'POST' }).catch(() => {}); }, 60_000);
  }
  function shell() {
    const initials = (ME.name || '?').split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
    app.innerHTML = `<header class="bar"><div class="in">
        <button type="button" class="icobtn navbtn" id="navbtn" aria-label="Show guides">${I.menu}</button>
        <a href="#" aria-label="All products">${LOGO}</a><span class="kb-tag">Knowledge Base</span>
        <div class="search" role="search">${I.search}<input id="q" type="search" placeholder="Search guides, e.g. fuel, report, driver" autocomplete="off" aria-label="Search guides"><div class="results" hidden></div></div>
        <div class="right">
          <label class="toggle" title="Show or hide the Arabic text"><input type="checkbox" id="artog" ${AR() ? 'checked' : ''}><span class="lbl">العربية</span></label>
          <div class="menuwrap"><button type="button" class="avatar" id="me" aria-label="Your account">${esc(initials)}</button>
          <div class="menu" hidden><div class="who"><b>${esc(ME.name)}</b><small>${esc(ME.email)}</small></div>
          <button type="button" data-a="profile">Profile and password</button><button type="button" data-a="ai">Claude and ChatGPT</button>${window.FRBot ? '<button type="button" data-a="bot" hidden>ChatBot settings</button>' : ''}<a href="https://track.fleetroot.com/" target="_blank" rel="noopener">Open Fleetroot ↗</a><button type="button" data-a="out">Sign out</button></div></div>
        </div></div></header>
      <div class="shell"><aside class="rail" id="rail"></aside><main class="main" id="main"></main></div>`;
    $('#artog').onchange = (e) => { store.set('fr-kb-ar', e.target.checked ? '1' : '0'); document.body.classList.toggle('noar', !e.target.checked); player && player.refresh(); };
    document.body.classList.toggle('noar', !AR());
    const menu = $('.menu');
    $('#me').onclick = (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; };
    document.addEventListener('click', (e) => { if (!e.target.closest('.menuwrap')) menu.hidden = true; if (!e.target.closest('.search')) $('.results').hidden = true; });
    $$('.menu [data-a]').forEach((b) => (b.onclick = () => { menu.hidden = true; const a = b.dataset.a; a === 'out' ? signOut() : a === 'bot' ? window.FRBot.open('settings') : a === 'ai' ? aiApps() : profile(); }));
    $('#navbtn').onclick = () => $('#rail').classList.toggle('open');
    wireSearch();
    rail();
    window.FRBot && window.FRBot.mount({ api: API, me: ME, toast });
  }
  function rail() {
    const r = $('#rail');
    const groups = Object.keys(KB.groups).filter((g) => topicsIn(MODULE).some((t) => t.group === g));
    const cur = location.hash.slice(1);
    const curMod = KB.modules.find((m) => m.id === MODULE);
    const shut = JSON.parse(store.get('fr-kb-grp') || '{}');
    r.innerHTML = `<div class="railtop"><a class="back" href="#">← All products</a><button type="button" class="railbtn" id="railfold" title="Hide the guide list" aria-label="Hide the guide list">${I.fold}</button></div>
      <button type="button" class="railbtn railopen" id="railopen" title="Show the guide list" aria-label="Show the guide list">${I.unfold}</button>
      <div class="curmod">${esc(curMod.name.en)}<span class="ar ar-line">${esc(curMod.name.ar)}</span></div>${subTabs(MODULE, 'mini')}
      ${groups.map((g) => `<div class="grp ${shut[g] && !topicsIn(MODULE).some((t) => t.group === g && t.id === cur) ? 'shut' : ''}" data-g="${g}"><h4><button type="button" aria-expanded="${!(shut[g] && !topicsIn(MODULE).some((t) => t.group === g && t.id === cur))}">${esc(KB.groups[g].en)}<span class="chev">${I.chev}</span></button></h4>${topicsIn(MODULE).filter((t) => t.group === g).map((t) => `<a href="#${t.id}" class="${t.id === cur ? 'on' : ''}"><span class="tick ${VIEWED[t.id] ? 'done' : ''}"></span><span>${esc(t.t.en)}</span>${t.demo ? '<span class="vid">Watch</span>' : ''}</a>`).join('')}</div>`).join('')}`;
    $$('.grp a', r).forEach((a) => (a.onclick = () => r.classList.remove('open')));
    // a group heading opens or closes that group; remembered per browser
    $$('.grp h4 button', r).forEach((b) => (b.onclick = () => {
      const g = b.closest('.grp'); const now = g.classList.toggle('shut'); b.setAttribute('aria-expanded', String(!now));
      const st = JSON.parse(store.get('fr-kb-grp') || '{}'); if (now) st[g.dataset.g] = 1; else delete st[g.dataset.g]; store.set('fr-kb-grp', JSON.stringify(st));
    }));
    // hide the whole list on wide screens to give the guide more room
    const sh = $('.shell'); const setFold = (on) => { sh.classList.toggle('railfold', on); store.set('fr-kb-rail', on ? null : '0'); };
    sh.classList.toggle('railfold', store.get('fr-kb-rail') !== '0'); // hidden by default; '0' = the person opened it
    $('#railfold').onclick = () => setFold(true); $('#railopen').onclick = () => setFold(false);
  }
  function wireSearch() {
    const q = $('#q'), box = $('.results');
    const hay = (t) => [t.t.en, t.t.ar, t.sum.en, t.sum.ar, t.kw || '', ...(t.menu || []), ...(t.steps || []).flatMap((s) => [s.en, s.ar]), ...(t.faq || []).flatMap((f) => [f.q.en, f.a.en]), ...(t.demo || []).flatMap((d) => [d.en, d.ar])].join(' ').toLowerCase().replace(/\*\*/g, '');
    // Forgiving search: ignores filler words and punctuation, knows common synonyms,
    // ranks guides by how many search words they match (title matches count most).
    const STOP = new Set('a an the to of in on for and or is are do does i my me we our you your it this that can how what when why which with from at by be will want need get please'.split(' '));
    const SYN = { create: ['add', 'new'], make: ['add', 'new'], add: ['new', 'create'], new: ['add'], register: ['add', 'new'],
      delete: ['remove', 'right-click'], remove: ['delete'], edit: ['update', 'change', 'right-click'], change: ['edit', 'update'], update: ['edit', 'change'], modify: ['edit'],
      car: ['vehicle'], truck: ['vehicle'], bus: ['vehicle'], asset: ['vehicle'], vehicle: ['asset'], petrol: ['fuel', 'refuel'], diesel: ['fuel', 'refuel'], fuel: ['refuel'], refuel: ['fuel'],
      location: ['tracking', 'map', 'live'], where: ['live', 'tracking'], track: ['tracking', 'live'], live: ['tracking'], map: ['tracking'], history: ['replay', 'route'], trip: ['route', 'report'], playback: ['replay'],
      login: ['sign'], signin: ['sign'], logout: ['log'], password: ['password', 'profile'], speed: ['over speed', 'alert'], overspeed: ['over speed', 'alert'], notification: ['alert'],
      maintenance: ['service'], repair: ['work order'], insurance: ['renewal'], registration: ['renewal'], expense: ['misc'], parking: ['misc'], salik: ['misc'], toll: ['misc'],
      geofence: ['poi', 'zone', 'fence'], place: ['poi'], team: ['group'], employee: ['driver', 'user'], staff: ['user'], score: ['scorecard'], sms: ['add-on'], email: ['add-on'] };
    const VERB = new Set('add new create make register delete remove edit change update modify set manage view see record open find show use'.split(' '));
    const stem = (w) => w.replace(/(ies)$/, 'y').replace(/(ing|ed|es|s)$/, '') || w;
    const has = (text, a) => /[^\x00-\x7f]/.test(a) ? text.includes(a) : new RegExp('(^|[^a-z0-9])' + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(text);
    const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, ' ').replace(/\s+/g, ' ');
    // shared with the ChatBot's "How do I…?" button
    const find = (raw) => {
      const v = norm(raw).trim();
      if (!v) return [];
      let words = v.split(/\s+/).filter((w) => w && !STOP.has(w));
      if (!words.length) words = v.split(/\s+/).filter(Boolean);
      const scored = KB.topics.filter((t) => CONFIG.modules[t.module]).map((t) => {
        // title and keywords (screen and menu names) count most
        const all = norm(hay(t)), title = norm(t.t.en + ' ' + t.t.ar + ' ' + (t.kw || '') + ' ' + (t.menu || []).join(' '));
        let score = 0, verb = 0, matched = 0, nounMiss = 0;
        for (const w of words) {
          const alts = [w, stem(w), ...(SYN[w] || SYN[stem(w)] || [])].filter((x) => x.length > 1);
          const v = alts.some((a) => has(title, a)) ? 3 : alts.some((a) => has(all, a)) ? 1 : 0;
          if (v) matched++;
          if (VERB.has(w)) verb = Math.max(verb, v * 0.4); else { score += v; if (!v) nounMiss++; }
        }
        // the whole phrase, e.g. "bulk assign" or "audit trail report", as one menu name
        const phrase = words.length > 1 && has(title, words.join(' ')) ? 6 : 0;
        const exact = norm(t.t.en).trim() === v || (t.menu || []).some((m) => { m = norm(m).trim(); return m === v || m === words.join(' '); }) ? 10 : 0;
        const here = t.module === MODULE ? 3 : 0; // inside a product, its own guides come first
        return { t, score: score + verb + (nounMiss ? 0 : 2) + phrase + exact + here, matched, nounMiss };
      }).filter((h) => h.matched);
      // prefer guides that cover every topic word; fall back to partial matches
      const full = scored.filter((h) => !h.nounMiss);
      return (full.length ? full : scored).sort((a, b) => b.score - a.score).slice(0, 8).map((h) => h.t);
    };
    window.FRsearch = find;
    q.oninput = () => {
      if (!norm(q.value).trim()) { box.hidden = true; return; }
      const hits = find(q.value);
      box.innerHTML = hits.length ? hits.map((t) => `<a href="#${t.id}"><b>${esc(t.t.en)}</b><small>${subOfTopic(t) ? esc(subsOf(t.module).find((x) => x.id === subOfTopic(t)).en) + ' · ' : ''}${esc(KB.groups[t.group].en)} · ${esc(t.sum.en)}</small></a>`).join('') : '<p class="muted" style="padding:12px">No guides match. Try another word.</p>';
      box.hidden = false;
      $$('a', box).forEach((a) => (a.onclick = () => { box.hidden = true; q.value = ''; }));
    };
    q.onkeydown = (e) => { if (e.key === 'Enter') { const a = $('a', box); if (a) { location.hash = a.getAttribute('href'); box.hidden = true; q.value = ''; } } if (e.key === 'Escape') box.hidden = true; };
  }
  window.addEventListener('hashchange', () => ME && route());
  function route() {
    player && player.stop(); player = null;
    const id = location.hash.slice(1);
    const t = KB.topics.find((x) => x.id === id && CONFIG.modules[x.module]);
    const pm = id.startsWith('p/') && KB.modules.find((m) => m.id === id.slice(2).split('/')[0]);
    if (t) { MODULE = t.module; if (subOfTopic(t)) setSub(MODULE, subOfTopic(t)); }
    else if (pm) { MODULE = pm.id; const sb = id.split('/')[2]; if (sb && (subsOf(MODULE) || []).some((x) => x.id === sb)) setSub(MODULE, sb); }
    const onProducts = !t && !pm;
    $('.shell').classList.toggle('norail', onProducts);
    $('#navbtn').hidden = onProducts;
    rail();
    if (t) topic(t); else if (pm) (CONFIG.modules[pm.id] ? home() : soon(pm)); else products();
    window.scrollTo(0, 0);
  }
  function products() {
    const first = (ME.name || '').split(/\s+/)[0];
    $('#main').innerHTML = `<div class="page wide">
      <div class="hello"><h1>Hi ${esc(first)}, choose a product</h1><p class="ar h1ar" style="color:var(--muted);font-size:19px;margin-top:8px;text-align:start">اختر منتجًا</p></div>
      <div class="prods">${KB.modules.map((m) => {
        const live = !!CONFIG.modules[m.id], list = topicsOf(m.id), seen = list.filter((t) => VIEWED[t.id]).length;
        return `<a class="prod ${live ? '' : 'off'}" href="#p/${m.id}">
          <span class="pic">${PICON[m.id] || PICON.fleet}</span>
          <span class="chip ${live ? 'ok' : ''}">${live ? `${list.length} guides` : 'Coming soon'}</span>
          <h3>${esc(m.name.en)}</h3><p class="ar ar-line">${esc(m.name.ar)}</p>
          <p class="blurb">${esc(m.blurb.en)}</p>
          ${live ? `<span class="pbar"><i style="width:${list.length ? Math.round((seen / list.length) * 100) : 0}%"></i></span><small>${seen} of ${list.length} opened</small>` : ''}
        </a>`;
      }).join('')}</div>
    </div>`;
  }
  function soon(m) {
    $('#main').innerHTML = `<div class="page">
      <nav class="crumbs"><a href="#">All products</a><span>/</span><span>${esc(m.name.en)}</span></nav>
      <div class="hello"><span class="eyebrow">Coming soon</span><h1>${esc(m.name.en)}</h1><p class="ar h1ar" style="color:var(--muted);font-size:19px;margin-top:8px;text-align:start">${esc(m.name.ar)}</p></div>
      <p class="sum">${esc(m.blurb.en)}</p><p class="ar ar-line" style="color:var(--muted);text-align:start">${esc(m.blurb.ar)}</p>
      <div class="soon">Guides for ${esc(m.name.en)} are being prepared and will appear here soon.<br><span class="ar ar-line">أدلة هذا المنتج قيد الإعداد وستظهر هنا قريبًا.</span></div>
      <p><a class="btn ghost sm" href="#">← All products</a></p>
    </div>`;
  }
  function home() {
    const list = topicsIn(MODULE), seen = list.filter((t) => VIEWED[t.id]).length;
    const mod = KB.modules.find((m) => m.id === MODULE);
    const sub = (subsOf(MODULE) || []).find((x) => x.id === curSub(MODULE));
    const first = (ME.name || '').split(/\s+/)[0];
    $('#main').innerHTML = `<div class="page">
      <nav class="crumbs"><a href="#">All products</a><span>/</span><span>${esc(mod.name.en)}</span></nav>
      <div class="hello"><span class="eyebrow">${esc(mod.name.en)}</span><h1>Hi ${esc(first)}, what would you like to learn?</h1><p class="ar h1ar" style="color:var(--muted);font-size:19px;margin-top:8px;text-align:start">ماذا تريد أن تتعلّم اليوم؟</p></div>
      ${sub ? `${subTabs(MODULE)}<div class="subinfo"><p>${md(sub.desc.en)}</p><p class="ar ar-line">${md(sub.desc.ar)}</p></div>` : ''}
      <div class="progress"><span><b>${seen} of ${list.length}</b> guides opened</span><span class="pbar"><i style="width:${list.length ? Math.round((seen / list.length) * 100) : 0}%"></i></span>${seen < list.length ? `<a class="btn sm" href="#${(list.find((t) => !VIEWED[t.id]) || list[0]).id}">Next guide</a>` : ''}</div>
      <div class="search mobsearch" style="margin:0;max-width:none">${I.search}<input id="q2" type="search" placeholder="Search guides" aria-label="Search guides"></div>
      ${downloads(MODULE)}
      ${Object.keys(KB.groups).filter((g) => list.some((t) => t.group === g)).map((g) => `<section class="sect"><h2>${esc(KB.groups[g].en)} <span class="ar" style="font-size:16px;color:var(--muted);font-weight:400">${esc(KB.groups[g].ar)}</span></h2>
        <div class="cards">${list.filter((t) => t.group === g).map((t) => `<a class="card" href="#${t.id}">${t.demo ? '<span class="vid">Watch how</span>' : ''}<h3>${esc(t.t.en)}</h3><p>${esc(t.sum.en)}</p><p class="ar">${esc(t.t.ar)}</p></a>`).join('')}</div></section>`).join('')}
    </div>`;
    const q2 = $('#q2'); if (q2) q2.oninput = () => { const q = $('#q'); q.value = q2.value; $('.search').style.display = 'block'; q.dispatchEvent(new Event('input')); q.focus(); };
  }
  // PDF documents for a module (user manual, features list), from KB.downloads
  function downloads(m) {
    const list = (KB.downloads || {})[m] || [];
    if (!list.length) return '';
    return `<section class="sect dls"><h2>Downloads <span class="ar" style="font-size:16px;color:var(--muted);font-weight:400">التنزيلات</span></h2>
      <div class="dlgrid">${list.map((x) => `<a class="dlcard" href="${esc(x.href)}" download target="_blank" rel="noopener">
        <span class="dlic ${x.kind === 'list' ? 'alt' : ''}" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>${x.kind === 'list' ? '<path d="M9 13l1.5 1.5L13 12M9 17h6"/>' : '<path d="M9 13h6M9 17h4"/>'}</svg></span>
        <span class="dltx"><b>${esc(x.t.en)}</b><span class="ar ar-line dlar">${esc(x.t.ar)}</span><span class="dld">${esc(x.d.en)}</span><span class="ar ar-line dld">${esc(x.d.ar)}</span><span class="dlmeta">${esc(x.meta)}</span></span>
        <span class="dlbtn">Download<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12M6 11l6 6 6-6M5 20h14"/></svg></span></a>`).join('')}</div></section>`;
  }
  function topic(t) {
    const list = topicsIn(t.module); const k = list.indexOf(t); const prev = list[k - 1], next = list[k + 1];
    const mod = KB.modules.find((m) => m.id === t.module);
    $('#main').innerHTML = `<article class="page">
      <nav class="crumbs"><a href="#">All products</a><span>/</span><a href="#p/${mod.id}">${esc(mod.name.en)}</a><span>/</span>${subOfTopic(t) ? `<a href="#p/${mod.id}/${subOfTopic(t)}">${esc(subsOf(mod.id).find((x) => x.id === subOfTopic(t)).en)}</a><span>/</span>` : ''}<span>${esc(KB.groups[t.group].en)}</span></nav>
      <header><h1>${esc(t.t.en)}</h1><p class="ar h1ar">${esc(t.t.ar)}</p></header>
      <div><p class="sum">${md(t.sum.en)}</p><p class="ar ar-line">${md(t.sum.ar)}</p></div>
      ${t.demo ? '<div id="demo"></div>' : ''}
      ${t.steps ? `<section><h2 style="font-size:20px;margin-bottom:12px">Steps</h2><ol class="steps">${t.steps.map((s) => `<li><div><p class="en">${md(s.en)}</p><p class="ar ar-line">${md(s.ar)}</p></div></li>`).join('')}</ol></section>` : ''}
      ${t.note ? `<div class="note"><p>${md(t.note.en)}</p><p class="ar ar-line">${md(t.note.ar)}</p></div>` : ''}
      ${t.faq ? `<div class="faq">${t.faq.map((f) => `<details><summary>${esc(f.q.en)}<span class="ar ar-line">${esc(f.q.ar)}</span></summary><p>${esc(f.a.en)}</p><p class="ar ar-line">${esc(f.a.ar)}</p></details>`).join('')}</div>` : ''}
      <div class="helpful"><span class="q">Was this guide helpful?<span class="ar ar-line">هل كان هذا الدليل مفيدًا؟</span></span>
        <button type="button" class="btn ghost sm ${VOTES[t.id] === 'yes' ? 'on' : ''}" data-v="yes">Yes</button><button type="button" class="btn ghost sm ${VOTES[t.id] === 'no' ? 'on' : ''}" data-v="no">No</button>
        <span class="muted" id="vthanks" style="font-size:14px">${VOTES[t.id] ? 'Thanks for your feedback.' : ''}</span></div>
      <div class="pn">${prev ? `<a href="#${prev.id}"><small>Previous</small><b>${esc(prev.t.en)}</b></a>` : '<span></span>'}${next ? `<a class="nx" href="#${next.id}"><small>Next</small><b>${esc(next.t.en)}</b></a>` : ''}</div>
    </article>`;
    if (t.demo) player = FRPlayer($('#demo'), t.demo, { arabic: AR });
    $$('[data-v]').forEach((b) => (b.onclick = async () => {
      VOTES[t.id] = b.dataset.v; $$('[data-v]').forEach((x) => x.classList.toggle('on', x === b)); $('#vthanks').textContent = 'Thanks for your feedback.';
      API.call('/track', { method: 'POST', body: { topic: t.id, event: b.dataset.v } }).catch(() => {});
    }));
    if (!VIEWED[t.id]) { VIEWED[t.id] = Date.now(); API.call('/track', { method: 'POST', body: { topic: t.id, event: 'view' } }).then(rail).catch(() => {}); }
  }
  function modal(html, ready) {
    const m = document.createElement('div'); m.className = 'modalbg'; m.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`; document.body.appendChild(m);
    const close = () => m.remove();
    m.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) close(); });
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', k); } });
    ready && ready(m, close);
  }
  // Fleetroot connector for the customer's own Claude or ChatGPT
  function aiApps() {
    modal(`<h2>Use Fleetroot in Claude or ChatGPT</h2><div id="aiw"><p class="muted">Loading…</p></div>`, async (m, close) => {
      const box = $('#aiw', m);
      const draw = async () => {
        let d; try { d = await API.call('/bot/apps'); } catch (x) { box.innerHTML = `<p class="banner bad">${esc(x.message)}</p>`; return; }
        const blocked = !d.enabled ? 'The Claude and ChatGPT connector is switched off at the moment.' : !d.allowed ? 'The connector is switched off for your account. Contact Fleetroot support.' : !d.configured ? 'Your account is not connected to Fleetroot data yet. Contact Fleetroot support (support@fleetroot.com) to set it up.' : '';
        box.innerHTML = `<p class="muted" style="font-size:15px">Ask questions about your fleet in your own Claude or ChatGPT, for example <i>“Which vehicles idled more than 2 hours yesterday?”</i> The connection can only read your data; it can't change anything in Fleetroot.</p>
          ${blocked ? `<p class="banner warn">${esc(blocked)}</p>` : `
          <div class="field"><label for="ai-url">Connector address</label><div style="display:flex;gap:8px"><input id="ai-url" readonly value="${esc(d.url)}" style="flex:1"><button type="button" class="btn ghost sm" id="ai-cp">Copy</button></div></div>
          <details open><summary style="cursor:pointer;font-weight:600">Claude</summary><ol class="aisteps"><li>In Claude, open <b>Customize → Connectors</b> and click <b>Add custom connector</b>.</li><li>Name it <b>Fleetroot</b>, paste the address above and click <b>Add</b>.</li><li>Click <b>Connect</b>, sign in with your Knowledge Base email and password, and click <b>Allow</b>.</li><li>In a chat, make sure Fleetroot is switched on in the tools menu, then ask your question.</li></ol></details>
          <details><summary style="cursor:pointer;font-weight:600">ChatGPT (Business, Enterprise or Edu)</summary><ol class="aisteps"><li>Your ChatGPT workspace admin turns on <b>Developer mode</b> (<b>Settings → Apps → Advanced settings</b>).</li><li>Open <b>Settings → Apps → Create</b>, name it <b>Fleetroot</b>, paste the address and choose <b>OAuth</b>.</li><li>Sign in with your Knowledge Base email and password and click <b>Allow</b>.</li><li>In a chat, pick Fleetroot from the tools and ask your question.</li></ol></details>`}
          <h3 style="font-size:16px;margin-top:6px">Connected apps</h3>
          ${d.apps.length ? d.apps.map((a) => `<div class="appr"><span><b>${esc(a.app)}</b><small>Connected ${new Date(a.connected).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}${a.lastUsed ? ' · last used ' + new Date(a.lastUsed).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : ''}</small></span><button type="button" class="btn ghost sm" data-app="${esc(a.id)}">Disconnect</button></div>`).join('') : '<p class="muted" style="font-size:14px">None yet.</p>'}
          <div class="mrow"><button type="button" class="btn" data-close>Done</button></div>`;
        const cp = $('#ai-cp', box); if (cp) cp.onclick = async () => { try { await navigator.clipboard.writeText($('#ai-url', box).value); toast('Copied'); } catch (x) { $('#ai-url', box).select(); } };
        $$('[data-app]', box).forEach((b) => (b.onclick = async () => { try { await API.call('/bot/apps/' + b.dataset.app, { method: 'DELETE' }); toast('Disconnected'); draw(); } catch (x) { toast(x.message, true); } }));
      };
      draw();
    });
  }
  function profile() {
    modal(`<h2>Profile and password</h2><form class="authform" id="pf">
      <div class="field"><label for="p-name">Full name</label><input id="p-name" value="${esc(ME.name)}" required maxlength="60"></div>
      <div class="field"><label for="p-company">Company</label><input id="p-company" value="${esc(ME.company)}" maxlength="80"></div>
      <div class="field"><label for="p-phone">Mobile</label><input id="p-phone" type="tel" value="${esc(ME.phone)}" maxlength="24"></div>
      <div class="field"><label>Email</label><input value="${esc(ME.email)}" disabled></div>
      <details><summary style="cursor:pointer;font-weight:600">Change password</summary><div class="authform" style="margin-top:12px">${pwField('p-cur', 'Current password', '', 'current-password').replace(' required minlength="8"', '')}${pwField('p-new', 'New password', '', 'new-password').replace(' required', '')}</div></details>
      <p class="formerr" role="alert"></p><div class="mrow"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn" type="submit">Save</button></div></form>`, (m, close) => {
      wirePw();
      $('#pf', m).onsubmit = async (e) => {
        e.preventDefault(); const body = { name: $('#p-name', m).value, company: $('#p-company', m).value, phone: $('#p-phone', m).value };
        if ($('#p-new', m).value) { body.password = $('#p-cur', m).value; body.newPassword = $('#p-new', m).value; }
        try { const d = await API.call('/profile', { method: 'PATCH', body }); ME = d.user; close(); shell(); route(); toast('Saved'); }
        catch (x) { $('.formerr', m).textContent = x.message; }
      };
    });
  }
  function signOut() { window.FRBot && window.FRBot.unmount(); store.set('fr-kb-token', null); ME = null; location.hash = ''; authView('signin', '<p class="banner">You are signed out.</p>'); }

  /* ---------------- boot ---------------- */
  (async function boot() {
    const qs = new URLSearchParams(location.search);
    try { CONFIG = await API.call('/config'); } catch (e) {}
    const clear = () => history.replaceState(null, '', '/help' + location.hash);
    if (qs.get('reset')) return resetView(qs.get('reset'));
    const v = qs.get('verified');
    if (v) {
      clear();
      if (v === '1') return authView('signin', '<p class="banner ok"><b>Email confirmed.</b> Your account is ready. Sign in to start.<br><span class="ar">تم تأكيد بريدك. سجّل الدخول للبدء.</span></p>', qs.get('email') || '');
      return authView('signin', `<p class="banner bad">${v === 'expired' ? 'That confirmation link has expired.' : 'That confirmation link is not valid or was already used.'} Sign in to get a new one, or create your account again.</p>`);
    }
    if (qs.get('signup')) { clear(); if (!API.token()) return authView('signup'); }
    if (API.token()) return start();
    authView('signin');
  })();
})();

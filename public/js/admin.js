/* =====================================================================
   Fleetroot Knowledge Base — admin panel (/admin)
   Customers, guide insights and settings.
   ===================================================================== */
(function () {
  const root = document.getElementById('admin');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LOGO = '<img class="logo-img on-light" src="/img/fleetroot-logo.png" alt="Fleetroot"><img class="logo-img on-dark" src="/img/fleetroot-logo-light.png" alt="Fleetroot">';
  const st = { get: (k) => { try { return sessionStorage.getItem(k) || localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v, keep) => { try { sessionStorage.removeItem(k); localStorage.removeItem(k); if (v) (keep ? localStorage : sessionStorage).setItem(k, v); } catch (e) {} } };
  const API = {
    async call(path, { method = 'GET', body } = {}) {
      const h = { 'content-type': 'application/json' }; const t = st.get('fr-kb-admin'); if (t) h.authorization = 'Bearer ' + t;
      let r; try { r = await fetch('/api' + path, { method, headers: h, body: body ? JSON.stringify(body) : undefined }); } catch (e) { throw new Error('Can\'t reach the server.'); }
      let d = {}; try { d = await r.json(); } catch (e) {}
      if (r.status === 401 && path !== '/admin/login') { st.set('fr-kb-admin', null); login('Please log in again.'); throw new Error('Admin login needed.'); }
      if (!r.ok) throw new Error(d.error || 'Something went wrong.');
      return d;
    },
  };
  function toast(msg, bad) { const t = document.createElement('div'); t.className = 'toast' + (bad ? ' bad' : ''); t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 3200); }
  const fmt = (s) => (s ? new Date(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '–');
  const ago = (s) => { if (!s) return 'Never'; const d = (Date.now() - new Date(s)) / 864e5; return d < 1 ? 'Today' : d < 2 ? 'Yesterday' : d < 7 ? Math.floor(d) + ' days ago' : fmt(s); };
  function modal(html, ready) {
    const m = document.createElement('div'); m.className = 'modalbg'; m.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`; document.body.appendChild(m);
    const close = () => m.remove(); m.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) close(); });
    ready && ready(m, close); return close;
  }
  const confirmBox = (title, text, ok, danger) => new Promise((res) => modal(`<h2>${title}</h2><p>${text}</p><div class="mrow"><button type="button" class="btn ghost" data-close>Cancel</button><button type="button" class="btn ${danger ? 'danger' : ''}" id="okb">${ok}</button></div>`,
    (m, close) => { $('#okb', m).onclick = () => { close(); res(true); }; $('[data-close]', m).addEventListener('click', () => res(false)); }));

  let USERS = [], SETTINGS = null, STATS = {}, TAB = 'customers', FILTER = '', SHOW = 'all', ME = null, TEAM = [];
  const can = (p) => !!ME?.perms?.[p];

  let STAFF_MODE = (() => { try { return localStorage.getItem('fr-kb-admin-mode') === 'team'; } catch (e) { return false; } })();
  function login(msg = '') {
    root.innerHTML = `<main class="auth wrap"><div class="authcard">${LOGO}<div><h1 style="font-size:26px">Admin panel</h1><p class="muted">Fleetroot Knowledge Base</p></div>
      <form id="lf" style="display:grid;gap:14px">
      ${STAFF_MODE ? '<div class="field"><label for="ae">Your email</label><input id="ae" type="email" autocomplete="username" required></div>' : ''}
      <div class="field"><label for="ap">${STAFF_MODE ? 'Your password' : 'Main admin password'}</label><input id="ap" type="password" autocomplete="current-password" required></div>
      <label class="ck"><input type="checkbox" id="keep" checked><span>Keep me signed in on this device for 2 weeks</span></label>
      <p class="formerr" role="alert">${esc(msg)}</p><button class="btn" type="submit">Log in</button></form>
      <p style="font-size:14px"><button type="button" class="linkbtn" id="mode">${STAFF_MODE ? 'Log in with the main admin password' : 'Team member? Log in with your email'}</button></p>
      <p style="font-size:14px"><a href="/">Go to the website</a></p></div></main>`;
    ($('#ae') || $('#ap')).focus();
    $('#mode').onclick = () => { STAFF_MODE = !STAFF_MODE; try { localStorage.setItem('fr-kb-admin-mode', STAFF_MODE ? 'team' : 'owner'); } catch (e) {} login(); };
    $('#lf').onsubmit = async (e) => {
      e.preventDefault(); const b = $('button[type=submit]', e.target); b.disabled = true;
      try { const keep = $('#keep').checked; const d = await API.call('/admin/login', { method: 'POST', body: { email: $('#ae')?.value || '', password: $('#ap').value, remember: keep } }); st.set('fr-kb-admin', d.token, keep); dash(); }
      catch (x) { $('.formerr').textContent = x.message; b.disabled = false; }
    };
  }
  const TABS = [['customers', 'Customers', () => can('cv')], ['chatbot', 'ChatBot', () => can('bv')], ['guides', 'Guides', () => can('gv')], ['settings', 'Settings', () => can('st')], ['team', 'Team', () => ME?.owner]];
  async function dash() {
    root.innerHTML = `<header class="bar"><div class="wrap">${LOGO}<span class="tag">Admin</span><nav class="tabsnav"></nav>
      <div class="right"><a class="mini" href="/help" target="_blank" rel="noopener">Customer site ↗</a><span id="mebtn"></span><button type="button" class="mini" id="lo">Log out</button></div></div></header>
      <main class="wrap adm"><p class="muted">Loading…</p></main>`;
    $('#lo').onclick = () => { st.set('fr-kb-admin', null); ME = null; login(); };
    try {
      ME = await API.call('/admin/me');
      const tabs = TABS.filter(([, , ok]) => ok());
      $('.tabsnav').innerHTML = tabs.map(([k, n]) => `<button type="button" data-t="${k}">${n}</button>`).join('');
      if (!tabs.some(([k]) => k === TAB)) TAB = tabs[0]?.[0] || '';
      if (!ME.owner) { $('#mebtn').innerHTML = `<button type="button" class="mini" id="me" title="${esc(ME.email)}">${esc(ME.name)} · My account</button>`; $('#me').onclick = myAccount; }
      $$('[data-t]').forEach((b) => (b.onclick = () => { TAB = b.dataset.t; render(); }));
      await load(); render();
    } catch (x) { $('.adm').innerHTML = `<p class="banner bad">${esc(x.message)}</p>`; }
  }
  async function load() {
    const [u, s, k, tm] = await Promise.all([can('cv') || can('bv') ? API.call('/admin/users') : { users: [] }, API.call('/admin/settings'), can('gv') ? API.call('/admin/stats') : { stats: {} }, ME?.owner ? API.call('/admin/team') : { team: [] }]);
    USERS = u.users; SETTINGS = s; STATS = k.stats || {}; TEAM = tm.team || [];
  }
  function render() {
    if (!SETTINGS) { $$('[data-t]').forEach((b) => b.classList.toggle('on', b.dataset.t === TAB)); return; } // still loading; the tab opens once data arrives
    $$('[data-t]').forEach((b) => b.classList.toggle('on', b.dataset.t === TAB));
    if (!TAB) { $('.adm').innerHTML = '<div class="panel empty"><h2>No access yet</h2><p>The main admin hasn\'t given you access to any part of the admin panel. Ask them to add it.</p></div>'; return; }
    ({ customers, chatbot, guides, settings, team })[TAB]();
  }

  /* ---------- customers ---------- */
  function customers() {
    const now = Date.now();
    const confirmed = USERS.filter((u) => u.verified).length, waiting = USERS.filter((u) => !u.verified).length;
    const active = USERS.filter((u) => u.lastSeen && now - new Date(u.lastSeen) < 7 * 864e5).length;
    const online = USERS.filter((u) => u.online).length;
    const list = USERS.filter((u) => (SHOW === 'all' || (SHOW === 'online' && u.online) || (SHOW === 'confirmed' && u.verified && u.active) || (SHOW === 'waiting' && !u.verified) || (SHOW === 'off' && !u.active))
      && (!FILTER || `${u.name} ${u.email} ${u.company} ${u.phone}`.toLowerCase().includes(FILTER)));
    $('.adm').innerHTML = `<div class="head"><div><h1>Customers</h1><p class="muted">People who signed up to the knowledge base.</p></div>${can('ce') ? '<button type="button" class="btn" id="add">＋ Add a customer</button>' : ''}</div>
      ${!SETTINGS.mail.connected ? `<p class="banner warn"><b>Email sending is not connected.</b> New customers can't receive their confirmation link yet. Confirm them by hand below${can('st') ? ', or connect email in <button type="button" class="linkbtn" id="gos">Settings</button>' : ''}.</p>` : ''}
      <div class="statgrid"><div><b>${online}</b><span><i class="dot on"></i>signed in now</span></div><div><b>${USERS.length}</b><span>customers</span></div><div><b>${confirmed}</b><span>email confirmed</span></div><div><b>${waiting}</b><span>waiting for confirmation</span></div><div><b>${active}</b><span>active in the last 7 days</span></div></div>
      <div class="filters"><div class="field"><label for="flt">Search</label><input id="flt" placeholder="Name, email, company or phone" value="${esc(FILTER)}"></div>
        <div class="chips">${[['all', 'All'], ['online', 'Online now'], ['confirmed', 'Confirmed'], ['waiting', 'Waiting'], ['off', 'Switched off']].map(([k, t]) => `<button type="button" data-s="${k}" class="${SHOW === k ? 'on' : ''}">${t}</button>`).join('')}</div></div>
      ${USERS.length ? `<div class="tblwrap"><table><thead><tr><th>Customer</th><th>Company · mobile</th><th>Status</th> <th>Signed up</th><th>Last active</th><th class="num">Sign-ins</th><th class="num">Guides opened</th><th></th></tr></thead><tbody>
        ${list.map(row).join('') || '<tr><td colspan="8" class="empty">No customers match.</td></tr>'}</tbody></table></div>` : '<div class="panel empty"><h2>No customers yet</h2><p>Share the website link. People who sign up and confirm their email appear here.</p></div>'}`;
    const ad = $('#add'); if (ad) ad.onclick = addCustomer;
    const g = $('#gos'); if (g) g.onclick = () => { TAB = 'settings'; render(); };
    const f = $('#flt'); f.oninput = () => { FILTER = f.value.toLowerCase().trim(); const p = f.selectionStart; customers(); const n = $('#flt'); n.focus(); n.setSelectionRange(p, p); };
    $$('[data-s]').forEach((b) => (b.onclick = () => { SHOW = b.dataset.s; customers(); }));
    $$('[data-a]').forEach((b) => (b.onclick = () => act(b.dataset.a, b.dataset.id)));
  }
  function row(u) {
    const status = !u.active ? '<span class="pill off">Switched off</span>' : u.verified ? '<span class="pill ok">Confirmed</span>' : '<span class="pill warn">Waiting for email</span>';
    return `<tr><td><b>${esc(u.name)}</b><small>${esc(u.email)}</small></td><td>${esc(u.company || '–')}<small>${esc(u.phone || '')}</small></td><td>${status}</td>
      <td>${fmt(u.createdAt)}</td><td>${u.online ? '<span class="live"><i class="dot on"></i>Online now</span>' : ago(u.lastSeen)}</td>
      <td class="num">${u.signins ? `<button type="button" class="linkbtn" data-a="logins" data-id="${u.id}" title="Sign-in history">${u.signins}</button>` : '0'}</td><td class="num">${u.viewed}</td>
      <td><div class="acts">${!can('ce') ? '' : !u.verified ? `<button type="button" class="mini" data-a="verify" data-id="${u.id}">Confirm</button><button type="button" class="mini" data-a="resend" data-id="${u.id}">Resend email</button>` : `<button type="button" class="mini" data-a="reset" data-id="${u.id}">Send password link</button>`}
      ${can('ce') && u.verified && u.signins ? `<button type="button" class="mini" data-a="signout" data-id="${u.id}">Sign out</button>` : ''}${can('ce') ? `<button type="button" class="mini" data-a="toggle" data-id="${u.id}">${u.active ? 'Switch off' : 'Switch on'}</button>` : ''}${can('cd') ? `<button type="button" class="mini danger" data-a="del" data-id="${u.id}">Delete</button>` : ''}</div></td></tr>`;
  }
  async function act(a, id) {
    const u = USERS.find((x) => x.id === id); if (!u) return;
    try {
      if (a === 'logins') return logins(u);
      if (a === 'signout') { if (!(await confirmBox('Sign this customer out?', `<b>${esc(u.name)}</b> is signed out on every device straight away. They can sign in again with their password.`, 'Sign out'))) return; await API.call('/admin/users/' + id, { method: 'PATCH', body: { signOut: true } }); toast('Customer signed out'); }
      if (a === 'verify') { if (!(await confirmBox('Confirm this customer?', `Mark <b>${esc(u.email)}</b> as confirmed so they can sign in without clicking the email link.`, 'Confirm'))) return; await API.call('/admin/users/' + id, { method: 'PATCH', body: { verified: true } }); toast('Customer confirmed'); }
      if (a === 'resend') { await API.call(`/admin/users/${id}/resend-verify`, { method: 'POST' }); toast('Confirmation email sent'); }
      if (a === 'reset') { await API.call(`/admin/users/${id}/send-reset`, { method: 'POST' }); toast('Password link sent to ' + u.email); }
      if (a === 'toggle') { await API.call('/admin/users/' + id, { method: 'PATCH', body: { active: !u.active } }); toast(u.active ? 'Account switched off' : 'Account switched on'); }
      if (a === 'del') { if (!(await confirmBox('Delete this customer?', `<b>${esc(u.name)}</b> (${esc(u.email)}) will lose access and their history is removed. They can sign up again later.`, 'Delete', true))) return; await API.call('/admin/users/' + id, { method: 'DELETE' }); toast('Customer deleted'); }
      if (a !== 'logins') { await load(); customers(); }
    } catch (x) { toast(x.message, true); }
  }
  function addCustomer() {
    modal(`<h2>Add a customer</h2><p class="muted" style="font-size:14px">Their account is confirmed straight away, and they get an email to set their own password.</p>
      <form id="af" style="display:grid;gap:12px"><div class="field"><label for="a-name">Full name</label><input id="a-name" required maxlength="60"></div>
      <div class="field"><label for="a-email">Company email ID</label><input id="a-email" type="email" required maxlength="100" placeholder="name@company.com"></div>
      <div class="field"><label for="a-company">Company</label><input id="a-company" maxlength="80"></div>
      <div class="field"><label for="a-phone">Mobile</label><input id="a-phone" type="tel" maxlength="24"></div>
      <p class="formerr" role="alert"></p><div class="mrow"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn" type="submit">Add customer</button></div></form>`, (m, close) => {
      $('#a-name', m).focus();
      $('#af', m).onsubmit = async (e) => {
        e.preventDefault();
        try { const d = await API.call('/admin/users', { method: 'POST', body: { name: $('#a-name', m).value, email: $('#a-email', m).value, company: $('#a-company', m).value, phone: $('#a-phone', m).value } });
          close(); toast(d.mailed ? 'Customer added and emailed' : 'Customer added. Email is not connected, so send them a password link later.', !d.mailed); await load(); customers(); }
        catch (x) { $('.formerr', m).textContent = x.message; }
      };
    });
  }

  const when = (s) => (s ? new Date(s).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '–');
  function logins(u) {
    modal(`<h2>Sign-in history</h2><p class="muted" style="font-size:14px">${esc(u.name)} · ${esc(u.email)}. The last 20 sign-ins.</p><div id="lg"><p class="muted">Loading…</p></div>
      <div class="mrow"><button type="button" class="btn ghost" data-close>Close</button></div>`, async (m) => {
      try { const d = await API.call(`/admin/users/${u.id}/logins`);
        $('#lg', m).innerHTML = d.logins.length ? `<div class="tblwrap"><table style="min-width:0"><thead><tr><th>When</th><th>Device</th><th>Network</th></tr></thead><tbody>${d.logins.map((l) => `<tr><td>${when(l.at)}</td><td>${esc(l.device || '–')}</td><td>${esc(l.ip || '–')}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">No sign-ins recorded yet.</p>'; }
      catch (x) { $('#lg', m).innerHTML = `<p class="banner bad">${esc(x.message)}</p>`; }
    });
  }

  /* ---------- ChatBot ---------- */
  let USAGE = null, BOTF = '';
  async function chatbot() {
    const bs = SETTINGS.bot || {}, ai = SETTINGS.ai || {};
    const people = USERS.filter((u) => u.verified);
    const set = people.filter((u) => u.bot?.configured);
    const today = USERS.reduce((a, u) => a + (u.bot?.usedToday || 0) + (u.bot?.ownUsedToday || 0), 0);
    const menu = USERS.reduce((a, u) => a + (u.bot?.menuToday || 0), 0);
    const list = people.filter((u) => !BOTF || `${u.name} ${u.email} ${u.company}`.toLowerCase().includes(BOTF));
    $('.adm').innerHTML = `<div class="head"><div><h1>ChatBot</h1><p class="muted">You set up each customer's ChatBot here with their Fleetroot API key. In <b>Edit setup</b> you can also let a customer add or change their own key. Menu buttons are free; typed questions use AI.</p></div></div>
      ${!bs.enabled ? `<p class="banner warn"><b>The ChatBot is switched off for everyone.</b> ${can('st') ? 'Switch it on in <button type="button" class="linkbtn" data-go="settings">Settings</button>.' : 'The main admin can switch it on in Settings.'}</p>` : ''}
      ${!ai.sharedKey ? `<p class="banner warn"><b>No shared AI key yet.</b> Customers can use the menu buttons, and typed questions work only for customers who add their own Claude key.${can('st') ? ' See <button type="button" class="linkbtn" data-go="settings">Settings</button>.' : ''}</p>` : ''}
      <div class="statgrid"><div><b>${set.length}</b><span>set up of ${people.length} customers</span></div><div><b>${today}</b><span>AI questions today</span></div><div><b>${menu}</b><span>menu reports today</span></div><div><b>${bs.dailyLimit ?? 20}</b><span>default AI questions a day</span></div></div>
      <div class="filters"><div class="field"><label for="bflt">Search</label><input id="bflt" placeholder="Name, email or company" value="${esc(BOTF)}"></div></div>
      <div class="tblwrap"><table><thead><tr><th>Customer</th><th>Connection</th><th>ChatBot</th><th>AI questions a day</th><th>Used today</th><th>Last used</th><th></th></tr></thead><tbody>
      ${list.map(botRow).join('') || '<tr><td colspan="7" class="empty">No confirmed customers yet.</td></tr>'}</tbody></table></div>
      <section class="panel"><h2>Last 14 days</h2><div id="usage"><p class="muted">Loading…</p></div></section>`;
    $$('[data-go]').forEach((b) => (b.onclick = () => { TAB = b.dataset.go; render(); }));
    const f = $('#bflt'); f.oninput = () => { BOTF = f.value.toLowerCase().trim(); const p = f.selectionStart; chatbot(); const n = $('#bflt'); n.focus(); n.setSelectionRange(p, p); };
    $$('[data-bon]').forEach((i) => (i.onchange = () => botPatch(i.dataset.bon, { botOff: !i.checked }, i.checked ? 'ChatBot switched on' : 'ChatBot switched off', i)));
    $$('[data-lim]').forEach((i) => (i.onchange = () => { const v = i.value.trim(); botPatch(i.dataset.lim, { botLimit: v === '' ? null : v }, v === '' ? 'Back to the default limit' : 'Limit saved'); }));
    $$('[data-b]').forEach((b) => (b.onclick = () => botAct(b.dataset.b, b.dataset.id)));
    try { USAGE = USAGE || (await API.call('/admin/bot/usage')).days; usageTable(); } catch (x) { $('#usage').innerHTML = `<p class="banner bad">${esc(x.message)}</p>`; }
  }
  function botRow(u) {
    const b = u.bot || {};
    const conn = b.configured ? `<span class="pill ok">Connected</span><small>${b.server === 'demo' ? 'Demo server' : 'Live'} · key ${esc(b.fleetrootKey)} · ${esc(b.timezone)}</small>${b.ownAi ? `<small>Own Claude key ${esc(b.aiKey)}</small>` : ''}` : '<span class="pill warn">Not set up</span>';
    const who = `<small>${b.selfSetup ? 'Customer can add their own key' : 'Only admin sets the key'}</small>`;
    const lim = b.ownAi ? '<small>Own key: up to 300</small>' : '';
    return `<tr><td><b>${esc(u.name)}</b><small>${esc(u.email)}</small></td><td>${conn}${who}</td>
      <td><label class="toggle" title="ChatBot on or off for this customer"><input type="checkbox" data-bon="${u.id}" ${b.off ? '' : 'checked'} ${can('be') ? '' : 'disabled'} aria-label="ChatBot for ${esc(u.name)}"></label></td>
      <td><input class="limin" type="number" min="0" max="1000" inputmode="numeric" data-lim="${u.id}" ${can('be') ? '' : 'disabled'} value="${b.limitCustom ? b.limit : ''}" placeholder="${(SETTINGS.bot || {}).dailyLimit ?? 20} (default)" aria-label="Daily AI questions for ${esc(u.name)}">${lim}</td>
      <td class="num">${b.usedToday || 0} AI${b.ownUsedToday ? ` + ${b.ownUsedToday} own` : ''}<small>${b.menuToday || 0} menu</small>${u.mcp?.usedToday ? `<small>${u.mcp.usedToday} Claude/ChatGPT</small>` : ''}${u.mcp?.off ? '<small>Connector off</small>' : ''}</td>
      <td>${b.lastUsed ? ago(b.lastUsed) : '–'}</td>
      <td><div class="acts">${can('be') ? `<button type="button" class="mini ${b.configured ? '' : 'pri'}" data-b="setup" data-id="${u.id}">${b.configured ? 'Edit setup' : 'Set up'}</button>` : ''}<button type="button" class="mini" data-b="chats" data-id="${u.id}">View chats</button>${can('be') && b.configured ? `<button type="button" class="mini danger" data-b="reset" data-id="${u.id}">Reset keys</button>` : ''}</div></td></tr>`;
  }
  async function botPatch(id, body, msg, input) {
    try { await API.call('/admin/users/' + id, { method: 'PATCH', body }); toast(msg); await load(); chatbot(); }
    catch (x) { if (input) input.checked = !input.checked; toast(x.message, true); }
  }
  async function botAct(a, id) {
    const u = USERS.find((x) => x.id === id); if (!u) return;
    if (a === 'chats') return chats(u);
    if (a === 'setup') return botSetup(u);
    if (a === 'reset' && (await confirmBox('Reset ChatBot keys?', `The saved Fleetroot and Claude keys for <b>${esc(u.name)}</b> are deleted. They have to set up the ChatBot again.`, 'Reset keys', true))) botPatch(id, { resetBot: true }, 'Keys removed');
  }
  // The admin enters a customer's Fleetroot API key (and optional Claude key). Keys are checked, then stored encrypted.
  function botSetup(u) {
    const b = u.bot || {}; const tzs = ['Asia/Dubai', 'Asia/Muscat', 'Asia/Riyadh', 'Asia/Qatar', 'Asia/Bahrain', 'Asia/Kuwait', 'Asia/Kolkata', 'Asia/Karachi', 'Africa/Cairo', 'Europe/London', 'UTC'];
    modal(`<h2>${b.configured ? 'Edit ChatBot setup' : 'Set up ChatBot'}</h2><p class="muted">For <b>${esc(u.name)}</b> (${esc(u.email)}). Get the key from the customer's Fleetroot account: gear icon → <b>Setting</b> → <b>Integrations</b> → <b>API Key</b>.</p>
      <label class="sw toggle bs-self"><span><b>Let this customer add their own API key</b><small>On: the customer sees <b>ChatBot settings</b> and can add or change their Fleetroot and Claude keys. Off: only you can.${b.selfCustom ? '' : ` Now following the default in Settings (${SETTINGS.bot?.selfSetup ? 'on' : 'off'}).`}</small></span><input type="checkbox" id="bs-self" ${b.selfSetup ? 'checked' : ''} aria-label="Let this customer add their own API key"></label>
      <form id="bsf" class="bsf" novalidate>
        <div class="field"><label for="bs-fr">Fleetroot API key<span class="ar">${b.configured ? `saved ${esc(b.fleetrootKey)}; leave empty to keep it` : 'required'}</span></label><input id="bs-fr" type="password" autocomplete="off" spellcheck="false" placeholder="${b.configured ? 'Paste a new key to replace it' : 'Paste the API key'}"></div>
        <div class="row2"><div class="field"><label for="bs-srv">Server</label><select id="bs-srv"><option value="live" ${b.server !== 'demo' ? 'selected' : ''}>Live account</option><option value="demo" ${b.server === 'demo' ? 'selected' : ''}>Demo account</option></select></div>
          <div class="field"><label for="bs-tz">Time zone</label><select id="bs-tz">${tzs.map((t) => `<option ${t === (b.timezone || 'Asia/Dubai') ? 'selected' : ''}>${t}</option>`).join('')}</select></div></div>
        <fieldset class="bs-prods"><legend>Products the customer uses</legend>${[['fleet', 'Fleet Management'], ['delivery', 'Last Mile Delivery'], ['commute', 'School Commute']].map(([k, t]) => `<label><input type="checkbox" value="${k}" ${(b.products || ['fleet', 'delivery', 'commute']).includes(k) ? 'checked' : ''}> ${t}</label>`).join('')}</fieldset>
        <div class="field"><label for="bs-ai">Customer's own Claude API key<span class="ar">${b.ownAi ? `saved ${esc(b.aiKey)}` : 'optional'}</span></label><input id="bs-ai" type="password" autocomplete="off" spellcheck="false" placeholder="sk-ant-…"></div>
        ${b.ownAi ? '<label class="chk"><input type="checkbox" id="bs-aiclr"> Remove the saved Claude key</label>' : ''}
        <p class="err" role="alert"></p>
        <div class="mrow"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn" type="submit">${b.configured ? 'Save' : 'Connect'}</button></div></form>
      <div class="bs-mcp"><label class="sw toggle"><span><b>Claude and ChatGPT connector</b><small>Lets this customer connect Fleetroot to their own Claude or ChatGPT and ask questions there. It uses the Fleetroot key above and is read-only.</small></span><input type="checkbox" id="bs-mcp" ${u.mcp?.off ? '' : 'checked'} aria-label="Claude and ChatGPT connector"></label>
        <div class="field"><label for="bs-mlim">Connector requests a day<span class="ar">empty = default (${SETTINGS.mcp?.dailyLimit ?? 300})</span></label><input id="bs-mlim" type="number" min="0" max="5000" value="${u.mcp?.limit ?? ''}" placeholder="${SETTINGS.mcp?.dailyLimit ?? 300} (default)"></div>
        <div id="bs-apps"><p class="muted" style="font-size:14px">Loading connected apps…</p></div></div>`,
    (m, close) => {
      $('#bs-fr', m).focus();
      $('#bs-mcp', m).onchange = async (e) => {
        const on = e.target.checked;
        try { await API.call('/admin/users/' + u.id, { method: 'PATCH', body: { mcpOff: !on } }); toast(on ? 'Connector switched on' : 'Connector switched off'); await load(); }
        catch (x) { e.target.checked = !on; toast(x.message, true); }
      };
      $('#bs-mlim', m).onchange = async (e) => {
        const v = e.target.value.trim();
        try { await API.call('/admin/users/' + u.id, { method: 'PATCH', body: { mcpLimit: v === '' ? null : v } }); toast(v === '' ? 'Back to the default limit' : 'Limit saved'); await load(); } catch (x) { toast(x.message, true); }
      };
      const apps = async () => {
        const box = $('#bs-apps', m); if (!box) return;
        try {
          const d = await API.call('/admin/users/' + u.id + '/apps');
          box.innerHTML = d.apps.length ? `<b style="font-size:14px">Connected apps</b>${d.apps.map((a) => `<div class="appr"><span><b>${esc(a.app)}</b><small>Connected ${fmt(a.connected)} · ${a.calls} request${a.calls === 1 ? '' : 's'}${a.lastUsed ? ' · last used ' + ago(a.lastUsed) : ''}</small></span><button type="button" class="mini danger" data-app="${esc(a.id)}">Disconnect</button></div>`).join('')}`
            : '<p class="muted" style="font-size:14px">No Claude or ChatGPT connected yet.</p>';
          $$('[data-app]', box).forEach((bt) => (bt.onclick = async () => { try { await API.call('/admin/users/' + u.id + '/apps/' + bt.dataset.app, { method: 'DELETE' }); toast('App disconnected'); apps(); } catch (x) { toast(x.message, true); } }));
        } catch (x) { box.innerHTML = `<p class="banner bad">${esc(x.message)}</p>`; }
      };
      apps();
      $('#bs-self', m).onchange = async (e) => {
        const on = e.target.checked;
        try { await API.call('/admin/users/' + u.id, { method: 'PATCH', body: { botSelf: on } }); toast(on ? `${u.name} can now add their own API key` : `Only you can set ${u.name}'s API key now`); await load(); chatbot(); }
        catch (x) { e.target.checked = !on; toast(x.message, true); }
      };
      $('#bsf', m).onsubmit = async (e) => {
        e.preventDefault(); const btn = $('button[type=submit]', m), err = $('.err', m); err.textContent = '';
        const body = { fleetrootKey: $('#bs-fr', m).value.trim(), server: $('#bs-srv', m).value, timezone: $('#bs-tz', m).value,
          products: [...m.querySelectorAll('.bs-prods input:checked')].map((i) => i.value), aiKey: $('#bs-ai', m).value.trim(), clearAiKey: !!$('#bs-aiclr', m)?.checked };
        if (!body.products.length) { err.textContent = 'Pick at least one product.'; return; }
        btn.disabled = true; btn.textContent = 'Checking the key…';
        try { const d = await API.call('/admin/users/' + u.id + '/bot', { method: 'PUT', body }); close(); toast(d.check?.vehicles != null ? `Connected. ${d.check.vehicles} vehicle(s) found.` : 'ChatBot setup saved'); await load(); chatbot(); }
        catch (x) { err.textContent = x.message; btn.disabled = false; btn.textContent = b.configured ? 'Save' : 'Connect'; }
      };
    });
  }
  function usageTable() {
    const name = Object.fromEntries(USERS.map((u) => [u.id, u.name]));
    const days = Object.keys(USAGE || {}).sort().reverse().slice(0, 14);
    if (!days.length) { $('#usage').innerHTML = '<p class="muted">No ChatBot use yet.</p>'; return; }
    $('#usage').innerHTML = `<div class="tblwrap"><table style="min-width:560px"><thead><tr><th>Day</th><th class="num">AI questions</th><th class="num">With own key</th><th class="num">Menu reports</th><th class="num">AI tokens (in / out)</th><th>Most active</th></tr></thead><tbody>
      ${days.map((d) => { const v = Object.entries(USAGE[d]); const t = (k) => v.reduce((a, [, x]) => a + (x[k] || 0), 0);
        const tot = (x) => (x.ai || 0) + (x.aiOwn || 0) + (x.menu || 0); const top = [...v].sort((a, b) => tot(b[1]) - tot(a[1]))[0];
        return `<tr><td>${fmt(d)}</td><td class="num">${t('ai')}</td><td class="num">${t('aiOwn')}</td><td class="num">${t('menu')}</td><td class="num">${t('tin').toLocaleString()} / ${t('tout').toLocaleString()}</td><td>${esc(name[top?.[0]] || '–')}</td></tr>`; }).join('')}</tbody></table></div>`;
  }
  function chats(u) {
    modal(`<h2>Chats · ${esc(u.name)}</h2><p class="muted" style="font-size:14px">The last 50 conversations, newest first. Keys are never stored in chats.</p><div id="ch"><p class="muted">Loading…</p></div>
      <div class="mrow"><button type="button" class="btn ghost" data-close>Close</button></div>`, async (m) => {
      m.querySelector('.modal').classList.add('wide');
      try {
        const d = await API.call(`/admin/users/${u.id}/chats`);
        $('#ch', m).innerHTML = d.chats.length ? d.chats.map((c, i) => `<details class="chat" ${i ? '' : 'open'}><summary><b>${esc((c.turns[0]?.q || 'Chat').slice(0, 80))}</b><small>${when(c.started)} · ${c.turns.length} message${c.turns.length === 1 ? '' : 's'}</small></summary>
          ${c.turns.map((t) => `<div class="turn"><div class="q"><span class="pill ${t.kind === 'ai' ? 'ok' : 'warn'}">${t.kind === 'ai' ? (t.own ? 'AI · own key' : 'AI') : 'Menu'}</span> ${esc(t.q)} <small>${when(t.at)}${t.tokens ? ` · ${t.tokens.toLocaleString()} tokens` : ''}${t.files ? ` · ${t.files} Excel` : ''}</small></div><div class="a">${esc(t.a || '')}</div></div>`).join('')}</details>`).join('') : '<p class="muted">No chats yet.</p>';
      } catch (x) { $('#ch', m).innerHTML = `<p class="banner bad">${esc(x.message)}</p>`; }
    });
  }

  /* ---------- guides ---------- */
  function guides() {
    const rows = KB.topics.map((t) => { const s = STATS[t.id] || {}; const votes = (s.yes || 0) + (s.no || 0); return { t, views: s.views || 0, yes: s.yes || 0, no: s.no || 0, pct: votes ? Math.round(((s.yes || 0) / votes) * 100) : null }; })
      .sort((a, b) => b.views - a.views);
    const mods = Object.fromEntries(KB.modules.map((m) => [m.id, m.name.en]));
    $('.adm').innerHTML = `<div class="head"><div><h1>Guides</h1><p class="muted">How many customers opened each guide, and whether they found it helpful.</p></div></div>
      <div class="tblwrap"><table><thead><tr><th>Guide</th><th>Module</th><th class="num">Opened by</th><th class="num">Helpful</th><th class="num">Not helpful</th><th>Helpful rate</th></tr></thead><tbody>
      ${rows.map((r) => `<tr><td><b>${esc(r.t.t.en)}</b><small>${r.t.demo ? 'Animated guide' : 'Steps only'}</small></td><td>${esc(mods[r.t.module])}</td><td class="num">${r.views}</td><td class="num">${r.yes}</td><td class="num">${r.no}</td>
        <td>${r.pct == null ? '<span class="muted">No votes</span>' : `<div style="display:flex;gap:8px;align-items:center"><span class="bar2"><i style="width:${r.pct}%"></i></span><span class="num">${r.pct}%</span></div>`}</td></tr>`).join('')}</tbody></table></div>`;
  }

  /* ---------- team (main admin only) ---------- */
  const ACCESS = [
    ['Customers', [['cv', 'See customers', 'List, search and sign-in history'], ['ce', 'Add and edit customers', 'Add, confirm, password links, sign out, switch on or off'], ['cd', 'Delete customers', '']]],
    ['ChatBot', [['bv', 'See ChatBot use and chats', ''], ['be', 'Set up and change the ChatBot', 'API keys, on or off, daily limits']]],
    ['Guides', [['gv', 'See guide statistics', '']]],
    ['Settings', [['st', 'Change settings', 'Sign-up, modules, ChatBot defaults, email']]],
  ];
  const PRESETS = [['Viewer', ['cv', 'bv', 'gv']], ['Support', ['cv', 'ce', 'bv', 'gv']], ['Manager', ['cv', 'ce', 'cd', 'bv', 'be', 'gv']], ['Full access', ['cv', 'ce', 'cd', 'bv', 'be', 'gv', 'st']]];
  const accessText = (p) => {
    const parts = [];
    if (p.cd) parts.push('Customers (full)'); else if (p.ce) parts.push('Customers (edit)'); else if (p.cv) parts.push('Customers (view)');
    if (p.be) parts.push('ChatBot (edit)'); else if (p.bv) parts.push('ChatBot (view)');
    if (p.gv) parts.push('Guides'); if (p.st) parts.push('Settings');
    return parts.join(' · ') || 'No access';
  };
  const genPw = () => { const c = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const a = new Uint32Array(12); crypto.getRandomValues(a); return [...a].map((n) => c[n % c.length]).join(''); };
  function team() {
    $('.adm').innerHTML = `<div class="head"><div><h1>Team</h1><p class="muted">People who can log in to this admin panel with their own email and password. You choose what each one can see and change. Only you can manage the team.</p></div><button type="button" class="btn" id="addm">＋ Add a team member</button></div>
      ${TEAM.length ? `<div class="tblwrap"><table><thead><tr><th>Team member</th><th>Access</th><th>Status</th><th>Added</th><th>Last active</th><th class="num">Log-ins</th><th></th></tr></thead><tbody>
      ${TEAM.map((s) => `<tr><td><b>${esc(s.name)}</b><small>${esc(s.email)}</small></td><td>${esc(accessText(s.perms))}</td>
        <td>${s.active ? '<span class="pill ok">Active</span>' : '<span class="pill off">Switched off</span>'}</td><td>${fmt(s.createdAt)}</td>
        <td>${s.online && s.active ? '<span class="live"><i class="dot on"></i>Online now</span>' : ago(s.lastSeen)}</td><td class="num">${s.logins}</td>
        <td><div class="acts"><button type="button" class="mini" data-m="edit" data-id="${s.id}">Edit access</button><button type="button" class="mini" data-m="pw" data-id="${s.id}">New password</button>
        ${s.active && s.logins ? `<button type="button" class="mini" data-m="out" data-id="${s.id}">Sign out</button>` : ''}<button type="button" class="mini" data-m="toggle" data-id="${s.id}">${s.active ? 'Switch off' : 'Switch on'}</button><button type="button" class="mini danger" data-m="del" data-id="${s.id}">Delete</button></div></td></tr>`).join('')}</tbody></table></div>`
      : '<div class="panel empty"><h2>No team members yet</h2><p>Add a colleague and choose what they can do. They log in at this page with <b>Team member? Log in with your email</b>.</p></div>'}
      <section class="panel"><h2>How team members log in</h2><div class="setup"><ol>
        <li>Add them here with their email and a password, and tick what they can do.</li>
        <li>Send them the admin link and their password yourself (email sending isn't used for this).</li>
        <li>On the log-in page they click <b>Team member? Log in with your email</b>.</li>
        <li>They can change their password from <b>My account</b> at the top of the page.</li></ol></div></section>`;
    $('#addm').onclick = () => memberForm();
    $$('[data-m]').forEach((b) => (b.onclick = () => memberAct(b.dataset.m, b.dataset.id)));
  }
  function accessBoxes(perms = {}) {
    return `<div class="field"><label>Access</label><div class="chips" id="presets">${PRESETS.map(([n], i) => `<button type="button" data-p="${i}">${n}</button>`).join('')}</div></div>
      <div class="acc">${ACCESS.map(([g, items]) => `<fieldset class="bs-prods"><legend>${g}</legend>${items.map(([k, n, d]) => `<label class="chk"><input type="checkbox" data-k="${k}" ${perms[k] ? 'checked' : ''}><span>${n}${d ? `<small>${d}</small>` : ''}</span></label>`).join('')}</fieldset>`).join('')}</div>`;
  }
  function wireAccess(m) {
    const boxes = $$('[data-k]', m), get = (k) => boxes.find((b) => b.dataset.k === k);
    const sync = () => { // editing or deleting needs seeing
      if (get('ce').checked || get('cd').checked) { get('cv').checked = true; get('cv').disabled = true; } else get('cv').disabled = false;
      if (get('be').checked) { get('bv').checked = true; get('bv').disabled = true; } else get('bv').disabled = false;
      const on = boxes.filter((b) => b.checked).map((b) => b.dataset.k).sort().join();
      $$('[data-p]', m).forEach((b) => b.classList.toggle('on', PRESETS[b.dataset.p][1].slice().sort().join() === on));
    };
    boxes.forEach((b) => (b.onchange = sync));
    $$('[data-p]', m).forEach((b) => (b.onclick = () => { const set = PRESETS[b.dataset.p][1]; boxes.forEach((x) => (x.checked = set.includes(x.dataset.k))); sync(); }));
    sync();
    return () => Object.fromEntries(boxes.map((b) => [b.dataset.k, b.checked]));
  }
  function memberForm(s) {
    const edit = !!s;
    modal(`<h2>${edit ? 'Edit access' : 'Add a team member'}</h2>${edit ? `<p class="muted" style="font-size:14px">${esc(s.email)}. Changes apply straight away.</p>` : ''}
      <form id="mf" class="bsf" novalidate><div class="field"><label for="m-name">Full name</label><input id="m-name" required maxlength="60" value="${esc(s?.name || '')}"></div>
      ${edit ? '' : `<div class="field"><label for="m-email">Email</label><input id="m-email" type="email" required maxlength="100" placeholder="name@fleetroot.com" autocomplete="off"></div>
      <div class="field"><label for="m-pw">Password<span class="ar">at least 8 characters</span></label><div style="display:flex;gap:8px"><input id="m-pw" type="text" required maxlength="100" autocomplete="new-password" spellcheck="false" style="flex:1"><button type="button" class="mini" id="m-gen">Generate</button></div></div>`}
      ${accessBoxes(s?.perms || { cv: true, bv: true, gv: true })}
      <p class="err" role="alert"></p><div class="mrow"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn" type="submit">${edit ? 'Save' : 'Add team member'}</button></div></form>`, (m, close) => {
      m.querySelector('.modal').classList.add('wide');
      const perms = wireAccess(m); $('#m-name', m).focus();
      const g = $('#m-gen', m); if (g) g.onclick = () => { $('#m-pw', m).value = genPw(); };
      $('#mf', m).onsubmit = async (e) => {
        e.preventDefault(); const err = $('.err', m), btn = $('button[type=submit]', m); err.textContent = ''; btn.disabled = true;
        try {
          if (edit) { await API.call('/admin/team/' + s.id, { method: 'PATCH', body: { name: $('#m-name', m).value, perms: perms() } }); close(); toast('Access saved'); }
          else {
            const email = $('#m-email', m).value.trim(), pw = $('#m-pw', m).value;
            await API.call('/admin/team', { method: 'POST', body: { name: $('#m-name', m).value, email, password: pw, perms: perms() } });
            close(); showLogin($('#m-name', m).value, email, pw);
          }
          await load(); team();
        } catch (x) { err.textContent = x.message; btn.disabled = false; }
      };
    });
  }
  function showLogin(name, email, pw) {
    const link = location.origin + location.pathname;
    modal(`<h2>Send ${esc(name)} their log-in</h2><p class="muted" style="font-size:14px">Copy this and send it to them yourself. The password is not shown again.</p>
      <pre id="lt" style="white-space:pre-wrap;background:var(--sunk);border-radius:10px;padding:12px 14px;font-size:13.5px;margin:0">Admin panel: ${esc(link)}\nClick "Team member? Log in with your email"\nEmail: ${esc(email)}\nPassword: ${esc(pw)}</pre>
      <div class="mrow"><button type="button" class="btn ghost" id="cp">Copy</button><button type="button" class="btn" data-close>Done</button></div>`, (m) => {
      $('#cp', m).onclick = async () => { try { await navigator.clipboard.writeText($('#lt', m).textContent); toast('Copied'); } catch (e) { toast('Select the text and copy it', true); } };
    });
  }
  async function memberAct(a, id) {
    const s = TEAM.find((x) => x.id === id); if (!s) return;
    try {
      if (a === 'edit') return memberForm(s);
      if (a === 'pw') {
        return modal(`<h2>New password</h2><p class="muted" style="font-size:14px">For <b>${esc(s.name)}</b>. They are signed out everywhere and log in with the new password.</p>
          <form id="pf" class="bsf"><div class="field"><label for="p-pw">New password<span class="ar">at least 8 characters</span></label><div style="display:flex;gap:8px"><input id="p-pw" type="text" required maxlength="100" autocomplete="new-password" spellcheck="false" style="flex:1"><button type="button" class="mini" id="p-gen">Generate</button></div></div>
          <p class="err" role="alert"></p><div class="mrow"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn" type="submit">Set password</button></div></form>`, (m, close) => {
          $('#p-gen', m).onclick = () => { $('#p-pw', m).value = genPw(); };
          $('#pf', m).onsubmit = async (e) => { e.preventDefault(); const pw = $('#p-pw', m).value;
            try { await API.call('/admin/team/' + id, { method: 'PATCH', body: { password: pw } }); close(); showLogin(s.name, s.email, pw); await load(); team(); } catch (x) { $('.err', m).textContent = x.message; } };
        });
      }
      if (a === 'out') { if (!(await confirmBox('Sign this team member out?', `<b>${esc(s.name)}</b> is signed out of the admin panel on every device. They can log in again.`, 'Sign out'))) return; await API.call('/admin/team/' + id, { method: 'PATCH', body: { signOut: true } }); toast('Signed out'); }
      if (a === 'toggle') { await API.call('/admin/team/' + id, { method: 'PATCH', body: { active: !s.active } }); toast(s.active ? `${s.name} can no longer log in` : `${s.name} can log in again`); }
      if (a === 'del') { if (!(await confirmBox('Delete this team member?', `<b>${esc(s.name)}</b> (${esc(s.email)}) loses access to the admin panel straight away.`, 'Delete', true))) return; await API.call('/admin/team/' + id, { method: 'DELETE' }); toast('Team member deleted'); }
      await load(); team();
    } catch (x) { toast(x.message, true); }
  }
  // a team member changes their own password
  function myAccount() {
    modal(`<h2>My account</h2><p class="muted" style="font-size:14px">${esc(ME.name)} · ${esc(ME.email)}<br>Your access: ${esc(accessText(ME.perms))}. Ask the main admin to change it.</p>
      <form id="mpf" class="bsf"><div class="field"><label for="mp-cur">Current password</label><input id="mp-cur" type="password" required autocomplete="current-password"></div>
      <div class="field"><label for="mp-new">New password<span class="ar">at least 8 characters</span></label><input id="mp-new" type="password" required autocomplete="new-password"></div>
      <p class="err" role="alert"></p><div class="mrow"><button type="button" class="btn ghost" data-close>Close</button><button class="btn" type="submit">Change password</button></div></form>`, (m, close) => {
      $('#mpf', m).onsubmit = async (e) => { e.preventDefault();
        try { const d = await API.call('/admin/me/password', { method: 'POST', body: { password: $('#mp-cur', m).value, newPassword: $('#mp-new', m).value } }); st.set('fr-kb-admin', d.token, true); close(); toast('Password changed. You are signed out on other devices.'); }
        catch (x) { $('.err', m).textContent = x.message; } };
    });
  }

  /* ---------- settings ---------- */
  function settings() {
    const m = SETTINGS.mail;
    $('.adm').innerHTML = `<div class="head"><div><h1>Settings</h1></div></div>
      <section class="panel"><h2>Sign-up</h2>
        <label class="sw toggle"><span><b>Let people create their own account</b><small>Shows "Create account" on the website. People must confirm their email before they can sign in.</small></span><input type="checkbox" id="s-signup" ${SETTINGS.allowSignup ? 'checked' : ''}></label></section>
      <section class="panel"><h2>Modules shown to customers</h2>
        ${KB.modules.map((x) => `<label class="sw toggle"><span><b>${esc(x.name.en)}</b><small>${KB.topics.filter((t) => t.module === x.id).length} guides written</small></span><input type="checkbox" data-mod="${x.id}" ${SETTINGS.modules[x.id] ? 'checked' : ''}></label>`).join('')}</section>
      <section class="panel"><h2>ChatBot</h2>
        <label class="sw toggle"><span><b>ChatBot for customers</b><small>Shows the ChatBot button to signed-in customers. You can also switch it off for one customer in the ChatBot tab.</small></span><input type="checkbox" id="s-bot" ${SETTINGS.bot?.enabled ? 'checked' : ''}></label>
        <label class="sw toggle"><span><b>Customers can add their own API key (default)</b><small>The default for every customer. You can switch it on or off for one customer in ChatBot → <b>Edit setup</b>, which overrides this.</small></span><input type="checkbox" id="s-self" ${SETTINGS.bot?.selfSetup ? 'checked' : ''}></label>
        <form id="bf" class="botf"><div class="field"><label for="b-lim">AI questions a day per customer<span class="ar">default; 0 = menu only</span></label><input id="b-lim" type="number" min="0" max="1000" value="${SETTINGS.bot?.dailyLimit ?? 20}"></div>
          <div class="field"><label for="b-model">AI model</label><input id="b-model" value="${esc(SETTINGS.bot?.model || '')}" spellcheck="false" maxlength="60"></div><button class="btn" type="submit">Save</button></form>
        <p class="banner ${SETTINGS.ai?.sharedKey ? 'ok' : 'warn'}">${SETTINGS.ai?.sharedKey ? '<b>Shared AI key is set.</b> Typed questions are billed to your Claude account, up to the daily limit above. Customers who add their own Claude key are billed on their key instead.' : '<b>No shared AI key.</b> Only customers who add their own Claude key can ask typed questions. The menu buttons work for everyone.'}</p>
        ${SETTINGS.ai?.encKey ? '' : '<p class="banner warn"><b>Set your own encryption key.</b> Customer keys are encrypted with a key made from your session secret. Add <code>BOT_ENCRYPTION_KEY</code> before customers set up the ChatBot; changing it later means they must set it up again.</p>'}
        <div class="setup"><b>Environment variables (Netlify → Site configuration → Environment variables)</b><ol>
          <li><code>ANTHROPIC_API_KEY</code>: your Claude API key from <b>console.anthropic.com</b>, for the shared daily AI questions.</li>
          <li><code>BOT_ENCRYPTION_KEY</code>: any long random text (40+ characters). It encrypts the customers' saved keys.</li>
          <li><code>SITE_URL</code>: the site's address, for example <code>https://help.fleetroot.com</code>. Background jobs use it.</li>
          <li>Redeploy the site after adding them.</li></ol></div></section>
      <section class="panel"><h2>Claude and ChatGPT connector</h2>
        <label class="sw toggle"><span><b>Let customers connect Fleetroot to Claude or ChatGPT</b><small>Customers add the address below as a connector in their own Claude or ChatGPT, sign in with their Knowledge Base account, and ask questions about their fleet there. Read-only; it uses the Fleetroot key you set up in the ChatBot tab. No AI cost for you.</small></span><input type="checkbox" id="s-mcp" ${SETTINGS.mcp?.enabled ? 'checked' : ''}></label>
        <div class="field"><label for="mcp-url">Connector address</label><div style="display:flex;gap:8px"><input id="mcp-url" readonly value="${esc(SETTINGS.mcpUrl || location.origin + '/mcp')}" style="flex:1"><button type="button" class="mini" id="mcp-cp">Copy</button></div></div>
        <form id="mf2" class="botf"><div class="field"><label for="m-lim">Connector requests a day per customer<span class="ar">default</span></label><input id="m-lim" type="number" min="0" max="5000" value="${SETTINGS.mcp?.dailyLimit ?? 300}"></div><button class="btn" type="submit">Save</button></form>
        <div class="setup"><b>How customers connect</b><ol>
          <li><b>Claude</b> (any plan): <b>Customize → Connectors → Add custom connector</b>, paste the address, then <b>Connect</b>.</li>
          <li><b>ChatGPT</b> (Business, Enterprise or Edu workspaces): a workspace admin turns on <b>Developer mode</b>, then <b>Settings → Apps → Create</b> with the address and <b>OAuth</b>.</li>
          <li>They sign in with their Knowledge Base email and password and click <b>Allow</b>. The customer must be set up in the ChatBot tab first.</li></ol></div></section>
      <section class="panel"><h2>Email sending</h2>
        ${m.connected ? `<p class="banner ok"><b>Connected</b> through ${esc(m.provider)}${m.from ? `, sending from <b>${esc(m.from)}</b>` : ''}.</p>
          <form id="tm" style="display:flex;gap:10px;flex-wrap:wrap;align-items:end"><div class="field" style="flex:1;min-width:220px"><label for="t-to">Send a test email to</label><input id="t-to" type="email" required></div><button class="btn" type="submit">Send test</button></form>`
        : `<p class="banner warn"><b>Not connected.</b> Customers can sign up, but they won't get the confirmation email. You can confirm them by hand in Customers.</p>
          <div class="setup"><b>Connect free email sending with Brevo (about 10 minutes)</b><ol>
            <li>Create a free account at <b>brevo.com</b> (300 emails a day free).</li>
            <li>In Brevo, go to <b>Senders, domains &amp; dedicated IPs → Senders</b> and add the address emails should come from, for example <code>noreply@yourcompany.com</code>. Confirm it from the email Brevo sends.</li>
            <li>Go to <b>SMTP &amp; API → API keys</b> and create a key.</li>
            <li>In Netlify, open this site's <b>Site configuration → Environment variables</b> and add <code>BREVO_API_KEY</code> (the key) and <code>MAIL_FROM</code> (the sender address).</li>
            <li>Redeploy the site. This page then shows <b>Connected</b>, and you can send a test email.</li></ol></div>`}
      </section>`;
    $('#s-signup').onchange = (e) => save({ allowSignup: e.target.checked }, e.target.checked ? 'Sign-up is open' : 'Sign-up is closed', e.target);
    $('#s-bot').onchange = (e) => save({ bot: { enabled: e.target.checked } }, e.target.checked ? 'ChatBot switched on' : 'ChatBot switched off', e.target);
    $('#s-self').onchange = (e) => save({ bot: { selfSetup: e.target.checked } }, e.target.checked ? 'Customers can now set up their own keys' : 'Only you can set up customer keys now', e.target);
    $('#s-mcp').onchange = (e) => save({ mcp: { enabled: e.target.checked } }, e.target.checked ? 'Connector switched on' : 'Connector switched off for everyone', e.target);
    $('#mcp-cp').onclick = async () => { try { await navigator.clipboard.writeText($('#mcp-url').value); toast('Copied'); } catch (x) { $('#mcp-url').select(); } };
    $('#mf2').onsubmit = async (e) => { e.preventDefault(); try { SETTINGS = await API.call('/admin/settings', { method: 'PATCH', body: { mcp: { dailyLimit: +$('#m-lim').value } } }); toast('Connector settings saved'); } catch (x) { toast(x.message, true); } };
    $('#bf').onsubmit = async (e) => { e.preventDefault(); try { SETTINGS = await API.call('/admin/settings', { method: 'PATCH', body: { bot: { dailyLimit: +$('#b-lim').value, model: $('#b-model').value.trim() } } }); toast('ChatBot settings saved'); } catch (x) { toast(x.message, true); } };
    $$('[data-mod]').forEach((i) => (i.onchange = () => save({ modules: { [i.dataset.mod]: i.checked } }, i.checked ? 'Module shown to customers' : 'Module hidden', i)));
    const tm = $('#tm'); if (tm) tm.onsubmit = async (e) => { e.preventDefault(); try { await API.call('/admin/test-mail', { method: 'POST', body: { to: $('#t-to').value } }); toast('Test email sent'); } catch (x) { toast(x.message, true); } };
  }
  async function save(body, msg, input) {
    try { SETTINGS = await API.call('/admin/settings', { method: 'PATCH', body }); toast(msg); } catch (x) { input.checked = !input.checked; toast(x.message, true); }
  }

  st.get('fr-kb-admin') ? dash() : login();
})();

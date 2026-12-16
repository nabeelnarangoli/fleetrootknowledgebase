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

  let USERS = [], SETTINGS = null, STATS = {}, TAB = 'customers', FILTER = '', SHOW = 'all';

  function login(msg = '') {
    root.innerHTML = `<main class="auth wrap"><div class="authcard">${LOGO}<div><h1 style="font-size:26px">Admin panel</h1><p class="muted">Fleetroot Knowledge Base</p></div>
      <form id="lf" style="display:grid;gap:14px"><div class="field"><label for="ap">Admin password</label><input id="ap" type="password" autocomplete="current-password" required></div>
      <label class="ck"><input type="checkbox" id="keep" checked><span>Keep me signed in on this device for 2 weeks</span></label>
      <p class="formerr" role="alert">${esc(msg)}</p><button class="btn" type="submit">Log in</button></form>
      <p style="font-size:14px"><a href="/">Go to the website</a></p></div></main>`;
    $('#ap').focus();
    $('#lf').onsubmit = async (e) => {
      e.preventDefault(); const b = $('button', e.target); b.disabled = true;
      try { const keep = $('#keep').checked; const d = await API.call('/admin/login', { method: 'POST', body: { password: $('#ap').value, remember: keep } }); st.set('fr-kb-admin', d.token, keep); dash(); }
      catch (x) { $('.formerr').textContent = x.message; b.disabled = false; }
    };
  }
  async function dash() {
    root.innerHTML = `<header class="bar"><div class="wrap">${LOGO}<span class="tag">Admin</span>
      <nav class="tabsnav"><button type="button" data-t="customers">Customers</button><button type="button" data-t="chatbot">ChatBot</button><button type="button" data-t="guides">Guides</button><button type="button" data-t="settings">Settings</button></nav>
      <div class="right"><a class="mini" href="/help" target="_blank" rel="noopener">Customer site ↗</a><button type="button" class="mini" id="lo">Log out</button></div></div></header>
      <main class="wrap adm"><p class="muted">Loading…</p></main>`;
    $('#lo').onclick = () => { st.set('fr-kb-admin', null); login(); };
    $$('[data-t]').forEach((b) => (b.onclick = () => { TAB = b.dataset.t; render(); }));
    try { await load(); render(); } catch (x) { $('.adm').innerHTML = `<p class="banner bad">${esc(x.message)}</p>`; }
  }
  async function load() {
    const [u, s, k] = await Promise.all([API.call('/admin/users'), API.call('/admin/settings'), API.call('/admin/stats')]);
    USERS = u.users; SETTINGS = s; STATS = k.stats || {};
  }
  function render() {
    if (!SETTINGS) { $$('[data-t]').forEach((b) => b.classList.toggle('on', b.dataset.t === TAB)); return; } // still loading; the tab opens once data arrives
    $$('[data-t]').forEach((b) => b.classList.toggle('on', b.dataset.t === TAB));
    ({ customers, chatbot, guides, settings })[TAB]();
  }

  /* ---------- customers ---------- */
  function customers() {
    const now = Date.now();
    const confirmed = USERS.filter((u) => u.verified).length, waiting = USERS.filter((u) => !u.verified).length;
    const active = USERS.filter((u) => u.lastSeen && now - new Date(u.lastSeen) < 7 * 864e5).length;
    const online = USERS.filter((u) => u.online).length;
    const list = USERS.filter((u) => (SHOW === 'all' || (SHOW === 'online' && u.online) || (SHOW === 'confirmed' && u.verified && u.active) || (SHOW === 'waiting' && !u.verified) || (SHOW === 'off' && !u.active))
      && (!FILTER || `${u.name} ${u.email} ${u.company} ${u.phone}`.toLowerCase().includes(FILTER)));
    $('.adm').innerHTML = `<div class="head"><div><h1>Customers</h1><p class="muted">People who signed up to the knowledge base.</p></div><button type="button" class="btn" id="add">＋ Add a customer</button></div>
      ${!SETTINGS.mail.connected ? '<p class="banner warn"><b>Email sending is not connected.</b> New customers can\'t receive their confirmation link yet. Confirm them by hand below, or connect email in <button type="button" class="linkbtn" id="gos">Settings</button>.</p>' : ''}
      <div class="statgrid"><div><b>${online}</b><span><i class="dot on"></i>signed in now</span></div><div><b>${USERS.length}</b><span>customers</span></div><div><b>${confirmed}</b><span>email confirmed</span></div><div><b>${waiting}</b><span>waiting for confirmation</span></div><div><b>${active}</b><span>active in the last 7 days</span></div></div>
      <div class="filters"><div class="field"><label for="flt">Search</label><input id="flt" placeholder="Name, email, company or phone" value="${esc(FILTER)}"></div>
        <div class="chips">${[['all', 'All'], ['online', 'Online now'], ['confirmed', 'Confirmed'], ['waiting', 'Waiting'], ['off', 'Switched off']].map(([k, t]) => `<button type="button" data-s="${k}" class="${SHOW === k ? 'on' : ''}">${t}</button>`).join('')}</div></div>
      ${USERS.length ? `<div class="tblwrap"><table><thead><tr><th>Customer</th><th>Company · mobile</th><th>Status</th> <th>Signed up</th><th>Last active</th><th class="num">Sign-ins</th><th class="num">Guides opened</th><th></th></tr></thead><tbody>
        ${list.map(row).join('') || '<tr><td colspan="8" class="empty">No customers match.</td></tr>'}</tbody></table></div>` : '<div class="panel empty"><h2>No customers yet</h2><p>Share the website link. People who sign up and confirm their email appear here.</p></div>'}`;
    $('#add').onclick = addCustomer;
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
      <td><div class="acts">${!u.verified ? `<button type="button" class="mini" data-a="verify" data-id="${u.id}">Confirm</button><button type="button" class="mini" data-a="resend" data-id="${u.id}">Resend email</button>` : `<button type="button" class="mini" data-a="reset" data-id="${u.id}">Send password link</button>`}
      ${u.verified && u.signins ? `<button type="button" class="mini" data-a="signout" data-id="${u.id}">Sign out</button>` : ''}<button type="button" class="mini" data-a="toggle" data-id="${u.id}">${u.active ? 'Switch off' : 'Switch on'}</button><button type="button" class="mini danger" data-a="del" data-id="${u.id}">Delete</button></div></td></tr>`;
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
      ${!bs.enabled ? '<p class="banner warn"><b>The ChatBot is switched off for everyone.</b> Switch it on in <button type="button" class="linkbtn" data-go="settings">Settings</button>.</p>' : ''}
      ${!ai.sharedKey ? '<p class="banner warn"><b>No shared AI key yet.</b> Customers can use the menu buttons, and typed questions work only for customers who add their own Claude key. See <button type="button" class="linkbtn" data-go="settings">Settings</button>.</p>' : ''}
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
      <td><label class="toggle" title="ChatBot on or off for this customer"><input type="checkbox" data-bon="${u.id}" ${b.off ? '' : 'checked'} aria-label="ChatBot for ${esc(u.name)}"></label></td>
      <td><input class="limin" type="number" min="0" max="1000" inputmode="numeric" data-lim="${u.id}" value="${b.limitCustom ? b.limit : ''}" placeholder="${(SETTINGS.bot || {}).dailyLimit ?? 20} (default)" aria-label="Daily AI questions for ${esc(u.name)}">${lim}</td>
      <td class="num">${b.usedToday || 0} AI${b.ownUsedToday ? ` + ${b.ownUsedToday} own` : ''}<small>${b.menuToday || 0} menu</small></td>
      <td>${b.lastUsed ? ago(b.lastUsed) : '–'}</td>
      <td><div class="acts"><button type="button" class="mini ${b.configured ? '' : 'pri'}" data-b="setup" data-id="${u.id}">${b.configured ? 'Edit setup' : 'Set up'}</button><button type="button" class="mini" data-b="chats" data-id="${u.id}">View chats</button>${b.configured ? `<button type="button" class="mini danger" data-b="reset" data-id="${u.id}">Reset keys</button>` : ''}</div></td></tr>`;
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
        <div class="mrow"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn" type="submit">${b.configured ? 'Save' : 'Connect'}</button></div></form>`,
    (m, close) => {
      $('#bs-fr', m).focus();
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
    $('#bf').onsubmit = async (e) => { e.preventDefault(); try { SETTINGS = await API.call('/admin/settings', { method: 'PATCH', body: { bot: { dailyLimit: +$('#b-lim').value, model: $('#b-model').value.trim() } } }); toast('ChatBot settings saved'); } catch (x) { toast(x.message, true); } };
    $$('[data-mod]').forEach((i) => (i.onchange = () => save({ modules: { [i.dataset.mod]: i.checked } }, i.checked ? 'Module shown to customers' : 'Module hidden', i)));
    const tm = $('#tm'); if (tm) tm.onsubmit = async (e) => { e.preventDefault(); try { await API.call('/admin/test-mail', { method: 'POST', body: { to: $('#t-to').value } }); toast('Test email sent'); } catch (x) { toast(x.message, true); } };
  }
  async function save(body, msg, input) {
    try { SETTINGS = await API.call('/admin/settings', { method: 'PATCH', body }); toast(msg); } catch (x) { input.checked = !input.checked; toast(x.message, true); }
  }

  st.get('fr-kb-admin') ? dash() : login();
})();

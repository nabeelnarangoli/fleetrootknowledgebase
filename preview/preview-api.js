/* Preview mode: a stand-in for the Netlify API that runs in the browser.
   Accounts and stats are kept in localStorage; "emails" appear in a demo inbox.
   Admin password in preview: admin123. Team members are kept in db.staff. */
(function () {
  const KEY = 'fr-kb-preview-db';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } };
  const save = (db) => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} };
  let db = load() || { users: {}, tokens: {}, settings: { allowSignup: true, modules: { fleet: true, lastmile: true, addons: true, school: false, orders: false } }, stats: {}, inbox: [] };
  if (!db.aoOn) { db.settings.modules.addons = true; db.aoOn = 1; } // Add-Ons guides added: switch them on once
  if (!db.lmdOn) { db.settings.modules.lastmile = true; db.lmdOn = 1; } // Last Mile Delivery guides added: switch them on once
  const commit = () => save(db);
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const rand = () => Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  const idOf = (e) => 'u' + Array.from(e).reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7).toString(16).padStart(8, '0') + 'a'.repeat(31);
  const now = () => new Date().toISOString();
  const pub = (u) => ({ id: u.id, name: u.name, email: u.email, company: u.company || '', phone: u.phone || '', verified: !!u.verified, active: u.active !== false, createdAt: u.createdAt, verifiedAt: u.verifiedAt || null, lastSeen: u.lastSeen || null, logins: u.logins || 0, viewed: Object.keys(u.viewed || {}).length, online: !!u.lastSeen && Date.now() - new Date(u.lastSeen) < 180000 && (u.sv || 0) === (u.lastSv || 0) });
  const res = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
  const clean = (s, n) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
  const base = location.href.replace(/[^/]*$/, '');

  function mail(to, subject, label, link) {
    db.inbox.unshift({ to, subject, label, link, at: Date.now() }); db.inbox = db.inbox.slice(0, 20); commit(); renderInbox(true);
  }
  function sendVerify(u) { const t = rand(); db.tokens[t] = { type: 'verify', uid: u.id }; mail(u.email, 'Confirm your email for the Fleetroot Knowledge Base', 'Confirm my email', `${base}help.html?pv=${t}`); }
  function sendReset(u) { const t = rand(); db.tokens[t] = { type: 'reset', uid: u.id }; mail(u.email, 'Set your Fleetroot Knowledge Base password', 'Set my password', `${base}help.html?reset=${t}`); }

  // confirmation links in preview: ?pv=token → mark verified, then behave like the real redirect
  const qs = new URLSearchParams(location.search);
  if (qs.get('pv')) {
    const t = db.tokens[qs.get('pv')]; delete db.tokens[qs.get('pv')];
    const u = t && t.type === 'verify' ? db.users[t.uid] : null;
    if (u) { u.verified = true; u.verifiedAt = u.verifiedAt || now(); }
    commit();
    history.replaceState(null, '', u ? `help.html?verified=1&email=${encodeURIComponent(u.email)}` : 'help.html?verified=invalid');
  }

  async function api(path, method, body, auth) {
    const s = db.settings;
    if (path === '/config') return res(200, { allowSignup: s.allowSignup, modules: s.modules });
    if (path === '/signup') {
      if (!s.allowSignup) return res(403, { error: 'Sign-up is closed at the moment. Contact Fleetroot support for access.' });
      const email = clean(body.email, 100).toLowerCase(), name = clean(body.name, 60);
      if (!name) return res(400, { error: 'Please enter your name.', field: 'name' });
      if (!EMAIL_RE.test(email)) return res(400, { error: 'Please enter a valid email address.', field: 'email' });
      if (String(body.password || '').length < 8) return res(400, { error: 'Use at least 8 characters for your password.', field: 'password' });
      const id = idOf(email); const old = db.users[id];
      if (old && old.verified) return res(409, { error: 'An account with this email already exists. Sign in instead, or reset your password.', field: 'email' });
      db.users[id] = { id, name, email, company: clean(body.company, 80), phone: clean(body.phone, 24), pw: body.password, verified: false, active: true, createdAt: old?.createdAt || now() };
      commit(); sendVerify(db.users[id]);
      return res(201, { ok: true, email, mailed: true });
    }
    if (path === '/resend') { const u = db.users[idOf(clean(body.email, 100).toLowerCase())]; if (u && !u.verified) sendVerify(u); return res(200, { ok: true }); }
    if (path === '/login') {
      const u = db.users[idOf(clean(body.email, 100).toLowerCase())];
      if (!u || u.pw !== body.password) return res(401, { error: 'That email or password is not right. Check them and try again.' });
      if (!u.verified) return res(403, { error: 'Please confirm your email first. Open the link we sent to ' + u.email + '.', unverified: true });
      if (u.active === false) return res(403, { error: 'This account is switched off. Contact Fleetroot support.' });
      u.lastSeen = now(); u.logins = (u.logins || 0) + 1; u.lastSv = u.sv || 0;
      u.loginLog = [{ at: now(), ip: 'preview', device: /Mobi/.test(navigator.userAgent) ? 'Phone browser' : 'Computer browser' }, ...(u.loginLog || [])].slice(0, 20); commit();
      return res(200, { token: 'user:' + u.id + ':' + (u.sv || 0), user: pub(u) });
    }
    if (path === '/forgot') { const u = db.users[idOf(clean(body.email, 100).toLowerCase())]; if (u) sendReset(u); return res(200, { ok: true }); }
    if (path === '/reset') {
      if (String(body.password || '').length < 8) return res(400, { error: 'Use at least 8 characters for your password.' });
      const t = db.tokens[body.token]; delete db.tokens[body.token];
      const u = t && t.type === 'reset' ? db.users[t.uid] : null;
      if (!u) { commit(); return res(400, { error: 'This reset link has expired or was already used. Ask for a new one.' }); }
      u.pw = body.password; u.verified = true; commit(); return res(200, { ok: true, email: u.email });
    }
    if (['/me', '/track', '/profile', '/ping'].includes(path) || path.startsWith('/bot/')) {
      const [, uid, sv] = String(auth || '').split(':'); const u = auth && auth.startsWith('user:') ? db.users[uid] : null;
      if (!u || !u.verified || u.active === false || +(sv || 0) !== (u.sv || 0)) return res(401, { error: 'Please sign in again.' });
      if (path === '/ping') { u.lastSeen = now(); commit(); return res(200, { ok: true }); }
      if (path === '/bot/apps' && method === 'GET') { const ms = { enabled: true, ...(s.mcp || {}) }; return res(200, { url: 'https://knowledgebase.fleetroot.com/mcp', enabled: ms.enabled, allowed: !u.mcpOff, configured: !!u.bot, apps: Object.values((db.mcpApps || {})[u.id] || {}) }); }
      if (path.startsWith('/bot/apps/') && method === 'DELETE') { delete ((db.mcpApps || {})[u.id] || {})[path.split('/')[3]]; commit(); return res(200, { ok: true }); }
      if (path.startsWith('/bot/')) return botUser(path, method, body, u);
      if (path === '/me') { u.lastSeen = now(); commit(); return res(200, { user: pub(u), viewed: u.viewed || {}, votes: u.votes || {} }); }
      if (path === '/profile') {
        if (body.name !== undefined) u.name = clean(body.name, 60) || u.name;
        if (body.company !== undefined) u.company = clean(body.company, 80);
        if (body.phone !== undefined) u.phone = clean(body.phone, 24);
        if (body.newPassword) { if (body.password !== u.pw) return res(400, { error: 'Your current password is not right.' }); u.pw = body.newPassword; }
        commit(); return res(200, { user: pub(u) });
      }
      const k = body.topic; db.stats[k] = db.stats[k] || { views: 0, yes: 0, no: 0 };
      if (body.event === 'view') { u.viewed = u.viewed || {}; if (!u.viewed[k]) db.stats[k].views++; u.viewed[k] = Date.now(); }
      if (body.event === 'yes' || body.event === 'no') { u.votes = u.votes || {}; if (u.votes[k] !== body.event) { db.stats[k][body.event]++; u.votes[k] = body.event; } }
      commit(); return res(200, { ok: true });
    }
    if (path === '/admin/login') {
      const em = clean(body.email, 100).toLowerCase();
      if (em) { const sm = Object.values(db.staff || {}).find((x) => x.email === em);
        if (!sm || sm.pw !== body.password) return res(401, { error: 'Wrong email or password.' });
        if (sm.active === false) return res(403, { error: 'Your admin access is switched off. Ask the main admin.' });
        sm.lastLogin = sm.lastSeen = now(); sm.logins = (sm.logins || 0) + 1; commit(); return res(200, { token: 'staff:' + sm.id + ':' + (sm.sv || 0) }); }
      return body.password === 'admin123' ? res(200, { token: 'admin' }) : res(401, { error: 'Wrong admin password. In this preview it is admin123.' });
    }
    if (path.startsWith('/admin/')) {
      let who = null;
      if (String(auth || '').startsWith('staff:')) { const [, sid, sv] = auth.split(':'); who = (db.staff || {})[sid];
        if (!who || who.active === false || +sv !== (who.sv || 0)) return res(401, { error: 'Admin login needed.' }); who.lastSeen = now(); commit(); }
      else if (auth !== 'admin') return res(401, { error: 'Admin login needed.' });
      const PK = ['cv', 'ce', 'cd', 'bv', 'be', 'gv', 'st'];
      const norm = (p = {}) => { const o = Object.fromEntries(PK.map((k) => [k, !!p[k]])); if (o.ce || o.cd) o.cv = true; if (o.be) o.bv = true; return o; };
      const perms = who ? norm(who.perms) : Object.fromEntries(PK.map((k) => [k, true]));
      const deny = () => res(403, { error: "You don't have access to this. Ask the main admin." });
      const pubS = (x) => ({ id: x.id, name: x.name, email: x.email, perms: norm(x.perms), active: x.active !== false, createdAt: x.createdAt, lastLogin: x.lastLogin || null, lastSeen: x.lastSeen || null, logins: x.logins || 0, online: !!x.lastSeen && Date.now() - new Date(x.lastSeen) < 180000 });
      if (path === '/admin/me') return res(200, { owner: !who, name: who ? who.name : 'Main admin', email: who ? who.email : '', perms });
      if (path === '/admin/me/password') {
        if (!who) return res(400, { error: 'The main admin password is set in Netlify (ADMIN_PASSWORD).' });
        if (body.password !== who.pw) return res(400, { error: 'Your current password is not right.' });
        if (String(body.newPassword || '').length < 8) return res(400, { error: 'Use at least 8 characters for your password.' });
        who.pw = body.newPassword; who.sv = (who.sv || 0) + 1; commit(); return res(200, { ok: true, token: 'staff:' + who.id + ':' + who.sv });
      }
      if (path === '/admin/team' || path.startsWith('/admin/team/')) {
        if (who) return deny(); db.staff = db.staff || {};
        if (path === '/admin/team' && method === 'GET') return res(200, { team: Object.values(db.staff).map(pubS).sort((a, b) => a.createdAt.localeCompare(b.createdAt)) });
        if (path === '/admin/team' && method === 'POST') {
          const name = clean(body.name, 60), email = clean(body.email, 100).toLowerCase();
          if (!name) return res(400, { error: 'Enter their name.' }); if (!EMAIL_RE.test(email)) return res(400, { error: 'Enter a valid email address.' });
          if (String(body.password || '').length < 8) return res(400, { error: 'Use at least 8 characters for the password.' });
          const id = 's' + idOf(email).slice(1); if (db.staff[id]) return res(409, { error: 'There is already a team member with this email.' });
          db.staff[id] = { id, name, email, pw: body.password, perms: norm(body.perms), active: true, sv: 0, logins: 0, createdAt: now() }; commit(); return res(201, { member: pubS(db.staff[id]) });
        }
        const x = db.staff[path.split('/')[3]]; if (!x) return res(404, { error: 'Team member not found.' });
        if (method === 'PATCH') {
          if (body.name !== undefined) x.name = clean(body.name, 60) || x.name; if (body.perms) x.perms = norm(body.perms);
          if (body.active !== undefined) { x.active = !!body.active; if (!x.active) x.sv = (x.sv || 0) + 1; }
          if (body.password !== undefined) { if (String(body.password).length < 8) return res(400, { error: 'Use at least 8 characters for the password.' }); x.pw = body.password; x.sv = (x.sv || 0) + 1; }
          if (body.signOut) x.sv = (x.sv || 0) + 1; commit(); return res(200, { member: pubS(x) });
        }
        if (method === 'DELETE') { delete db.staff[x.id]; commit(); return res(200, { ok: true }); }
      }
      { const um = path.match(/^\/admin\/users\/[^/]+(\/[a-z-]+)?$/); let need = null;
        if (path === '/admin/users' && method === 'GET') need = perms.cv || perms.bv ? null : 'cv';
        else if (path === '/admin/users' && method === 'POST') need = 'ce';
        else if (path === '/admin/settings' && method !== 'GET') need = 'st';
        else if (path === '/admin/test-mail') need = 'st'; else if (path === '/admin/stats') need = 'gv'; else if (path === '/admin/bot/usage') need = 'bv';
        else if (um) { const sub = um[1] || ''; const bk = ['botOff', 'botSelf', 'botLimit', 'resetBot', 'mcpOff', 'mcpLimit'], ks = Object.keys(body || {});
          if (sub === '/chats' || sub === '/chat') need = 'bv'; else if (sub === '/apps') need = method === 'GET' ? 'bv' : 'be'; else if (sub === '/logins') need = 'cv'; else if (sub === '/bot') need = 'be'; else if (sub) need = 'ce';
          else if (method === 'DELETE') need = 'cd'; else if (method === 'PATCH') { if (ks.some((k) => bk.includes(k)) && !perms.be) need = 'be'; else if (ks.some((k) => !bk.includes(k))) need = 'ce'; } }
        if (need && !perms[need]) return deny(); }
      const mailInfo = { connected: true, provider: 'Demo inbox (preview)', from: 'noreply@fleetroot.example' };
      if (path === '/admin/users' && method === 'GET') return res(200, { users: Object.values(db.users).map((u) => ({ ...pub(u), signins: (u.loginLog || []).length, lastLogin: u.loginLog?.[0]?.at || null, bot: botStatus(u), mcp: { off: !!u.mcpOff, limit: u.mcpLimit ?? null, usedToday: 0 } })).sort((a, b) => b.createdAt.localeCompare(a.createdAt)) });
      if (path === '/admin/settings') {
        if (method === 'PATCH') { if (body.allowSignup !== undefined) s.allowSignup = !!body.allowSignup; if (body.modules) Object.assign(s.modules, body.modules);
          if (body.bot) { const b = botSet(); if (body.bot.enabled !== undefined) b.enabled = !!body.bot.enabled; if (body.bot.dailyLimit !== undefined) b.dailyLimit = Math.max(0, Math.min(1000, parseInt(body.bot.dailyLimit, 10) || 0)); if (body.bot.selfSetup !== undefined) b.selfSetup = !!body.bot.selfSetup; if (body.bot.model !== undefined) b.model = clean(body.bot.model, 60) || 'claude-sonnet-5-5'; s.bot = b; }
          commit(); }
        s.mcp = { enabled: true, dailyLimit: 300, ...(s.mcp || {}) };
        if (method === 'PATCH' && body.mcp) { if (body.mcp.enabled !== undefined) s.mcp.enabled = !!body.mcp.enabled; if (body.mcp.dailyLimit !== undefined) s.mcp.dailyLimit = Math.max(0, Math.min(5000, parseInt(body.mcp.dailyLimit, 10) || 0)); commit(); }
        return res(200, { ...s, bot: botSet(), mail: mailInfo, ai: { sharedKey: true, encKey: true }, mcpUrl: 'https://knowledgebase.fleetroot.com/mcp' });
      }
      if (path === '/admin/bot/usage') return res(200, { days: db.botUsage || {} });
      const apm = path.match(/^\/admin\/users\/([^/]+)\/apps(?:\/([^/]+))?$/);
      if (apm) { if (!perms[method === 'GET' ? 'bv' : 'be']) return deny(); const list = (db.mcpApps || {})[apm[1]] || {};
        if (method === 'DELETE') { delete list[apm[2]]; commit(); return res(200, { ok: true }); } return res(200, { apps: Object.values(list) }); }
      const bm = path.match(/^\/admin\/users\/([^/]+)\/(chats|logins|bot)$/);
      if (bm) { const u = db.users[bm[1]]; if (!u) return res(404, { error: 'Customer not found.' });
        if (bm[2] === 'logins') return res(200, { logins: u.loginLog || [] });
        if (bm[2] === 'bot') return method === 'PUT' ? saveSetup(u, body) : res(405, { error: 'Not allowed.' });
        return res(200, { chats: Object.values((db.botChats || {})[u.id] || {}).sort((a, b) => (b.updated || '').localeCompare(a.updated || '')) }); }
      if (path === '/admin/stats') return res(200, { stats: db.stats });
      if (path === '/admin/test-mail') { mail(clean(body.to, 100), 'Fleetroot Knowledge Base: test email', '', ''); return res(200, { ok: true }); }
      if (path === '/admin/users' && method === 'POST') {
        const email = clean(body.email, 100).toLowerCase(); if (!EMAIL_RE.test(email)) return res(400, { error: 'Enter a valid email address.' });
        const id = idOf(email); if (db.users[id]) return res(409, { error: 'There is already an account with this email.' });
        db.users[id] = { id, name: clean(body.name, 60), email, company: clean(body.company, 80), phone: clean(body.phone, 24), pw: rand(), verified: true, verifiedAt: now(), active: true, createdAt: now() };
        commit(); sendReset(db.users[id]); return res(201, { user: pub(db.users[id]), mailed: true });
      }
      const m = path.match(/^\/admin\/users\/([^/]+)(\/send-reset|\/resend-verify)?$/);
      const u = m && db.users[m[1]];
      if (u) {
        if (m[2] === '/send-reset') { sendReset(u); return res(200, { ok: true }); }
        if (m[2] === '/resend-verify') { sendVerify(u); return res(200, { ok: true }); }
        if (method === 'PATCH') { if (body.active !== undefined) u.active = !!body.active; if (body.verified) { u.verified = true; u.verifiedAt = now(); }
          if (body.botOff !== undefined) u.botOff = !!body.botOff;
          if (body.botSelf !== undefined) { if (body.botSelf === null) delete u.botSelf; else u.botSelf = !!body.botSelf; }
          if (body.mcpOff !== undefined) u.mcpOff = !!body.mcpOff;
          if (body.mcpLimit !== undefined) { if (body.mcpLimit === null || body.mcpLimit === '') delete u.mcpLimit; else u.mcpLimit = Math.max(0, Math.min(5000, parseInt(body.mcpLimit, 10) || 0)); }
          if (body.botLimit !== undefined) { if (body.botLimit === null || body.botLimit === '') delete u.botLimit; else u.botLimit = Math.max(0, Math.min(1000, parseInt(body.botLimit, 10) || 0)); }
          if (body.resetBot) delete u.bot; if (body.signOut) u.sv = (u.sv || 0) + 1;
          commit(); return res(200, { user: pub(u) }); }
        if (method === 'DELETE') { delete db.users[u.id]; if (db.botChats) delete db.botChats[u.id]; commit(); return res(200, { ok: true }); }
      }
    }
    return res(404, { error: 'Not found.' });
  }

  /* ---------------- ChatBot (preview): the real bot code runs in the browser against a pretend Fleetroot account ---------------- */
  const TZS = ['Asia/Dubai', 'Asia/Riyadh', 'Asia/Qatar', 'Asia/Kuwait', 'Asia/Bahrain', 'Asia/Muscat', 'Asia/Kolkata', 'Africa/Cairo', 'Europe/London', 'UTC'];
  const PRODUCTS = ['fleet', 'delivery', 'commute'];
  const botSet = () => ({ enabled: true, dailyLimit: 20, model: 'claude-sonnet-5-5', selfSetup: false, ...(db.settings.bot || {}) });
  const day = () => new Date().toISOString().slice(0, 10);
  const usageOf = (u) => ((db.botUsage || {})[day()] || {})[u.id] || {};
  const selfOf = (u, bs) => (typeof u.botSelf === 'boolean' ? u.botSelf : !!bs.selfSetup);
  function botStatus(u) {
    const b = u.bot || {}, bs = botSet(), us = usageOf(u);
    return { configured: !!b.frHint, server: b.server || 'live', timezone: b.tz || 'Asia/Dubai', products: b.products || PRODUCTS, fleetrootKey: b.frHint || '', ownAi: !!b.aiHint, aiKey: b.aiHint || '', configuredAt: b.at || null, selfSetup: selfOf(u, bs), selfCustom: typeof u.botSelf === 'boolean',
      off: !!u.botOff, enabled: bs.enabled && !u.botOff, limit: u.botLimit ?? bs.dailyLimit, limitCustom: u.botLimit != null, sharedAi: true, usedToday: us.ai || 0, ownUsedToday: us.aiOwn || 0, menuToday: us.menu || 0, lastUsed: b.lastUsed || null };
  }
  const JOBS = {};
  let MODS = null;
  async function mods() {
    if (MODS) return MODS;
    const [fleetroot, service, agent, mock] = await Promise.all(['fleetroot', 'service', 'agent', 'mock-fleetroot'].map((n) => import(base + 'js/bot/' + n + '.js')));
    return (MODS = { fleetroot, service, agent, mock });
  }
  const last4 = (k) => '••••' + String(k).slice(-4);
  async function botUser(path, method, body, u) {
    const bs = botSet();
    if (path === '/bot/config' && method === 'GET') return res(200, { bot: botStatus(u), servers: ['live', 'demo'], timezones: TZS, products: PRODUCTS, globalOff: !bs.enabled });
    const SELF_OFF = 'Your ChatBot is set up by Fleetroot support. Contact support@fleetroot.com to change it.';
    if (path === '/bot/config' && method === 'PUT') {
      if (!selfOf(u, bs)) return res(403, { error: SELF_OFF });
      return saveSetup(u, body);
    }
    if (path === '/bot/config' && method === 'DELETE') { if (!selfOf(u, bs)) return res(403, { error: SELF_OFF }); delete u.bot; commit(); return res(200, { bot: botStatus(u) }); }
    return botRun(path, method, body, u, bs);
  }
  // checks and saves one customer's setup (the customer, or the admin for them)
  function saveSetup(u, body) {
    {
      const b = { ...(u.bot || {}) }; const fr = String(body.fleetrootKey || '').trim(), ai = String(body.aiKey || '').trim();
      if (!fr && !b.frHint) return res(400, { error: 'Paste your Fleetroot API key.' });
      if (fr && fr.length < 10) return res(400, { error: 'That does not look like a Fleetroot API key. Copy it again from Setting → Integrations → API Key.' });
      if (/wrong|bad|test0/i.test(fr)) return res(400, { error: 'Fleetroot did not accept this API key. Copy it again from Setting → Integrations → API Key, and check you picked the right server.' });
      if (ai && !/^sk-ant-[A-Za-z0-9_\-]{20,}$/.test(ai)) return res(400, { error: 'That does not look like a Claude API key. It starts with sk-ant-.' });
      // the preview keeps only the last 4 characters; the live site stores keys encrypted on the server
      if (fr) b.frHint = last4(fr); if (ai) b.aiHint = last4(ai); if (body.clearAiKey) delete b.aiHint;
      Object.assign(b, { server: body.server === 'demo' ? 'demo' : 'live', tz: TZS.includes(body.timezone) ? body.timezone : 'Asia/Dubai', products: (body.products || PRODUCTS).filter((p) => PRODUCTS.includes(p)), at: now() });
      u.bot = b; commit(); return res(200, { ok: true, bot: botStatus(u), check: { ok: true, vehicles: 12 } });
    }
  }
  async function botRun(path, method, body, u, bs) {
    if (path === '/bot/run' && method === 'POST') {
      if (!bs.enabled) return res(403, { error: 'The ChatBot is switched off at the moment.' });
      if (u.botOff) return res(403, { error: 'The ChatBot is switched off for your account. Contact Fleetroot support.' });
      if (!u.bot?.frHint) return res(409, { error: 'Set up the ChatBot first.', setup: true });
      const st = botStatus(u);
      if (body.kind === 'ask' && !st.ownAi) { if (st.limit <= 0) return res(403, { error: "Typed questions aren't included in your plan. Use the menu buttons, or add your own Claude API key in ChatBot settings.", needKey: true }); if (st.usedToday >= st.limit) return res(429, { error: `You've used today's ${st.limit} AI questions. The menu buttons still work, and AI questions reset tomorrow.`, needKey: true }); }
      const id = rand().slice(0, 16); const session = /^[A-Za-z0-9_-]{8,40}$/.test(body.session || '') ? body.session : rand().slice(0, 12);
      if (body.kind !== 'options') { const act = JOBS['active/' + u.id]; if (act && JOBS[act] && JOBS[act].status === 'running') return res(429, { error: 'Your previous request is still running. Please wait for it to finish, then try again.', busy: true }); JOBS['active/' + u.id] = id; }
      JOBS[id] = { status: 'running' };
      runJob(u, body, session).then((r) => (JOBS[id] = { status: 'done', result: r }), (e) => { console.error(e); JOBS[id] = { status: 'error', error: e.message || 'Something went wrong.' }; });
      return res(202, { job: id, session });
    }
    const jm = path.match(/^\/bot\/job\/(.+)$/);
    if (jm) { const j = JOBS[jm[1]]; return j ? res(200, j) : res(404, { error: 'Not found.' }); }
    return res(404, { error: 'Not found.' });
  }
  async function runJob(u, body, session) {
    const M = await mods();
    const fr = new M.fleetroot.FleetrootClient({ apiKey: 'preview', baseUrl: 'http://demoapi.fleetroot.com', timezone: u.bot.tz || 'Asia/Dubai', fetchImpl: M.mock.mockFetch });
    const saveFile = async (name, bytes) => URL.createObjectURL(new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
    let result;
    if (body.kind === 'ask') {
      const q = String(body.message || '').trim();
      const hits = M.agent.searchGuides(window.KB, q, 3, '');
      result = { reply: `**Preview:** typed questions are not sent to AI here. On the live site, Claude reads your Fleetroot account and answers this, with tables and Excel files when useful.\n\n${hits.length ? 'Guides that may help:\n' + hits.map((h) => `- [${h.title}](#${h.url.split('#')[1]}) (${h.product})`).join('\n') : 'Try the menu buttons for reports.'}`, downloads: [] };
    } else {
      result = await M.service.runRequest({ kind: body.kind, input: body, fr, saveFile, getKB: async () => window.KB, products: u.bot.products, userName: u.name });
    }
    if (body.kind !== 'options') {
      const d = day(); db.botUsage = db.botUsage || {}; const all = (db.botUsage[d] = db.botUsage[d] || {}); const us = (all[u.id] = all[u.id] || {});
      if (body.kind === 'menu') us.menu = (us.menu || 0) + 1; else if (u.bot.aiHint) us.aiOwn = (us.aiOwn || 0) + 1; else us.ai = (us.ai || 0) + 1;
      const turn = body.kind === 'ask' ? { at: now(), kind: 'ai', q: body.message, a: result.reply, own: !!u.bot.aiHint, tokens: 0 } : { at: now(), kind: 'menu', q: body.label || body.item, a: result.error || [result.title, ...(result.summary || [])].join('\n'), rows: result.row_count || 0 };
      db.botChats = db.botChats || {}; const mine = (db.botChats[u.id] = db.botChats[u.id] || {});
      const c = (mine[session] = mine[session] || { id: session, started: now(), turns: [] }); c.turns.push(turn); c.turns = c.turns.slice(-60); c.updated = turn.at;
      u.bot.lastUsed = turn.at; commit();
      const st = botStatus(u); result.ai_left = st.ownAi ? null : Math.max(0, st.limit - st.usedToday);
    }
    return result;
  }

  window.FR_PREVIEW = true;
  const realFetch = window.fetch.bind(window);
  window.fetch = async (url, opts = {}) => {
    const u = String(url);
    if (!u.startsWith('/api')) return realFetch(url, opts);
    const path = u.replace(/^\/api/, '').split('?')[0];
    let body = {}; try { body = opts.body ? JSON.parse(opts.body) : {}; } catch (e) {}
    const auth = (opts.headers?.authorization || '').replace(/^Bearer\s+/, '');
    await new Promise((r) => setTimeout(r, 180));
    return api(path, (opts.method || 'GET').toUpperCase(), body, auth);
  };

  /* demo inbox + preview ribbon */
  const css = `.pv-rib{position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:90;display:flex;gap:8px;align-items:center;flex-wrap:wrap;max-width:calc(100% - 24px)}
  .pv-rib span{background:#15151C;color:#fff;font:600 12px/1 Inter,system-ui,sans-serif;padding:8px 10px;border-radius:999px}
  .pv-rib a,.pv-rib button{background:#FFD84D;color:#15151C;border:0;font:700 12px/1 Inter,system-ui,sans-serif;padding:8px 11px;border-radius:999px;cursor:pointer;text-decoration:none}
  .pv-inbox{position:fixed;right:max(12px,env(safe-area-inset-right,0px));bottom:calc(56px + env(safe-area-inset-bottom,0px));z-index:91;width:min(380px,calc(100% - 24px));max-height:70vh;overflow:auto;background:var(--surface,#fff);color:var(--ink,#111);border:1px solid var(--line,#ddd);border-radius:14px;box-shadow:0 20px 50px -15px rgba(0,0,0,.45);padding:14px;display:grid;gap:10px;font:14px/1.45 Inter,system-ui,sans-serif}
  .pv-inbox h3{margin:0;font:700 16px 'Space Grotesk',Inter,sans-serif}.pv-inbox .m{border:1px solid var(--line,#ddd);border-radius:10px;padding:10px;display:grid;gap:6px}
  .pv-inbox .m small{color:var(--muted,#666)}.pv-inbox .m a{justify-self:start;background:#4C30FF;color:#fff;text-decoration:none;font-weight:600;padding:8px 12px;border-radius:9px}
  .pv-inbox .x{justify-self:end;background:none;border:0;color:var(--muted,#666);cursor:pointer;font-size:13px}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function renderInbox(open) {
    let box = document.querySelector('.pv-inbox');
    const n = db.inbox.length;
    const badge = document.querySelector('.pv-inbtn'); if (badge) badge.textContent = `Demo inbox (${n})`;
    if (!open) { box && box.remove(); return; }
    if (!box) { box = document.createElement('div'); box.className = 'pv-inbox'; document.body.appendChild(box); }
    box.innerHTML = `<h3>Demo inbox</h3><small style="color:var(--muted,#666)">In the live site these go to the customer's real email.</small>${n ? db.inbox.map((m) => `<div class="m"><b>${m.subject}</b><small>To ${m.to} · ${new Date(m.at).toLocaleTimeString()}</small>${m.link ? `<a href="${m.link}">${m.label}</a>` : ''}</div>`).join('') : '<p>No emails yet. Create an account to get a confirmation email here.</p>'}<button type="button" class="x">Close</button>`;
    box.querySelector('.x').onclick = () => renderInbox(false);
  }
  function ribbon() {
    const r = document.createElement('div'); r.className = 'pv-rib';
    r.innerHTML = `<span>Preview</span><a href="./">Website</a><a href="help.html">Help centre</a><a href="admin.html">Admin (admin123)</a><button type="button" class="pv-inbtn">Demo inbox (${db.inbox.length})</button>`;
    document.body.appendChild(r);
    r.querySelector('.pv-inbtn').onclick = () => renderInbox(!document.querySelector('.pv-inbox'));
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', ribbon) : ribbon();
})();

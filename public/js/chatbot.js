/* =====================================================================
   Fleetroot ChatBot — chat panel inside the Knowledge Base (/help)
   Setup with the customer's own Fleetroot API key, then:
   free menu buttons (no AI cost) + an "Ask AI" button for anything else.
   Requests run as background jobs; the panel polls until the answer is ready.
   ===================================================================== */
(function () {
  let API, ME, toast; let opts = null, optsErr = '', flow = {}, session = null, CFG = null, busy = false, booted = false;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const newSession = () => (crypto.getRandomValues ? Array.from(crypto.getRandomValues(new Uint8Array(9)), (b) => 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_'[b & 63]).join('') : String(Date.now()));
  const ICON = {
    bot: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="7" width="16" height="12" rx="4"/><path d="M12 7V4M9 13h.01M15 13h.01M9.5 16h5"/></svg>',
    gear: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  };

  /* ---------- tiny markdown for AI answers: bold, links, lists, tables, headings ---------- */
  function inline(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/|#)[^)\s]+)\)/g, (m, t, u) => { const local = u.startsWith('/help#') || u.startsWith('#') || u.startsWith(location.origin + '/help#'); if (local) u = '#' + u.split('#')[1]; return `<a href="${u.replace(/"/g, '%22')}" ${local ? '' : 'target="_blank" rel="noopener"'}>${t}</a>`; });
  }
  function md(text) {
    const lines = String(text || '').split('\n'); let html = '', i = 0;
    while (i < lines.length) {
      const l = lines[i];
      if (/^\s*\|.*\|\s*$/.test(l) && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i + 1] || '')) {
        const row = (x) => x.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
        const head = row(l); i += 2; const body = [];
        while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) body.push(row(lines[i++]));
        html += `<div class="cb-tw"><table><thead><tr>${head.map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
        continue;
      }
      if (/^\s*[-*] /.test(l)) { let li = ''; while (i < lines.length && /^\s*[-*] /.test(lines[i])) li += `<li>${inline(lines[i++].replace(/^\s*[-*] /, ''))}</li>`; html += `<ul>${li}</ul>`; continue; }
      if (/^\s*\d+[.)] /.test(l)) { let li = ''; while (i < lines.length && /^\s*\d+[.)] /.test(lines[i])) li += `<li>${inline(lines[i++].replace(/^\s*\d+[.)] /, ''))}</li>`; html += `<ol>${li}</ol>`; continue; }
      const h = l.match(/^#{1,4} (.*)/); if (h) { html += `<p><b>${inline(h[1])}</b></p>`; i++; continue; }
      if (l.trim()) html += `<p>${inline(l)}</p>`;
      i++;
    }
    return html;
  }

  /* ---------- panel ---------- */
  function mount(o) {
    API = o.api; ME = o.me; toast = o.toast;
    if (!$('#cb-fab')) {
      const fab = el('button', 'cb-fab'); fab.id = 'cb-fab'; fab.type = 'button'; fab.setAttribute('aria-label', 'Open Fleetroot ChatBot');
      fab.innerHTML = `${ICON.bot}<span>ChatBot</span>`; fab.onclick = () => open(); document.body.appendChild(fab);
      const p = el('aside', 'cb-panel'); p.id = 'cb-panel'; p.hidden = true; p.setAttribute('aria-label', 'Fleetroot ChatBot');
      p.innerHTML = `<header class="cb-head"><span class="cb-logo">${ICON.bot}</span><div><b>Fleetroot ChatBot</b><small id="cb-sub">Your fleet data and how-to answers</small></div>
        <button type="button" class="cb-ib" id="cb-new" title="New chat" aria-label="New chat">${ICON.plus}</button>
        <button type="button" class="cb-ib" id="cb-set" title="ChatBot settings" aria-label="ChatBot settings">${ICON.gear}</button>
        <button type="button" class="cb-ib" id="cb-x" title="Close" aria-label="Close">${ICON.x}</button></header>
        <div class="cb-log" id="cb-log" aria-live="polite"></div>
        <form class="cb-form" id="cb-form" hidden><button type="button" class="cb-menu" id="cb-tomenu">Menu</button>
        <textarea id="cb-in" rows="1" placeholder="Type your question" aria-label="Your question" maxlength="2000"></textarea><button class="cb-send" id="cb-send" type="submit">Send</button></form>`;
      document.body.appendChild(p);
      $('#cb-log').addEventListener('click', (e) => { if (e.target.closest('a[href^="#"]') && innerWidth < 760) close(); });
      $('#cb-x').onclick = close; $('#cb-set').onclick = () => settings(); $('#cb-new').onclick = () => { session = null; home(); };
      $('#cb-tomenu').onclick = () => { add('user', 'Menu'); homeInline(); };
      $('#cb-form').onsubmit = (e) => { e.preventDefault(); askAI($('#cb-in').value); };
      $('#cb-in').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); askAI($('#cb-in').value); } });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#cb-panel').hidden) close(); });
    }
  }
  function unmount() { $('#cb-fab')?.remove(); $('#cb-panel')?.remove(); opts = null; CFG = null; booted = false; session = null; }
  async function open(view) {
    $('#cb-panel').hidden = false; document.body.classList.add('cb-open'); $('#cb-fab').hidden = true;
    if (view === 'settings') return settings();
    if (!booted) { booted = true; await home(); }
  }
  function close() { $('#cb-panel').hidden = true; document.body.classList.remove('cb-open'); $('#cb-fab').hidden = false; }
  const log = () => $('#cb-log');
  function scroll() { const l = log(); l.scrollTop = l.scrollHeight; }
  function add(role, text, cls) {
    const m = el('div', `cb-msg ${role}${cls ? ' ' + cls : ''}`);
    if (role === 'bot') m.innerHTML = md(text); else m.textContent = text;
    log().appendChild(m); scroll(); return m;
  }
  const box = () => { const b = el('div', 'cb-msg bot'); log().appendChild(b); return b; };
  const working = (t) => { const w = add('bot', '', 'cb-working'); w.innerHTML = `<span class="cb-dots"><i></i><i></i><i></i></span>${esc(t)}`; return w; };

  /* ---------- jobs ---------- */
  async function job(body) {
    const start = await API.call('/bot/run', { method: 'POST', body: { ...body, session } });
    session = start.session;
    const t0 = Date.now(); let wait = 700;
    while (Date.now() - t0 < 15 * 60_000) {
      await new Promise((r) => setTimeout(r, wait)); wait = Math.min(2500, wait + 300);
      const j = await API.call('/bot/job/' + start.job);
      if (j.status === 'done') return j.result;
      if (j.status === 'error') throw new Error(j.error || 'Something went wrong.');
    }
    throw new Error('That took too long. Try a shorter period.');
  }

  /* ---------- setup ---------- */
  async function loadCfg() { CFG = await API.call('/bot/config'); return CFG; }
  async function home() {
    flow = {}; exitAI(); log().innerHTML = '';
    try { await loadCfg(); } catch (x) { add('bot', x.message, 'cb-notice'); return; }
    const b = CFG.bot;
    $('#cb-sub').textContent = b.configured ? `${b.server === 'demo' ? 'Demo server' : 'Live account'} · key ${b.fleetrootKey}` : 'Not set up yet';
    if (CFG.globalOff) return add('bot', 'The ChatBot is switched off at the moment. Please try again later.', 'cb-notice');
    if (b.off) return add('bot', 'The ChatBot is switched off for your account. Contact Fleetroot support at support@fleetroot.com.', 'cb-notice');
    if (!b.configured) return settings(true);
    if (window.FR_PREVIEW) add('bot', '**Preview only:** these answers use a pretend sample account, not the API key you entered. Your own account data appears on the live site.', 'cb-notice');
    const hello = box(); hello.appendChild(el('p', '', `Hi ${(ME.name || '').split(/\s+/)[0]}, what would you like to see?`));
    if (!opts) {
      const w = working('Loading your account…');
      try { opts = await job({ kind: 'options' }); optsErr = ''; } catch (x) { optsErr = x.message; opts = null; }
      w.remove();
    }
    if (!opts) { hello.appendChild(el('p', 'cb-notice', 'Could not load your account: ' + optsErr)); hello.appendChild(retryRow()); return; }
    buildMenu(hello);
  }
  function retryRow() { const r = el('div', 'cb-acts'); const b = el('button', '', 'Try again'); b.type = 'button'; b.onclick = () => { opts = null; home(); }; const s = el('button', '', 'ChatBot settings'); s.type = 'button'; s.onclick = () => settings(); r.append(b, s); return r; }

  function settings(first) {
    exitAI(); log().innerHTML = '';
    const b = CFG?.bot || {}; const tzs = CFG?.timezones || ['Asia/Dubai'];
    const p = box(); p.classList.add('cb-setup');
    p.innerHTML = `<h3>${first ? 'Set up your ChatBot' : 'ChatBot settings'}</h3>
      <p class="cb-muted">${first ? 'Connect the ChatBot to your Fleetroot account once. It then answers questions about your vehicles, deliveries and school transport, and builds reports.' : 'Your keys are stored encrypted and are never shown again.'}</p>
      <form id="cb-sf" novalidate>
        <label class="cb-f"><span>Fleetroot API key <em>${b.configured ? `saved ${esc(b.fleetrootKey)}. Leave empty to keep it` : 'required'}</em></span>
          <input id="cb-frk" type="password" autocomplete="off" spellcheck="false" placeholder="${b.configured ? 'Paste a new key to replace it' : 'Paste your API key'}"></label>
        <p class="cb-hint">Find it in Fleetroot: gear icon → <b>Setting</b> → <b>Integrations</b> → <b>API Key</b> → <b>Copy</b>. <a href="#lmd-set-integrations">See the guide</a>.</p>
        <div class="cb-row"><label class="cb-f"><span>Server</span><select id="cb-srv"><option value="live" ${b.server !== 'demo' ? 'selected' : ''}>Live account</option><option value="demo" ${b.server === 'demo' ? 'selected' : ''}>Demo account</option></select></label>
        <label class="cb-f"><span>Time zone</span><select id="cb-tz">${tzs.map((t) => `<option ${t === (b.timezone || 'Asia/Dubai') ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label></div>
        <fieldset class="cb-prods"><legend>Products you use</legend>${[['fleet', 'Fleet Management'], ['delivery', 'Last Mile Delivery'], ['commute', 'School Commute']].map(([k, t]) => `<label><input type="checkbox" value="${k}" ${(b.products || ['fleet', 'delivery', 'commute']).includes(k) ? 'checked' : ''}> ${t}</label>`).join('')}</fieldset>
        <details class="cb-ai" ${b.ownAi ? 'open' : ''}><summary>Your own Claude API key <em>optional</em></summary>
          <p class="cb-hint">${b.sharedAi ? `Fleetroot includes <b>${b.limit}</b> AI questions a day. Add your own Claude key to ask more; your questions are then billed to your Claude account.` : 'AI questions need a Claude API key from <b>console.anthropic.com</b>. The menu buttons work without one.'}</p>
          <label class="cb-f"><span>Claude API key ${b.ownAi ? `<em>saved ${esc(b.aiKey)}</em>` : ''}</span><input id="cb-aik" type="password" autocomplete="off" spellcheck="false" placeholder="sk-ant-…"></label>
          ${b.ownAi ? '<label class="cb-check"><input type="checkbox" id="cb-aiclr"> Remove my Claude key</label>' : ''}</details>
        <p class="cb-err" role="alert"></p>
        <div class="cb-acts"><button class="cb-primary" type="submit">${b.configured ? 'Save' : 'Connect'}</button>${b.configured ? '<button type="button" id="cb-cancel">Back to chat</button><button type="button" id="cb-forget" class="cb-danger">Disconnect</button>' : ''}</div>
      </form>`;
    scroll();
    if (!b.configured) $('#cb-frk', p).focus();
    const c = $('#cb-cancel', p); if (c) c.onclick = () => home();
    const f = $('#cb-forget', p); if (f) f.onclick = async () => { if (!confirm('Disconnect the ChatBot from your Fleetroot account? Your saved keys are deleted.')) return; try { await API.call('/bot/config', { method: 'DELETE' }); opts = null; toast('ChatBot disconnected'); home(); } catch (x) { toast(x.message, true); } };
    $('#cb-sf', p).onsubmit = async (e) => {
      e.preventDefault(); const btn = $('.cb-primary', p); const err = $('.cb-err', p); err.textContent = '';
      const body = { fleetrootKey: $('#cb-frk', p).value.trim(), server: $('#cb-srv', p).value, timezone: $('#cb-tz', p).value,
        products: [...p.querySelectorAll('.cb-prods input:checked')].map((i) => i.value), aiKey: $('#cb-aik', p).value.trim(), clearAiKey: !!$('#cb-aiclr', p)?.checked };
      if (!body.products.length) { err.textContent = 'Pick at least one product.'; return; }
      btn.disabled = true; btn.textContent = 'Checking your key…';
      try { const d = await API.call('/bot/config', { method: 'PUT', body }); CFG.bot = d.bot; opts = null; toast(d.check?.vehicles != null ? `Connected. ${d.check.vehicles} vehicle(s) found.` : 'Saved'); home(); }
      catch (x) { err.textContent = x.message; btn.disabled = false; btn.textContent = b.configured ? 'Save' : 'Connect'; }
    };
  }

  /* ---------- menu (no AI) ---------- */
  function choices(holder, items, onPick) {
    const row = el('div', 'cb-opts');
    items.forEach((it) => {
      const b = el('button', '', it.label); b.type = 'button';
      b.onclick = () => { if (row.classList.contains('done') || busy) return; row.classList.add('done'); b.classList.add('picked'); row.querySelectorAll('button').forEach((x) => (x.disabled = true)); onPick(it); };
      row.appendChild(b);
    });
    holder.appendChild(row); scroll(); return row;
  }
  function aiLeft() {
    const b = CFG.bot;
    if (b.ownAi) return 'Uses your own Claude key.';
    if (!b.sharedAi) return 'Needs a Claude API key (add it in settings).';
    if (b.limit <= 0) return 'Not in your plan. Add your own Claude key in settings.';
    const n = Math.max(0, b.limit - b.usedToday); return n > 0 ? `For anything not in the menu. ${n} left today.` : "Today's AI questions are used up.";
  }
  function buildMenu(holder) {
    const menu = el('div', 'cb-grid');
    const groups = opts.groups || [];
    const catBtn = (c) => { const b = el('button', '', c.label); b.type = 'button'; b.onclick = () => pickCategory(c); menu.appendChild(b); };
    if (groups.length > 1) groups.forEach((g) => { const b = el('button', 'cb-wide'); b.type = 'button'; b.append(g.label, el('small', '', g.desc)); b.onclick = () => pickGroup(g); menu.appendChild(b); });
    else opts.catalog.forEach(catBtn);
    const h = el('button', 'cb-wide cb-help'); h.type = 'button'; h.append('How do I…? (guides)', el('small', '', 'Find the step-by-step guide for any task. Free.'));
    h.onclick = () => { add('user', 'How do I…?'); guideSearch(); }; menu.appendChild(h);
    const ai = el('button', 'cb-wide cb-aibtn'); ai.type = 'button'; ai.append('Ask AI a question', el('small', '', aiLeft()));
    ai.onclick = () => enterAI(); menu.appendChild(ai);
    holder.appendChild(menu); scroll();
  }
  function homeInline() { flow = {}; exitAI(); const b = box(); b.appendChild(el('p', '', 'What would you like to see?')); buildMenu(b); }
  function pickGroup(g) {
    add('user', g.label); const b = box(); b.appendChild(el('p', '', `${g.label}: which area?`));
    const menu = el('div', 'cb-grid');
    opts.catalog.filter((c) => c.group === g.id).forEach((c) => { const x = el('button', '', c.label); x.type = 'button'; x.onclick = () => pickCategory(c); menu.appendChild(x); });
    b.appendChild(menu); scroll();
  }
  function pickCategory(c) {
    flow = { category: c }; add('user', c.label);
    const b = box(); b.appendChild(el('p', '', c.id === 'live' ? 'Which vehicles?' : 'Which one?'));
    choices(b, c.items, (it) => { flow.item = it; add('user', it.label); next(); });
  }
  const needs = () => flow.item.needs || flow.category.needs;
  function next() {
    const n = needs();
    if (n.includes('vehicle') && flow.vehicle === undefined) return askName('vehicle', opts.vehicles, 'All vehicles');
    if (n.includes('vehicle1') && flow.vehicle === undefined) return askName('vehicle', opts.vehicles, null);
    if (n.includes('driver') && flow.driver === undefined) return askName('driver', opts.drivers, 'All drivers');
    if (n.includes('driver1') && flow.driver === undefined) return askName('driver', opts.drivers, null);
    if (n.includes('student1') && flow.student === undefined) return askName('student', opts.students || [], null);
    if (n.includes('school1') && flow.school === undefined) return askName('school', opts.schools || [], null);
    if (n.includes('period') && !flow.period) return askPeriod();
    runMenu();
  }
  function askName(kind, names, allLabel) {
    const Q = { vehicle: 'For which vehicle?', driver: 'For which driver?', student: 'Which student?', school: 'Which school?' };
    const HINT = { vehicle: 'plate number', driver: 'driver name', student: 'student name or number', school: 'school name' };
    const b = box(); b.appendChild(el('p', '', Q[kind]));
    const row = allLabel ? choices(b, [{ label: allLabel }], () => { flow[kind] = null; add('user', allLabel); next(); }) : el('div');
    if (!names.length) { if (!allLabel) b.appendChild(el('p', 'cb-notice', `No ${kind}s found on this account.`)); return; }
    const pick = el('div', 'cb-pick'); const id = 'cbl-' + kind + Date.now();
    const inp = el('input'); inp.setAttribute('list', id); inp.placeholder = (allLabel ? 'Or type a ' : 'Type a ') + HINT[kind]; inp.setAttribute('aria-label', inp.placeholder);
    const dl = el('datalist'); dl.id = id; names.forEach((n) => { const o = el('option'); o.value = n; dl.appendChild(o); });
    const go = el('button', 'cb-primary', 'OK'); go.type = 'button';
    const submit = () => { const v = inp.value.trim(); if (!v) return inp.focus(); row.classList?.add('done'); row.querySelectorAll?.('button').forEach((x) => (x.disabled = true)); inp.disabled = go.disabled = true; flow[kind] = v; add('user', v); next(); };
    go.onclick = submit; inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    pick.append(inp, dl, go); b.appendChild(pick); scroll(); if (!allLabel) inp.focus();
  }
  function askPeriod() {
    const b = box(); b.appendChild(el('p', '', 'For which period?'));
    const allowed = flow.item.periods;
    choices(b, allowed ? opts.periods.filter((p) => allowed.includes(p.id)) : opts.periods, (p) => {
      if (p.id !== 'custom') { flow.period = p.id; add('user', p.label); return runMenu(); }
      const row = el('div', 'cb-pick'); const today = new Date().toISOString().slice(0, 10);
      const f = el('input'); f.type = 'date'; f.max = today; f.setAttribute('aria-label', 'From date');
      const t = el('input'); t.type = 'date'; t.max = today; t.setAttribute('aria-label', 'To date');
      const go = el('button', 'cb-primary', 'OK'); go.type = 'button';
      go.onclick = () => { if (!f.value || !t.value) return; f.disabled = t.disabled = go.disabled = true; Object.assign(flow, { period: 'custom', from_date: f.value, to_date: t.value }); add('user', `${f.value} to ${t.value}`); runMenu(); };
      row.append(f, t, go); b.appendChild(row); scroll(); f.focus();
    });
  }
  async function runMenu() {
    busy = true; const w = working('Getting your data…');
    const body = { kind: 'menu', category: flow.category.id, item: flow.item.id, vehicle: flow.vehicle || null, driver: flow.driver || null, period: flow.period || null,
      from_date: flow.from_date || null, to_date: flow.to_date || null, student: flow.student || null, school: flow.school || null,
      label: [flow.item.label, flow.vehicle, flow.driver, flow.student, flow.school, flow.period].filter(Boolean).join(' · ') };
    let d;
    try { d = await job(body); } catch (x) { w.remove(); busy = false; add('bot', x.message, 'cb-notice'); return after(); }
    w.remove(); busy = false;
    if (d.error) { add('bot', d.error, 'cb-notice'); return after(); }
    result(d);
  }
  function result(d) {
    const b = box(); b.classList.add('cb-result');
    b.appendChild(el('h4', '', d.title));
    const ul = el('ul'); (d.summary || []).forEach((s) => ul.appendChild(el('li', '', s))); b.appendChild(ul);
    if (d.rows?.length) {
      const wrap = el('div', 'cb-tw'); const t = el('table'); const tr = el('tr');
      d.columns.forEach((c) => tr.appendChild(el('th', '', c))); const th = el('thead'); th.appendChild(tr); t.appendChild(th);
      const tb = el('tbody'); d.rows.forEach((r) => { const x = el('tr'); r.forEach((v) => x.appendChild(el('td', '', v))); tb.appendChild(x); }); t.appendChild(tb);
      wrap.appendChild(t); b.appendChild(wrap);
      if (d.row_count > d.rows.length) b.appendChild(el('p', 'cb-more', `Showing ${d.rows.length} of ${d.row_count.toLocaleString()} rows. Download Excel for all.`));
    }
    const acts = el('div', 'cb-acts');
    if (d.link) {
      const a = el('a', 'cb-primary', d.link.label); a.href = d.link.url; a.target = '_blank'; a.rel = 'noopener'; acts.appendChild(a);
      if (d.link.copy) { const c = el('button', '', 'Copy link'); c.type = 'button'; c.onclick = async () => { try { await navigator.clipboard.writeText(d.link.url); c.textContent = 'Copied'; } catch (e) { c.textContent = d.link.url; } }; acts.appendChild(c); }
    }
    if (d.download_url) { const a = el('a', d.link ? '' : 'cb-primary', 'Download Excel'); a.href = d.download_url; if (d.download_url.startsWith('blob:')) a.download = (d.title || 'report').replace(/[^\w\- ,()]/g, '').slice(0, 80) + '.xlsx'; else { a.target = '_blank'; a.rel = 'noopener'; } acts.appendChild(a); }
    b.appendChild(acts); after(acts);
  }
  function after(acts) {
    const holder = acts || (() => { const b = box(); const a = el('div', 'cb-acts'); b.appendChild(a); return a; })();
    if (flow.category && flow.item && needs().includes('period')) {
      const again = el('button', '', 'Change period'); again.type = 'button';
      again.onclick = () => { flow.period = null; delete flow.from_date; delete flow.to_date; add('user', 'Change period'); askPeriod(); }; holder.appendChild(again);
    }
    const h = el('button', '', 'New request'); h.type = 'button'; h.onclick = () => { add('user', 'New request'); homeInline(); }; holder.appendChild(h); scroll();
  }

  /* ---------- guides (free, uses the Knowledge Base search) ---------- */
  function guideSearch() {
    const b = box(); b.appendChild(el('p', '', 'What do you want to do? For example: create a task, add a driver, fuel report.'));
    const row = el('div', 'cb-pick'); const inp = el('input'); inp.placeholder = 'Type what you want to do'; inp.setAttribute('aria-label', inp.placeholder);
    const go = el('button', 'cb-primary', 'Find'); go.type = 'button'; row.append(inp, go); b.appendChild(row); scroll(); inp.focus();
    const find = () => {
      const q = inp.value.trim(); if (!q) return inp.focus();
      inp.disabled = go.disabled = true; add('user', q);
      const hits = (window.FRsearch ? window.FRsearch(q) : []).slice(0, 5);
      const r = box();
      if (!hits.length) r.innerHTML = '<p>I could not find a guide for that. Try other words, or ask AI.</p>';
      else { r.appendChild(el('p', '', hits.length === 1 ? 'This guide shows how:' : 'These guides show how:')); const ul = el('ul', 'cb-guides'); hits.forEach((t) => { const li = el('li'); li.innerHTML = `<a href="#${esc(t.id)}">${esc(t.t.en)}</a>${t.demo ? ' <span class="cb-chip">Watch</span>' : ''}<small>${esc(t.sum.en.replace(/\*\*/g, ''))}</small>`; ul.appendChild(li); }); r.appendChild(ul); }
      const a = el('div', 'cb-acts'); const again = el('button', '', 'Find another guide'); again.type = 'button'; again.onclick = () => { add('user', 'Find another guide'); guideSearch(); };
      const h = el('button', '', 'New request'); h.type = 'button'; h.onclick = () => { add('user', 'New request'); homeInline(); }; a.append(again, h); r.appendChild(a); scroll();
    };
    go.onclick = find; inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); find(); } });
  }

  /* ---------- AI (typed questions) ---------- */
  function enterAI() {
    add('user', 'Ask AI a question');
    const b = CFG.bot; const left = b.ownAi ? Infinity : b.sharedAi && b.limit > 0 ? b.limit - b.usedToday : 0;
    if (left <= 0) {
      const m = add('bot', !b.sharedAi && !b.ownAi ? 'AI questions need a Claude API key. Add your own key in ChatBot settings. The menu buttons stay free.' : b.limit <= 0 ? "Typed questions aren't included in your plan. You can add your own Claude API key in ChatBot settings." : "You've used today's AI questions. The menu still works, and AI questions reset tomorrow. You can also add your own Claude key in ChatBot settings.", 'cb-notice');
      const a = el('div', 'cb-acts'); const s = el('button', '', 'ChatBot settings'); s.type = 'button'; s.onclick = () => settings(); const h = el('button', '', 'Menu'); h.type = 'button'; h.onclick = () => homeInline(); a.append(s, h); m.appendChild(a); return;
    }
    add('bot', `Type your question below. ${b.ownAi ? 'It is answered using your own Claude key.' : `Each question uses 1 of today's AI questions (**${left}** left).`} For standard reports, the menu is free and faster.\n\nExamples: “Which vehicles overspeeded yesterday?” · “Top 5 drivers by km this month as Excel” · “How do I bulk import tasks?”`);
    $('#cb-form').hidden = false; $('#cb-in').disabled = false; $('#cb-send').disabled = false; $('#cb-in').focus(); scroll();
  }
  function exitAI() { const f = $('#cb-form'); if (f) { f.hidden = true; $('#cb-in').value = ''; } }
  async function askAI(text) {
    text = String(text || '').trim(); if (!text || busy || $('#cb-form').hidden) return;
    busy = true; add('user', text); $('#cb-in').value = ''; $('#cb-send').disabled = true;
    const w = working('Checking your account…');
    try {
      const d = await job({ kind: 'ask', message: text });
      w.remove(); const m = add('bot', d.error || d.reply || 'No answer returned.', d.error ? 'cb-notice' : '');
      const files = (d.downloads || []).filter((u) => !m.querySelector(`a[href="${CSS.escape(u)}"]`));
      if (files.length) { const a = el('div', 'cb-acts'); files.forEach((u, i) => { const x = el('a', 'cb-primary', files.length > 1 ? `Download Excel ${i + 1}` : 'Download Excel'); x.href = u; if (u.startsWith('blob:')) x.download = 'fleetroot-report.xlsx'; else { x.target = '_blank'; x.rel = 'noopener'; } a.appendChild(x); }); m.appendChild(a); scroll(); }
      if (typeof d.ai_left === 'number' && CFG.bot) { CFG.bot.usedToday = CFG.bot.limit - d.ai_left; $('#cb-in').placeholder = d.ai_left > 0 ? `Ask another (${d.ai_left} left)` : 'No AI questions left today'; if (d.ai_left <= 0) $('#cb-in').disabled = true; }
    } catch (x) {
      w.remove(); const m = add('bot', x.message, 'cb-notice');
      if (x.data?.needKey) { const a = el('div', 'cb-acts'); const s = el('button', '', 'ChatBot settings'); s.type = 'button'; s.onclick = () => settings(); a.appendChild(s); m.appendChild(a); }
    } finally { busy = false; $('#cb-send').disabled = $('#cb-in').disabled; if (!$('#cb-in').disabled) $('#cb-in').focus(); }
  }

  window.FRBot = { mount, unmount, open, close };
})();

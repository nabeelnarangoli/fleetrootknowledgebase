// Fleetroot connector for Claude and ChatGPT (Model Context Protocol, Streamable HTTP, stateless).
// Customers add https://<site>/mcp as a connector, sign in with their Knowledge Base account (OAuth 2.1 + PKCE),
// and the AI app can then read their Fleetroot data through the same read-only tools as the ChatBot.
// Fleetroot calls run in a Background Function (mcp-worker), so slow reports never hit the 10-second limit:
// the tool call waits a few seconds and, if the report is still running, returns a job id for get_pending_result.
import crypto from 'node:crypto';
import { FleetrootClient, FleetrootError, SERVERS } from './bot/fleetroot.mjs';
import { TOOLS, ToolRunner } from './bot/tools.mjs';
import { DatasetStore } from './bot/datasets.mjs';
import { searchGuides } from './bot/agent.mjs';
import { encKeyOf, decrypt, dayIn, PRODUCTS, loadKB } from './bot-server.mjs';

export const MCP_DEFAULTS = { enabled: true, dailyLimit: 300 };
const PROTOCOLS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const ACCESS_TTL = 3600_000, REFRESH_TTL = 60 * 864e5, CODE_TTL = 5 * 60_000, DATA_TTL = 3 * 3600_000, FILE_TTL = 24 * 3600_000;
const WAIT_MS = 7000; // a synchronous Netlify Function has 10 seconds
const MAX_TEXT = 60_000;

const sha = (s) => crypto.createHash('sha256').update(String(s)).digest('hex');
const b64u = (b) => Buffer.from(b).toString('base64url');
const hmac = (secret, s) => crypto.createHmac('sha256', secret).update(String(s)).digest('base64url');
const rid = (n = 18) => crypto.randomBytes(n).toString('base64url');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type, mcp-protocol-version, mcp-session-id', 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-expose-headers': 'www-authenticate, mcp-session-id' };
const json = (status, body, extra = {}) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...CORS, ...extra } });

export function secretOf(e) {
  const admin = e.ADMIN_PASSWORD || '';
  return e.SESSION_SECRET || (admin ? sha('fr-session:' + admin) : '');
}
function sign(payload, secret) { const body = b64u(JSON.stringify(payload)); return `${body}.${hmac(secret, body)}`; }
function verify(token, secret) {
  if (!token || !token.includes('.')) return null;
  const [body, mac] = token.split('.'); const want = hmac(secret, body);
  if (!mac || mac.length !== want.length || !crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(want))) return null;
  try { const p = JSON.parse(Buffer.from(body, 'base64url').toString()); return p.exp > Date.now() ? p : null; } catch { return null; }
}

/* ---------------- which tools each customer gets ---------------- */
const FLEET = ['list_vehicles', 'get_vehicle', 'get_vehicle_location_history', 'get_vehicle_report', 'get_alerts', 'list_groups', 'list_geofences', 'list_pois'];
const DRIVERS = ['list_drivers', 'get_driver_location', 'get_driver_location_history', 'get_driver_report'];
const DELIVERY = ['get_tasks', 'get_tasks_by_driver', 'get_orders', 'get_delivery_report'];
const COMMUTE = ['list_schools', 'list_students', 'get_student_transport', 'list_routes', 'get_school_trips', 'get_boarding_events', 'get_parent_requests'];
const ALWAYS = ['search_help', 'analyze_dataset', 'export_excel'];
const LOCAL = new Set(['get_account_info', 'get_pending_result', 'search_help', 'analyze_dataset', 'export_excel']);
const TITLES = { list_vehicles: 'List vehicles', get_vehicle: 'Vehicle details', get_vehicle_location_history: 'Vehicle route history', get_vehicle_report: 'Vehicle report', get_alerts: 'Alerts', list_groups: 'Groups', list_geofences: 'Geofences', list_pois: 'POIs',
  list_drivers: 'List drivers', get_driver_location: 'Driver location', get_driver_location_history: 'Driver location history', get_driver_report: 'Driver report', get_tasks: 'Delivery tasks', get_tasks_by_driver: "A driver's tasks", get_orders: 'Orders', get_delivery_report: 'Delivery report',
  list_schools: 'Schools', list_students: 'Students', get_student_transport: "A student's transport", list_routes: 'School routes', get_school_trips: 'School trips', get_boarding_events: 'Boarding events', get_parent_requests: 'Parent requests',
  search_help: 'Search the Knowledge Base', analyze_dataset: 'Analyse a dataset', export_excel: 'Export to Excel', get_account_info: 'Account and current time', get_pending_result: 'Get a pending result' };

export function toolsFor(products = PRODUCTS) {
  const names = new Set(ALWAYS);
  if (products.includes('fleet')) FLEET.forEach((n) => names.add(n));
  if (products.includes('fleet') || products.includes('delivery')) DRIVERS.forEach((n) => names.add(n));
  if (products.includes('delivery')) DELIVERY.forEach((n) => names.add(n));
  if (products.includes('commute')) COMMUTE.forEach((n) => names.add(n));
  const extra = [
    { name: 'get_account_info', description: "The customer's Fleetroot account: company, products, time zone and the current fleet local date and time. Call this first whenever the question mentions a date or period (today, yesterday, last week), and use the fleet local time for from_date and to_date.", input_schema: { type: 'object', properties: {} } },
    { name: 'get_pending_result', description: 'Some reports take longer than a few seconds. When a tool answers with status "pending" and a job_id, call this with that job_id to collect the result (call it again if it is still pending).', input_schema: { type: 'object', properties: { job_id: { type: 'string' } }, required: ['job_id'] } },
  ];
  return [...extra, ...TOOLS.filter((t) => names.has(t.name))].map((t) => ({
    name: t.name, title: TITLES[t.name] || t.name,
    description: t.name === 'analyze_dataset' ? t.description.replace('already fetched in this question', 'returned by another tool in the last 3 hours') : t.description,
    inputSchema: t.input_schema, annotations: { title: TITLES[t.name] || t.name, readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  }));
}
const INSTRUCTIONS = `Fleetroot connector: read-only access to one customer's Fleetroot account (vehicles, drivers, trips, alerts, deliveries, school transport) and the Fleetroot Knowledge Base.
- Call get_account_info first for anything with dates; dates are fleet local time 'YYYY-MM-DD HH:MM'. "Yesterday" = previous day 00:00 to 23:59.
- Fetch tools return a dataset_id with a preview of up to 15 rows. For totals, counts, rankings or filters call analyze_dataset on the full dataset; never compute from a partial preview.
- Duration columns have a numeric twin ending in _hours; use those for sums and sorting.
- For a report or Excel file, call export_excel and give the user the download link (valid 24 hours).
- If a tool answers status "pending", call get_pending_result with its job_id.
- Whole-fleet reports are limited to 31 days; pick one vehicle or driver for longer periods.
- You cannot create, edit or delete anything in Fleetroot. For "how do I" questions use search_help and keep on-screen names as they appear.
- Student contact details and addresses are withheld.`;

/* ---------------- datasets that last between tool calls ---------------- */
class SavedDatasets extends DatasetStore {
  constructor(saveFile, data, uid) { super(saveFile); this.data = data; this.uid = uid; this.fresh = new Set(); }
  addRows(rows, label) { const id = 'ds_' + rid(9); this.frames.set(id, rows); this.labels.set(id, label); this.fresh.add(id); return id; }
  async load(ids) {
    for (const id of ids || []) {
      if (typeof id !== 'string' || !/^ds_[A-Za-z0-9_-]{6,20}$/.test(id) || this.frames.has(id)) continue;
      const d = await this.data.get(`${this.uid}/${id}`, { type: 'json' });
      if (d && d.exp > Date.now()) { this.frames.set(id, d.rows); this.labels.set(id, d.label); }
    }
  }
  async save() { for (const id of this.fresh) await this.data.setJSON(`${this.uid}/${id}`, { label: this.labels.get(id), rows: this.frames.get(id), exp: Date.now() + DATA_TTL }); this.fresh.clear(); }
}

function clip(obj) {
  let text = JSON.stringify(obj);
  if (text.length > MAX_TEXT) {
    const o = { ...obj }; if (Array.isArray(o.rows)) { o.rows = o.rows.slice(0, 5); o.note = (o.note ? o.note + ' ' : '') + 'Rows were cut to keep the answer small. Use analyze_dataset with columns to pick fewer columns.'; }
    text = JSON.stringify(o).slice(0, MAX_TEXT);
  }
  return text;
}
const toolResult = (obj, isError = false) => ({ content: [{ type: 'text', text: typeof obj === 'string' ? obj : clip(obj) }], isError });

// Runs one tool for one customer. Used by the background worker (Fleetroot calls) and inline (local tools).
export async function runTool({ getStore, e, origin, u, name, args, fleetrootFetch, log = () => {} }) {
  const secret = secretOf(e);
  const files = getStore('botfiles'), data = getStore('mcpdata');
  const saveFile = async (fname, bytes) => {
    const key = rid(15); const exp = Date.now() + FILE_TTL;
    await files.set(key, bytes, { metadata: { name: fname, uid: u.id, exp } });
    return `${origin}/api/bot/file/${key}?exp=${exp}&sig=${hmac(secret, `file:${key}:${exp}`)}`;
  };
  const frKey = decrypt(encKeyOf(e, secret), u.bot?.fr);
  if (!frKey) return { error: 'This account is not connected to Fleetroot yet. Ask Fleetroot support to set it up.' };
  const fr = new FleetrootClient({ apiKey: frKey, baseUrl: SERVERS[u.bot.server] || SERVERS.live, timezone: u.bot.tz || 'Asia/Dubai', fetchImpl: fleetrootFetch, log });
  if (name === 'get_account_info') {
    const n = fr.now();
    return { company: u.company || '', user: u.name, products: u.bot.products || PRODUCTS, time_zone: fr.tz, fleet_local_now: `${n.weekday} ${n.date} ${n.time}`, today: n.date, whole_fleet_max_days: 31 };
  }
  const store = new SavedDatasets(saveFile, data, u.id);
  const runner = new ToolRunner(fr, store, { log, searchHelp: async (q, k) => searchGuides(await loadKB(origin), q, k, origin) });
  await store.load([args?.dataset_id, ...(args?.dataset_ids || [])]);
  const out = await runner.run(name, args || {});
  await store.save();
  return out;
}

/* ---------------- the HTTP side: OAuth + MCP ---------------- */
export function createMcpHandler({ getStore, env, startJob, fleetrootFetch }) {
  return async function handle(req) {
    const e = env(); const secret = secretOf(e);
    const url = new URL(req.url); const origin = (e.SITE_URL || url.origin).replace(/\/+$/, '');
    const path = url.pathname.replace(/\/+$/, '') || '/';
    const method = req.method.toUpperCase();
    if (method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (!secret) return json(500, { error: 'server_error', error_description: 'The site is not set up yet.' });
    const oauth = getStore('oauth'), users = getStore('users'), meta = getStore('meta');
    const settings = async () => { const s = (await meta.get('settings', { type: 'json' })) || {}; return { ...MCP_DEFAULTS, ...(s.mcp || {}) }; };
    const resourceMeta = `${origin}/.well-known/oauth-protected-resource/mcp`;

    /* discovery */
    if (path.startsWith('/.well-known/oauth-protected-resource')) {
      return json(200, { resource: `${origin}/mcp`, authorization_servers: [origin], bearer_methods_supported: ['header'], resource_name: 'Fleetroot', resource_documentation: `${origin}/help` });
    }
    if (path.startsWith('/.well-known/oauth-authorization-server') || path.startsWith('/.well-known/openid-configuration')) {
      return json(200, {
        issuer: origin, authorization_endpoint: `${origin}/oauth/authorize`, token_endpoint: `${origin}/oauth/token`, registration_endpoint: `${origin}/oauth/register`,
        response_types_supported: ['code'], grant_types_supported: ['authorization_code', 'refresh_token'], code_challenge_methods_supported: ['S256'],
        token_endpoint_auth_methods_supported: ['none'], scopes_supported: ['fleetroot.read'], client_id_metadata_document_supported: true,
      });
    }

    /* the customer's client app (Claude, ChatGPT…) */
    const clientOf = async (id) => {
      if (!id || String(id).length > 300) return null;
      if (/^https:\/\//.test(id)) { // Client ID Metadata Document: the id is a URL that describes the client
        const cached = await oauth.get('cimd/' + sha(id), { type: 'json' });
        if (cached && cached.t > Date.now() - 3600_000) return cached.c;
        try {
          const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 4000);
          const r = await fetch(id, { signal: ctl.signal, headers: { accept: 'application/json' }, redirect: 'error' }); clearTimeout(tm);
          if (!r.ok) return null;
          const d = await r.json();
          if (d.client_id !== id || !Array.isArray(d.redirect_uris)) return null;
          const c = { client_id: id, client_name: String(d.client_name || new URL(id).hostname).slice(0, 80), redirect_uris: d.redirect_uris.map(String).slice(0, 20) };
          await oauth.setJSON('cimd/' + sha(id), { t: Date.now(), c });
          return c;
        } catch { return null; }
      }
      return oauth.get('client/' + sha(id), { type: 'json' });
    };
    const okRedirect = (c, uri) => !!c && c.redirect_uris.includes(uri);
    const back = (uri, params) => { const u2 = new URL(uri); for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null && v !== '') u2.searchParams.set(k, v); return u2.toString(); };

    if (path === '/oauth/register' && method === 'POST') {
      let b = {}; try { b = await req.json(); } catch { return json(400, { error: 'invalid_client_metadata' }); }
      const uris = Array.isArray(b.redirect_uris) ? b.redirect_uris.map(String).slice(0, 20) : [];
      const good = (s) => { try { const x = new URL(s); return x.protocol === 'https:' || (x.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(x.hostname)) || /^[a-z][a-z0-9+.-]*\.[a-z0-9+.-]+:$/.test(x.protocol); } catch { return false; } };
      if (!uris.length || !uris.every(good)) return json(400, { error: 'invalid_redirect_uri', error_description: 'redirect_uris must be https (or localhost) addresses.' });
      const c = { client_id: 'frc_' + rid(16), client_name: String(b.client_name || 'AI app').slice(0, 80), redirect_uris: uris, created: Date.now() };
      await oauth.setJSON('client/' + sha(c.client_id), c);
      return json(201, { ...c, client_id_issued_at: Math.floor(c.created / 1000), token_endpoint_auth_method: 'none', grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'] });
    }

    if (path === '/oauth/authorize' && method === 'GET') {
      const q = url.searchParams; const c = await clientOf(q.get('client_id'));
      if (!c || !okRedirect(c, q.get('redirect_uri') || '')) return new Response('<!doctype html><meta charset="utf-8"><title>Fleetroot</title><body style="font-family:system-ui;padding:40px;max-width:520px"><h1>Can’t connect</h1><p>This app’s sign-in request is not valid. Remove the Fleetroot connector from the app and add it again.</p></body>', { status: 400, headers: { 'content-type': 'text/html; charset=utf-8' } });
      if (q.get('response_type') !== 'code') return Response.redirect(back(q.get('redirect_uri'), { error: 'unsupported_response_type', state: q.get('state') }), 302);
      if (!q.get('code_challenge') || q.get('code_challenge_method') !== 'S256') return Response.redirect(back(q.get('redirect_uri'), { error: 'invalid_request', error_description: 'PKCE with S256 is required.', state: q.get('state') }), 302);
      return new Response(null, { status: 302, headers: { location: `${origin}/connect?${q.toString()}`, 'cache-control': 'no-store' } });
    }

    // consent page helpers (the page is /connect; the customer signs in with their Knowledge Base account)
    if (path === '/oauth/info' && method === 'GET') {
      const c = await clientOf(url.searchParams.get('client_id'));
      if (!c || !okRedirect(c, url.searchParams.get('redirect_uri') || '')) return json(400, { error: 'This app’s sign-in request is not valid. Remove the Fleetroot connector from the app and add it again.' });
      const s = await settings();
      return json(200, { client_name: c.client_name, redirect_host: new URL(url.searchParams.get('redirect_uri')).host, enabled: s.enabled });
    }
    if (path === '/oauth/approve' && method === 'POST') {
      let b = {}; try { b = await req.json(); } catch {}
      const p = b.params || {};
      const c = await clientOf(p.client_id);
      if (!c || !okRedirect(c, p.redirect_uri || '')) return json(400, { error: 'This app’s sign-in request is not valid.' });
      if (b.deny) return json(200, { redirect: back(p.redirect_uri, { error: 'access_denied', state: p.state }) });
      const auth = verify((req.headers.get('authorization') || '').replace(/^Bearer\s+/i, ''), secret);
      if (!auth || auth.r !== 'user') return json(401, { error: 'Please sign in again.' });
      const u = await users.get(auth.u, { type: 'json' });
      if (!u || u.active === false || !u.verified || (auth.sv || 0) !== (u.sv || 0)) return json(401, { error: 'Please sign in again.' });
      const s = await settings();
      if (!s.enabled) return json(403, { error: 'The Claude and ChatGPT connector is switched off at the moment. Contact Fleetroot support.' });
      if (u.mcpOff) return json(403, { error: 'The Claude and ChatGPT connector is switched off for your account. Contact Fleetroot support.' });
      if (!u.bot?.fr) return json(403, { error: 'Your account is not connected to Fleetroot data yet. Ask Fleetroot support (support@fleetroot.com) to set it up, then try again.' });
      if (!p.code_challenge) return json(400, { error: 'This app’s sign-in request is not valid.' });
      const code = rid(24);
      await oauth.setJSON('code/' + sha(code), { uid: u.id, client_id: c.client_id, client_name: c.client_name, redirect_uri: p.redirect_uri, challenge: p.code_challenge, exp: Date.now() + CODE_TTL });
      return json(200, { redirect: back(p.redirect_uri, { code, state: p.state, iss: origin }) });
    }

    if (path === '/oauth/token' && method === 'POST') {
      const ct = req.headers.get('content-type') || ''; const raw = await req.text();
      let b = {}; try { b = ct.includes('json') ? JSON.parse(raw) : Object.fromEntries(new URLSearchParams(raw)); } catch {}
      const bad = (error, d) => json(400, { error, error_description: d });
      const issue = async (g) => {
        const refresh = g.gid + '.' + rid(32);
        g.refresh = sha(refresh); g.refreshExp = Date.now() + REFRESH_TTL; await oauth.setJSON(`grant/${g.uid}/${g.gid}`, g); await oauth.setJSON('grantid/' + g.gid, { uid: g.uid });
        return json(200, { access_token: sign({ t: 'mcp', u: g.uid, g: g.gid, exp: Date.now() + ACCESS_TTL }, secret), token_type: 'Bearer', expires_in: ACCESS_TTL / 1000, refresh_token: refresh, scope: 'fleetroot.read' });
      };
      if (b.grant_type === 'authorization_code') {
        const k = 'code/' + sha(b.code || ''); const cd = await oauth.get(k, { type: 'json' });
        if (!cd) return bad('invalid_grant', 'The sign-in code is not valid. Try connecting again.');
        await oauth.delete(k);
        if (cd.exp < Date.now()) return bad('invalid_grant', 'The sign-in code has expired. Try connecting again.');
        if (b.client_id && b.client_id !== cd.client_id) return bad('invalid_grant', 'Wrong client.');
        if (b.redirect_uri && b.redirect_uri !== cd.redirect_uri) return bad('invalid_grant', 'Wrong redirect_uri.');
        if (!b.code_verifier || b64u(crypto.createHash('sha256').update(String(b.code_verifier)).digest()) !== cd.challenge) return bad('invalid_grant', 'PKCE check failed.');
        // reconnecting the same app replaces its old connection
        for (const old of await listApps(getStore, cd.uid)) { const og = await oauth.get(`grant/${cd.uid}/${old.id}`, { type: 'json' }); if (og?.client_id === cd.client_id) await removeApp(getStore, cd.uid, old.id); }
        return issue({ gid: rid(12), uid: cd.uid, client_id: cd.client_id, client_name: cd.client_name, created: new Date().toISOString(), lastUsed: null, calls: 0 });
      }
      if (b.grant_type === 'refresh_token') {
        const [gid] = String(b.refresh_token || '').split('.');
        if (!gid) return bad('invalid_grant', 'Sign in again.');
        const ref = /^[A-Za-z0-9_-]{10,30}$/.test(gid) ? await oauth.get('grantid/' + gid, { type: 'json' }) : null;
        const g = ref ? await oauth.get(`grant/${ref.uid}/${gid}`, { type: 'json' }) : null;
        if (!g || g.refresh !== sha(b.refresh_token) || g.refreshExp < Date.now()) return bad('invalid_grant', 'This connection was removed or has expired. Connect again.');
        const u = await users.get(g.uid, { type: 'json' });
        if (!u || u.active === false || u.mcpOff) return bad('invalid_grant', 'Access to this account is switched off.');
        return issue(g);
      }
      return bad('unsupported_grant_type', 'Use authorization_code or refresh_token.');
    }

    /* the MCP endpoint */
    if (path === '/mcp') {
      const unauthorized = (msg = 'Sign in to Fleetroot to use this connector.') => json(401, { error: 'invalid_token', error_description: msg }, { 'www-authenticate': `Bearer realm="Fleetroot", resource_metadata="${resourceMeta}"` });
      if (method === 'GET' || method === 'DELETE') return json(405, { error: 'Use POST.' }, { allow: 'POST' });
      if (method !== 'POST') return json(405, { error: 'Use POST.' });
      const tok = verify((req.headers.get('authorization') || '').replace(/^Bearer\s+/i, ''), secret);
      if (!tok || tok.t !== 'mcp') return unauthorized();
      const g = await oauth.get(`grant/${tok.u}/${tok.g}`, { type: 'json' });
      if (!g) return unauthorized('This connection was removed. Connect again.');
      const u = await users.get(tok.u, { type: 'json' });
      const s = await settings();
      if (!u || u.active === false || !u.verified) return unauthorized('This account is switched off.');
      let msg; try { msg = await req.json(); } catch { return json(400, { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }); }
      const handleOne = async (m) => {
        if (!m || m.jsonrpc !== '2.0' || typeof m.method !== 'string') return { jsonrpc: '2.0', id: m?.id ?? null, error: { code: -32600, message: 'Invalid request' } };
        if (m.id === undefined || m.id === null) return null; // notification
        const ok = (result) => ({ jsonrpc: '2.0', id: m.id, result });
        if (m.method === 'initialize') {
          const want = m.params?.protocolVersion; const pv = PROTOCOLS.includes(want) ? want : PROTOCOLS[0];
          return ok({ protocolVersion: pv, capabilities: { tools: { listChanged: false } }, serverInfo: { name: 'fleetroot', title: 'Fleetroot', version: '1.0.0' }, instructions: INSTRUCTIONS });
        }
        if (m.method === 'ping') return ok({});
        if (m.method === 'tools/list') return ok({ tools: toolsFor(u.bot?.products || PRODUCTS) });
        if (m.method === 'resources/list') return ok({ resources: [] });
        if (m.method === 'prompts/list') return ok({ prompts: [] });
        if (m.method === 'tools/call') return ok(await callTool(m.params || {}));
        return { jsonrpc: '2.0', id: m.id, error: { code: -32601, message: 'Method not found' } };
      };
      const callTool = async ({ name, arguments: args = {} }) => {
        if (!s.enabled) return toolResult('The Fleetroot connector is switched off at the moment. Contact Fleetroot support.', true);
        if (u.mcpOff) return toolResult('The Fleetroot connector is switched off for this account. Contact Fleetroot support.', true);
        if (!u.bot?.fr) return toolResult('This account is not connected to Fleetroot data yet. Contact Fleetroot support.', true);
        const allowed = toolsFor(u.bot.products || PRODUCTS).map((t) => t.name);
        if (!allowed.includes(name)) return toolResult(`Unknown tool '${name}'.`, true);
        const jobs = getStore('mcpjobs');
        if (name === 'get_pending_result') {
          const jid = String(args.job_id || '');
          const j = /^[A-Za-z0-9_-]{10,30}$/.test(jid) ? await jobs.get(jid, { type: 'json' }) : null;
          if (!j || j.uid !== u.id) return toolResult('Unknown job_id. Run the request again.', true);
          return waitFor(jobs, jid);
        }
        // usage: a daily cap per customer
        const usage = getStore('botusage'); const uk = `${dayIn(u.bot.tz)}/${u.id}`;
        const us = (await usage.get(uk, { type: 'json' })) || {};
        const limit = u.mcpLimit ?? s.dailyLimit;
        if ((us.mcp || 0) >= limit) return toolResult(`This account has used today's ${limit} Fleetroot connector requests. They reset tomorrow.`, true);
        us.mcp = (us.mcp || 0) + 1; await usage.setJSON(uk, us);
        g.lastUsed = new Date().toISOString(); g.calls = (g.calls || 0) + 1; await oauth.setJSON(`grant/${g.uid}/${g.gid}`, g);
        if (LOCAL.has(name)) {
          try { const out = await runTool({ getStore, e, origin, u, name, args, fleetrootFetch }); return toolResult(out, !!out?.error); }
          catch (x) { return toolResult(x instanceof FleetrootError ? x.message : 'Something went wrong. Please try again.', true); }
        }
        const jid = rid(12);
        await jobs.setJSON(jid, { id: jid, uid: u.id, name, args, status: 'queued', at: Date.now() });
        try { await startJob(jid, hmac(secret, 'mcpjob:' + jid)); } catch { return toolResult('Could not start the request. Please try again.', true); }
        return waitFor(jobs, jid);
      };
      const waitFor = async (jobs, jid) => {
        const until = Date.now() + WAIT_MS;
        while (Date.now() < until) {
          const j = await jobs.get(jid, { type: 'json' });
          if (j?.status === 'done') return toolResult(j.result, !!j.result?.error);
          if (j?.status === 'error') return toolResult(j.error || 'The request failed.', true);
          if (j && Date.now() - j.at > 16 * 60_000) return toolResult('That took too long. Try a shorter period or one vehicle.', true);
          await sleep(600);
        }
        return toolResult({ status: 'pending', job_id: jid, note: 'The Fleetroot report is still running. Call get_pending_result with this job_id to collect it.' });
      };
      const out = Array.isArray(msg) ? (await Promise.all(msg.map(handleOne))).filter(Boolean) : await handleOne(msg);
      if (!out || (Array.isArray(out) && !out.length)) return new Response(null, { status: 202, headers: CORS });
      return json(200, out);
    }
    return json(404, { error: 'Not found.' });
  };
}

// Background worker: runs one queued tool call.
export async function runMcpJob({ getStore, env, jobId, sig, origin, fleetrootFetch, log = console.log }) {
  const e = env(); const secret = secretOf(e);
  if (!secret || sig !== hmac(secret, 'mcpjob:' + jobId)) return;
  const jobs = getStore('mcpjobs'), users = getStore('users');
  const j = await jobs.get(jobId, { type: 'json' });
  if (!j || j.status !== 'queued') return;
  j.status = 'running'; await jobs.setJSON(jobId, j);
  try {
    const u = await users.get(j.uid, { type: 'json' });
    if (!u) throw new Error('no user');
    const result = await runTool({ getStore, e, origin, u, name: j.name, args: j.args, fleetrootFetch, log });
    Object.assign(j, { status: 'done', result, done: Date.now() });
  } catch (err) {
    log('[mcp] job failed', err?.stack || err);
    Object.assign(j, { status: 'error', error: err instanceof FleetrootError ? err.message : 'Something went wrong while getting the data. Please try again.', done: Date.now() });
  }
  await jobs.setJSON(jobId, j);
}

/* ---------------- connected apps, for the customer and the admin ---------------- */
export async function listApps(getStore, uid) {
  const oauth = getStore('oauth'); const { blobs } = await oauth.list({ prefix: `grant/${uid}/` });
  const out = [];
  for (const b of blobs) { const g = await oauth.get(b.key, { type: 'json' }); if (g && g.refreshExp > Date.now()) out.push({ id: g.gid, app: g.client_name, connected: g.created, lastUsed: g.lastUsed, calls: g.calls || 0 }); }
  return out.sort((a, b) => (b.connected || '').localeCompare(a.connected || ''));
}
export async function removeApp(getStore, uid, gid) {
  const oauth = getStore('oauth'); await oauth.delete(`grant/${uid}/${gid}`); await oauth.delete(`grantid/${gid}`);
}
export async function removeAllApps(getStore, uid) { for (const a of await listApps(getStore, uid)) await removeApp(getStore, uid, a.id); }

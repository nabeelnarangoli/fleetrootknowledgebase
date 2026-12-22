// Fleetroot ChatBot on the server: per-user setup (encrypted keys), jobs, limits, chat history, files, admin controls.
// Requests run as background jobs (Netlify Background Function) so long reports and AI questions never time out:
// the browser starts a job, then polls for its result.
import crypto from 'node:crypto';
import vm from 'node:vm';
import { FleetrootClient, FleetrootError, SERVERS } from './bot/fleetroot.mjs';
import { runRequest, testConnection, DEFAULT_MODEL } from './bot/service.mjs';
import { AIError } from './bot/agent.mjs';

// selfSetup: customers may enter or change their own keys. Off = only the admin sets up each customer's ChatBot.
export const BOT_DEFAULTS = { enabled: true, dailyLimit: 20, model: DEFAULT_MODEL, selfSetup: false };
export const PRODUCTS = ['fleet', 'delivery', 'commute'];
const TIMEZONES = ['Asia/Dubai', 'Asia/Muscat', 'Asia/Riyadh', 'Asia/Qatar', 'Asia/Bahrain', 'Asia/Kuwait', 'Asia/Kolkata', 'Asia/Karachi', 'Africa/Cairo', 'Europe/London', 'UTC'];
const OWN_KEY_DAILY_CAP = 300; // safety cap for questions paid with the customer's own Claude key
const MENU_DAILY_CAP = 1000;
const FILE_TTL = 24 * 3600_000;

const b64u = (b) => Buffer.from(b).toString('base64url');
const hmac = (secret, s) => crypto.createHmac('sha256', secret).update(String(s)).digest('base64url');
export const encKeyOf = (e, secret) => crypto.createHash('sha256').update('fr-bot-enc:' + (e.BOT_ENCRYPTION_KEY || secret)).digest();
export function encrypt(key, text) {
  const iv = crypto.randomBytes(12); const c = crypto.createCipheriv('aes-256-gcm', key, iv);
  const out = Buffer.concat([c.update(String(text), 'utf8'), c.final()]);
  return `v1.${b64u(iv)}.${b64u(c.getAuthTag())}.${b64u(out)}`;
}
export function decrypt(key, blob) {
  if (!blob) return null;
  try {
    const [, iv, tag, data] = blob.split('.');
    const d = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(iv, 'base64url')); d.setAuthTag(Buffer.from(tag, 'base64url'));
    return Buffer.concat([d.update(Buffer.from(data, 'base64url')), d.final()]).toString('utf8');
  } catch { return null; }
}
const last4 = (s) => (s ? '••••' + String(s).slice(-4) : '');
export function dayIn(tz) {
  try { return new Intl.DateTimeFormat('en-CA', { timeZone: tz || 'Asia/Dubai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
  catch { return new Date().toISOString().slice(0, 10); }
}

// May this customer enter or change their own keys? Their own setting wins; otherwise the global default.
export const selfOf = (u, bs) => (typeof u.botSelf === 'boolean' ? u.botSelf : !!bs.selfSetup);

// What the browser (and admin) may see about a user's ChatBot setup. Never the keys themselves.
export function botStatus(u, botSettings, e, usageToday) {
  const b = u.bot || {};
  const ownAi = !!b.ai;
  const limit = u.botLimit ?? botSettings.dailyLimit;
  return {
    configured: !!b.fr, server: b.server || 'live', timezone: b.tz || 'Asia/Dubai', products: b.products || PRODUCTS, fleetrootKey: b.frHint || '', ownAi, aiKey: b.aiHint || '',
    configuredAt: b.at || null, selfSetup: selfOf(u, botSettings), selfCustom: typeof u.botSelf === 'boolean', off: !!u.botOff, enabled: botSettings.enabled && !u.botOff, limit, limitCustom: u.botLimit !== undefined && u.botLimit !== null,
    sharedAi: !!e.ANTHROPIC_API_KEY, usedToday: usageToday?.ai || 0, ownUsedToday: usageToday?.aiOwn || 0, menuToday: usageToday?.menu || 0, lastUsed: b.lastUsed || null,
  };
}

export function botApi(ctx) {
  const { getStore, e, secret, origin, json, getSettings, meta } = ctx;
  const jobs = getStore('botjobs'), chats = getStore('botchats'), usage = getStore('botusage'), files = getStore('botfiles');
  const ekey = encKeyOf(e, secret);
  const botSettings = async () => ({ ...BOT_DEFAULTS, ...((await getSettings()).bot || {}) });
  const usageOf = async (u) => (await usage.get(`${dayIn(u.bot?.tz)}/${u.id}`, { type: 'json' })) || {};

  async function start(u, kind, input) {
    const id = crypto.randomBytes(12).toString('base64url');
    await jobs.setJSON(id, { id, uid: u.id, kind, input, status: 'queued', at: Date.now() });
    await ctx.startJob(id, hmac(secret, 'job:' + id));
    return id;
  }

  // Checks and saves a ChatBot setup for one customer (used by the customer and by the admin).
  async function saveSetup(u, body, users) {
        const b = { ...(u.bot || {}) };
        const server = body.server === 'demo' ? 'demo' : 'live';
        const tz = TIMEZONES.includes(body.timezone) ? body.timezone : 'Asia/Dubai';
        const products = Array.isArray(body.products) ? body.products.filter((p) => PRODUCTS.includes(p)) : PRODUCTS;
        const frKey = String(body.fleetrootKey || '').trim();
        if (!frKey && !b.fr) return { status: 400, error: 'Paste your Fleetroot API key.', field: 'fleetrootKey' };
        if (frKey && (frKey.length < 10 || frKey.length > 400)) return { status: 400, error: 'That does not look like a Fleetroot API key. Copy it again from Setting → Integrations → API Key.', field: 'fleetrootKey' };
        const aiKey = String(body.aiKey || '').trim();
        if (aiKey && !/^sk-ant-[A-Za-z0-9_\-]{20,}$/.test(aiKey)) return { status: 400, error: 'That does not look like a Claude API key. It starts with sk-ant-.', field: 'aiKey' };
        let check = null;
        if (frKey || server !== b.server) {
          const fr = new FleetrootClient({ apiKey: frKey || decrypt(ekey, b.fr), baseUrl: SERVERS[server], timezone: tz, fetchImpl: ctx.fleetrootFetch, timeoutMs: 8000 });
          check = await testConnection(fr);
          if (!check.ok) return { status: 400, error: check.error, field: 'fleetrootKey' };
        }
        if (frKey) { b.fr = encrypt(ekey, frKey); b.frHint = last4(frKey); }
        if (aiKey) { b.ai = encrypt(ekey, aiKey); b.aiHint = last4(aiKey); }
        if (body.clearAiKey) { delete b.ai; delete b.aiHint; }
        Object.assign(b, { server, tz, products, at: new Date().toISOString() });
        u.bot = b; await users.setJSON(u.id, u);
        return { check };
  }

  return {
    // ---------- signed-in customer ----------
    async user(path, method, body, u, users) {
      const bs = await botSettings();
      if (path === '/bot/config' && method === 'GET') {
        return json(200, { bot: botStatus(u, bs, e, await usageOf(u)), servers: Object.keys(SERVERS), timezones: TIMEZONES, products: PRODUCTS, globalOff: !bs.enabled });
      }
      if (path === '/bot/config' && method === 'PUT') {
        if (!selfOf(u, bs)) return json(403, { error: 'Your ChatBot is set up by Fleetroot support. Contact support@fleetroot.com to change it.' });
        const r = await saveSetup(u, body, users);
        if (r.error) return json(r.status, { error: r.error, field: r.field });
        return json(200, { bot: botStatus(u, bs, e, await usageOf(u)), check: r.check });
      }
      if (path === '/bot/config' && method === 'DELETE') {
        if (!selfOf(u, bs)) return json(403, { error: 'Your ChatBot is set up by Fleetroot support. Contact support@fleetroot.com to change it.' });
        delete u.bot; await users.setJSON(u.id, u);
        return json(200, { bot: botStatus(u, bs, e, null) });
      }
      if (path === '/bot/run' && method === 'POST') {
        if (!bs.enabled) return json(403, { error: 'The ChatBot is switched off at the moment.' });
        if (u.botOff) return json(403, { error: 'The ChatBot is switched off for your account. Contact Fleetroot support.' });
        if (!u.bot?.fr) return json(409, { error: 'Set up the ChatBot first.', setup: true });
        const kind = ['options', 'menu', 'ask'].includes(body.kind) ? body.kind : null;
        if (!kind) return json(400, { error: 'Unknown request.' });
        const used = await usageOf(u);
        if (kind === 'menu' && (used.menu || 0) >= MENU_DAILY_CAP) return json(429, { error: "You've reached today's limit for menu requests. Try again tomorrow." });
        if (kind === 'ask') {
          const st = botStatus(u, bs, e, used);
          const more = selfOf(u, bs) ? ' You can add your own Claude API key in ChatBot settings.' : ' Contact Fleetroot support for more.';
          if (st.ownAi) { if (st.ownUsedToday >= OWN_KEY_DAILY_CAP) return json(429, { error: "You've reached today's safety limit for AI questions. Try again tomorrow." }); }
          else if (!st.sharedAi) return json(403, { error: 'AI questions are not available yet. The menu buttons still work.' + more, needKey: true });
          else if (st.limit <= 0) return json(403, { error: "Typed questions aren't included in your plan. Use the menu buttons." + more, needKey: true });
          else if (st.usedToday >= st.limit) return json(429, { error: `You've used today's ${st.limit} AI questions. The menu buttons still work, and AI questions reset tomorrow.` + more, needKey: true });
          if (!String(body.message || '').trim()) return json(400, { error: 'Type a question first.' });
        }
        const input = {
          category: String(body.category || '').slice(0, 40), item: String(body.item || '').slice(0, 40), period: body.period || null, from_date: body.from_date || null, to_date: body.to_date || null,
          vehicle: body.vehicle ? String(body.vehicle).slice(0, 80) : null, driver: body.driver ? String(body.driver).slice(0, 80) : null,
          student: body.student ? String(body.student).slice(0, 120) : null, school: body.school ? String(body.school).slice(0, 120) : null,
          message: kind === 'ask' ? String(body.message).slice(0, 2000) : undefined, label: String(body.label || '').slice(0, 200),
          session: /^[A-Za-z0-9_-]{8,40}$/.test(body.session || '') ? body.session : crypto.randomBytes(9).toString('base64url'),
        };
        // one request at a time per customer, so nobody can start many heavy reports at once
        if (kind !== 'options') {
          const act = await jobs.get('active/' + u.id, { type: 'json' });
          if (act && Date.now() - act.at < 16 * 60_000) {
            const pj = await jobs.get(act.id, { type: 'json' });
            if (pj && pj.status !== 'done' && pj.status !== 'error') return json(429, { error: 'Your previous request is still running. Please wait for it to finish, then try again.', busy: true });
          }
        }
        const id = await start(u, kind, input);
        if (kind !== 'options') await jobs.setJSON('active/' + u.id, { id, at: Date.now() });
        return json(202, { job: id, session: input.session });
      }
      const jm = path.match(/^\/bot\/job\/([A-Za-z0-9_-]{10,30})$/);
      if (jm && method === 'GET') {
        const j = await jobs.get(jm[1], { type: 'json' });
        if (!j || j.uid !== u.id) return json(404, { error: 'Not found.' });
        if (j.status !== 'done' && j.status !== 'error' && Date.now() - j.at > 16 * 60_000) return json(200, { status: 'error', error: 'That took too long. Please try again with a shorter period.' });
        return json(200, { status: j.status, result: j.result, error: j.error });
      }
      if (path === '/bot/history' && method === 'GET') {
        const { blobs } = await chats.list({ prefix: u.id + '/' });
        const list = [];
        for (const b of blobs.slice(-30)) { const c = await chats.get(b.key, { type: 'json' }); if (c) list.push({ id: c.id, started: c.started, updated: c.updated, first: c.turns[0]?.q || '', turns: c.turns.length }); }
        return json(200, { chats: list.sort((a, b) => (b.updated || '').localeCompare(a.updated || '')).slice(0, 20) });
      }
      return null;
    },

    // ---------- files (opened in a new tab, so they are signed rather than token-protected) ----------
    async file(path, url) {
      const fm = path.match(/^\/bot\/file\/([A-Za-z0-9_-]{10,40})$/);
      if (!fm) return null;
      const exp = +url.searchParams.get('exp'); const sig = url.searchParams.get('sig') || '';
      const want = hmac(secret, `file:${fm[1]}:${exp}`);
      if (!exp || exp < Date.now() || sig.length !== want.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want))) return json(403, { error: 'This download link has expired. Run the report again.' });
      const got = await files.getWithMetadata(fm[1], { type: 'arrayBuffer' });
      if (!got?.data) return json(404, { error: 'File not found.' });
      const name = String(got.metadata?.name || 'report.xlsx').replace(/[^\w.\- ]/g, '');
      return new Response(got.data, { status: 200, headers: { 'content-type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'content-disposition': `attachment; filename="${name}"`, 'cache-control': 'no-store' } });
    },

    // ---------- admin ----------
    async admin(path, method, body, users) {
      if (path === '/admin/bot/usage' && method === 'GET') {
        const { blobs } = await usage.list();
        const days = {};
        for (const b of blobs) { const [d, uid] = b.key.split('/'); if (!d) continue; const v = (await usage.get(b.key, { type: 'json' })) || {}; (days[d] ||= {})[uid] = v; }
        return json(200, { days });
      }
      const m = path.match(/^\/admin\/users\/([a-f0-9]{40}|u[0-9a-f]{8}a{31})\/(chats|chat|logins|bot)$/);
      if (!m) return null;
      const u = await users.get(m[1], { type: 'json' });
      if (!u) return json(404, { error: 'Customer not found.' });
      if (m[2] === 'logins') return json(200, { logins: u.loginLog || [] });
      if (m[2] === 'bot' && method === 'PUT') {
        const r = await saveSetup(u, body, users);
        if (r.error) return json(r.status, { error: r.error, field: r.field });
        return json(200, { ok: true, check: r.check });
      }
      if (m[2] === 'bot') return json(405, { error: 'Not allowed.' });
      if (m[2] === 'chats') {
        const { blobs } = await chats.list({ prefix: u.id + '/' });
        const list = [];
        for (const b of blobs) { const c = await chats.get(b.key, { type: 'json' }); if (c) list.push(c); }
        list.sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
        return json(200, { chats: list.slice(0, 50) });
      }
      return null;
    },
    async deleteUserData(uid) {
      for (const st of [chats]) { const { blobs } = await st.list({ prefix: uid + '/' }); for (const b of blobs) await st.delete(b.key); }
    },
    botSettings,
  };
}

// ---------------------------------------------------------------- the background worker
let KB_CACHE = null;
export async function loadKB(origin, fetchImpl) {
  if (KB_CACHE && Date.now() - KB_CACHE.t < 3600_000) return KB_CACHE.kb;
  const code = await (await (fetchImpl || fetch)(`${origin}/js/kb-content.js`)).text();
  const sandbox = { window: {} }; vm.runInNewContext(code, sandbox, { timeout: 2000 });
  KB_CACHE = { t: Date.now(), kb: sandbox.window.KB };
  return KB_CACHE.kb;
}

export async function runJob({ getStore, env, jobId, sig, origin, fleetrootFetch, log = console.log }) {
  const e = env();
  const admin = e.ADMIN_PASSWORD || '';
  const secret = e.SESSION_SECRET || (admin ? crypto.createHash('sha256').update('fr-session:' + admin).digest('hex') : '');
  if (!secret || sig !== hmac(secret, 'job:' + jobId)) return { ok: false, error: 'bad signature' };
  const jobs = getStore('botjobs'), users = getStore('users'), chats = getStore('botchats'), usage = getStore('botusage'), files = getStore('botfiles'), meta = getStore('meta');
  const job = await jobs.get(jobId, { type: 'json' });
  if (!job || job.status !== 'queued') return { ok: false, error: 'no job' };
  job.status = 'running'; await jobs.setJSON(jobId, job);
  const finish = async (patch) => { Object.assign(job, patch, { done: Date.now() }); await jobs.setJSON(jobId, job); };
  try {
    const u = await users.get(job.uid, { type: 'json' });
    if (!u?.bot?.fr) return finish({ status: 'error', error: 'Set up the ChatBot first.' });
    const ekey = encKeyOf(e, secret);
    const frKey = decrypt(ekey, u.bot.fr);
    if (!frKey) return finish({ status: 'error', error: 'Your saved Fleetroot key could not be read. Enter it again in ChatBot settings.' });
    const settings = (await meta.get('settings', { type: 'json' })) || {};
    const bs = { ...BOT_DEFAULTS, ...(settings.bot || {}) };
    const fr = new FleetrootClient({ apiKey: frKey, baseUrl: SERVERS[u.bot.server] || SERVERS.live, timezone: u.bot.tz || 'Asia/Dubai', fetchImpl: fleetrootFetch, log });
    const saveFile = async (name, bytes) => {
      const key = crypto.randomBytes(15).toString('base64url'); const exp = Date.now() + FILE_TTL;
      await files.set(key, bytes, { metadata: { name, uid: u.id, exp } });
      return `${origin}/api/bot/file/${key}?exp=${exp}&sig=${hmac(secret, `file:${key}:${exp}`)}`;
    };
    const chatKey = `${u.id}/${job.input.session}`;
    const chat = (await chats.get(chatKey, { type: 'json' })) || { id: job.input.session, uid: u.id, started: new Date().toISOString(), turns: [] };
    let ai = null;
    if (job.kind === 'ask') {
      const own = decrypt(ekey, u.bot.ai);
      ai = { apiKey: own || e.ANTHROPIC_API_KEY, model: bs.model || DEFAULT_MODEL, own: !!own };
      if (!ai.apiKey) return finish({ status: 'error', error: 'AI questions need a Claude API key. Add your own in ChatBot settings.' });
    }
    const history = chat.turns.filter((t) => t.kind === 'ai' && t.a).slice(-8).map((t) => ({ q: t.q, a: t.a }));
    const result = await runRequest({ kind: job.kind, input: { ...job.input, company: u.company }, fr, saveFile, getKB: () => loadKB(origin), ai, history, userName: u.name, products: u.bot.products || PRODUCTS, baseUrl: origin, log });

    // usage, last used, chat history
    if (job.kind !== 'options') {
      const day = dayIn(u.bot.tz); const uk = `${day}/${u.id}`;
      const us = (await usage.get(uk, { type: 'json' })) || {};
      if (job.kind === 'menu') us.menu = (us.menu || 0) + 1;
      if (job.kind === 'ask' && !result.error) { if (ai.own) us.aiOwn = (us.aiOwn || 0) + 1; else us.ai = (us.ai || 0) + 1; us.tin = (us.tin || 0) + (result.tokensIn || 0); us.tout = (us.tout || 0) + (result.tokensOut || 0); }
      await usage.setJSON(uk, us);
      const turn = job.kind === 'ask'
        ? { at: new Date().toISOString(), kind: 'ai', q: job.input.message, a: result.reply || result.error || '', own: ai.own, tokens: (result.tokensIn || 0) + (result.tokensOut || 0), files: (result.downloads || []).length }
        : { at: new Date().toISOString(), kind: 'menu', q: job.input.label || `${job.input.category} / ${job.input.item}`, a: result.error || [result.title, ...(result.summary || [])].filter(Boolean).join('\n'), rows: result.row_count || 0 };
      chat.turns.push(turn); chat.turns = chat.turns.slice(-60); chat.updated = turn.at;
      await chats.setJSON(chatKey, chat);
      const fresh = await users.get(u.id, { type: 'json' });
      if (fresh?.bot) { fresh.bot.lastUsed = turn.at; await users.setJSON(u.id, fresh); }
    }
    if (result.tokensIn !== undefined) { delete result.tokensIn; delete result.tokensOut; delete result.fleetrootCalls; }
    const status = botStatus(await users.get(u.id, { type: 'json' }) || u, bs, e, (await usage.get(`${dayIn(u.bot.tz)}/${u.id}`, { type: 'json' })) || {});
    result.ai_left = status.ownAi ? null : Math.max(0, status.limit - status.usedToday);
    await finish({ status: 'done', result });
    return { ok: true };
  } catch (err) {
    log('[bot] job failed', err?.stack || err);
    const msg = err instanceof AIError || err instanceof FleetrootError ? err.message : 'Something went wrong while getting your data. Please try again.';
    await finish({ status: 'error', error: msg });
    return { ok: false };
  }
}

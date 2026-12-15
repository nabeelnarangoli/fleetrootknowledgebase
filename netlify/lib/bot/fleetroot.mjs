// Read-only client for the Fleetroot FMS, Logistics and Commute APIs.
// All three share one base URL and one API key. Every call is a POST with api_key in the JSON body,
// and success is "status": 1. Works in Node and in the browser (fetch is injectable for the preview).

export const SERVERS = { live: 'https://api.fleetroot.com', demo: 'http://demoapi.fleetroot.com' };

const STATUS_MESSAGES = {
  2: 'Record already exists', 3: 'Record does not exist', 4: "Something went wrong on Fleetroot's side",
  11: 'Failed to create record', 12: 'Failed to update record', 14: 'Failed to validate', 16: 'Invalid or empty id',
  17: 'Invalid or empty parameter', 401: 'Unauthorized (invalid token)', 403: 'Invalid API key', 404: 'API key not supplied',
};
const GUID_RE = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;

export class FleetrootError extends Error {
  constructor(msg, status) { super(msg); this.status = status; }
}
export const norm = (s) => String(s ?? '').replace(/[\s\-_]/g, '').toLowerCase();
const pad = (n) => String(n).padStart(2, '0');

// Minutes east of UTC for a time zone at a given instant
function tzOffset(tz, date) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' })
    .formatToParts(date).filter((x) => x.type !== 'literal').map((x) => [x.type, +x.value]));
  return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - date.getTime()) / 60000);
}

export class FleetrootClient {
  constructor({ apiKey, baseUrl = SERVERS.demo, timezone = 'Asia/Dubai', fetchImpl, log, timeoutMs = 60000 }) {
    this.apiKey = apiKey; this.baseUrl = String(baseUrl).replace(/\/+$/, ''); this.tz = timezone;
    this.fetch = fetchImpl || ((...a) => fetch(...a)); this.log = log || (() => {}); this.timeoutMs = timeoutMs;
    this.cache = new Map(); this.calls = 0;
  }

  async call(endpoint, params = {}) {
    const body = { api_key: this.apiKey };
    for (const [k, v] of Object.entries(params)) if (v !== null && v !== undefined) body[k] = v;
    this.calls += 1;
    const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctl ? setTimeout(() => ctl.abort(), this.timeoutMs) : null;
    let r;
    try {
      r = await this.fetch(`${this.baseUrl}/api/${endpoint}`, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(body), signal: ctl?.signal });
    } catch (e) {
      throw new FleetrootError(e?.name === 'AbortError' ? `Fleetroot took too long to answer (${endpoint}).` : `Could not reach Fleetroot (${endpoint}).`);
    } finally { if (timer) clearTimeout(timer); }
    if (r.status >= 400) throw new FleetrootError(`Fleetroot returned HTTP ${r.status} for ${endpoint}.`, r.status);
    let data;
    try { data = await r.json(); } catch { throw new FleetrootError(`Fleetroot returned a non-JSON response for ${endpoint}.`); }
    const status = data?.status;
    const rows = data?.data;
    this.log(`[fleetroot] ${endpoint} -> status ${status}, ${Array.isArray(rows) ? rows.length + ' rows' : rows ? '1 record' : 'no data'}`);
    if (status !== 1) {
      if (status === 3) return Array.isArray(rows) ? rows : null; // "record does not exist" = nothing found
      throw new FleetrootError(`${endpoint}: ${STATUS_MESSAGES[status] || 'Unknown error'} (status ${status}). ${data?.message || ''}`.trim(), status);
    }
    return rows ?? null;
  }

  // 'YYYY-MM-DD' or 'YYYY-MM-DD HH:MM[:SS]' in fleet local time -> 'YYYY-MM-DD HH:MM:SS+HHMM'
  fmtDate(value, endOfDay = false) {
    let v = String(value || '').trim().replace('T', ' ');
    if (endOfDay && v.length === 10) v += ' 23:59:59';
    const m = v.match(/^(\d{4})-(\d{2})-(\d{2})(?: (\d{2}):(\d{2})(?::(\d{2}))?)?$/);
    if (!m) throw new FleetrootError(`Unrecognised date '${value}'. Use YYYY-MM-DD HH:MM.`);
    const [, y, mo, d, h = '00', mi = '00', s = '00'] = m;
    const guess = new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +s));
    const off = tzOffset(this.tz, new Date(guess.getTime() - tzOffset(this.tz, guess) * 60000));
    const sign = off >= 0 ? '+' : '-', a = Math.abs(off);
    return `${y}-${mo}-${d} ${h}:${mi}:${s}${sign}${pad(Math.floor(a / 60))}${pad(a % 60)}`;
  }

  // current local date/time in the fleet's time zone
  now() {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: this.tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'long' })
      .formatToParts(new Date()).filter((x) => x.type !== 'literal').map((x) => [x.type, x.value]));
    return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}`, weekday: p.weekday };
  }

  async cached(key, fn, ttlMs = 60000) {
    const hit = this.cache.get(key);
    if (hit && Date.now() - hit.t < ttlMs) return hit.v;
    const v = await fn(); this.cache.set(key, { t: Date.now(), v }); return v;
  }

  vehicles(status) { return this.cached('vehicles:' + (status ?? ''), async () => (await this.call('get_all_vehicles', { status })) || []); }
  drivers() { return this.cached('drivers', async () => (await this.call('get_all_drivers')) || [], 300000); }

  resolveIn(ref, items, idKey, nameKeys, kind) {
    if (ref === null || ref === undefined || ref === '') return [null, null];
    ref = String(ref).trim();
    if (GUID_RE.test(ref)) return [ref, ref];
    const target = norm(ref);
    const exact = items.filter((i) => nameKeys.some((k) => norm(i[k]) === target));
    const matches = exact.length ? exact : items.filter((i) => nameKeys.some((k) => norm(i[k]).includes(target)));
    if (!matches.length) throw new FleetrootError(`No ${kind} found matching '${ref}'.`);
    if (matches.length > 1) throw new FleetrootError(`'${ref}' matches several ${kind}s: ${matches.slice(0, 10).map((m) => m[nameKeys[0]]).join(', ')}. Ask the user which one.`);
    return [matches[0][idKey], matches[0][nameKeys[0]]];
  }
  async resolveVehicle(ref) { return ref ? this.resolveIn(ref, await this.vehicles(), 'vehicle_id', ['vehicle_no'], 'vehicle') : [null, null]; }
  async resolveDriver(ref) { return ref ? this.resolveIn(ref, await this.drivers(), 'driver_id', ['name', 'code'], 'driver') : [null, null]; }
}

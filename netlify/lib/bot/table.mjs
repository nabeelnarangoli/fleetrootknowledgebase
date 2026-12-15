// Small table helpers that replace pandas: rows are plain objects with flat keys.
// Runs in Node (Netlify) and in the browser (preview), so no Node-only APIs here.

export const isBlank = (v) => v === null || v === undefined || (typeof v === 'number' && Number.isNaN(v));

// pandas.json_normalize(rows, sep="_"): nested objects become a_b keys, lists stay as they are
export function flatten(rows) {
  if (!rows) return [];
  if (!Array.isArray(rows)) rows = [rows];
  return rows.map((r) => {
    const out = {};
    const walk = (o, pre) => {
      for (const [k, v] of Object.entries(o || {})) {
        const key = pre ? `${pre}_${k}` : k;
        if (v && typeof v === 'object' && !Array.isArray(v)) {
          if (Object.keys(v).length) walk(v, key); else out[key] = null;
        } else out[key] = v;
      }
    };
    walk(r && typeof r === 'object' ? r : { value: r }, '');
    return out;
  });
}

export function columns(rows) {
  const seen = new Set(); const cols = [];
  for (const r of rows) for (const k of Object.keys(r)) if (!seen.has(k)) { seen.add(k); cols.push(k); }
  return cols;
}

// pandas.to_numeric(errors="coerce")
export function num(v) {
  if (typeof v === 'number') return v;
  if (typeof v === 'boolean') return v ? 1 : 0;
  if (v === null || v === undefined) return NaN;
  const s = String(v).trim().replace(/,/g, '');
  if (s === '') return NaN;
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}
export const num0 = (v) => { const n = num(v); return Number.isNaN(n) ? 0 : n; };
export const round = (n, d = 2) => (Number.isFinite(n) ? Math.round(n * 10 ** d) / 10 ** d : n);

const TIMESPAN = /^(-)?(?:(\d+)\.)?(\d{1,2}):(\d{2}):(\d{2})(?:\.\d+)?$/;
const HRMIN = /^(?:(\d+)\s*days?,?\s*)?(?:(\d+)\s*hrs?(?:\(s\))?,?\s*)?(?:(\d+)\s*mins?(?:\(s\))?)?\s*(?:(\d+)\s*sec)?$/;

// Durations arrive as text ('1 hr(s) 10 min(s)', '2.07:48:29'): turn into hours
export function toHours(v) {
  if (typeof v !== 'string' || !v.trim()) return null;
  const s = v.trim();
  let m = s.match(TIMESPAN);
  if (m) {
    const [, sign, d, h, mi, se] = m;
    const hours = (+d || 0) * 24 + +h + +mi / 60 + +se / 3600;
    return sign ? -hours : hours;
  }
  m = s.match(HRMIN);
  if (m && m.slice(1).some((x) => x !== undefined)) {
    const [d, h, mi, se] = m.slice(1).map((x) => +x || 0);
    return d * 24 + h + mi / 60 + se / 3600;
  }
  return null;
}

// Add a numeric <col>_hours twin for text columns that are mostly durations
export function addHourColumns(rows) {
  if (!rows.length) return rows;
  for (const col of columns(rows)) {
    const sample = rows.map((r) => r[col]).filter((v) => !isBlank(v)).slice(0, 50);
    if (!sample.length || !sample.every((v) => typeof v === 'string')) continue;
    const ok = sample.filter((v) => toHours(v) !== null).length;
    if (ok / sample.length >= 0.8) for (const r of rows) { const h = toHours(r[col]); r[`${col}_hours`] = h === null ? null : round(h, 2); }
  }
  return rows;
}

export function valueCounts(rows, col) {
  const m = new Map();
  for (const r of rows) { const v = r[col]; if (isBlank(v) || v === '') continue; const k = String(v); m.set(k, (m.get(k) || 0) + 1); }
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}
export const nunique = (rows, col) => new Set(rows.map((r) => r[col]).filter((v) => !isBlank(v)).map(String)).size;
export const pick = (rows, cols) => rows.map((r) => Object.fromEntries(cols.map((c) => [c, r[c]])));
export const sum = (rows, col) => rows.reduce((a, r) => a + num0(r[col]), 0);
export const normName = (s) => String(s ?? '').replace(/[\s\-_]/g, '').toLowerCase();

export function sortBy(rows, col, desc = true) {
  const numeric = rows.some((r) => !Number.isNaN(num(r[col])));
  return [...rows].sort((a, b) => {
    let x = a[col], y = b[col];
    if (numeric) { x = num(x); y = num(y); if (Number.isNaN(x)) return 1; if (Number.isNaN(y)) return -1; }
    else { x = String(x ?? ''); y = String(y ?? ''); }
    return (x < y ? -1 : x > y ? 1 : 0) * (desc ? -1 : 1);
  });
}

// run fn over items with at most n in flight
export async function pmap(items, n, fn) {
  const out = new Array(items.length); let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); }
  }));
  return out;
}

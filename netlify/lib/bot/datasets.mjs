// Keeps API results on the server so the AI works with summaries, not huge JSON.
// Every fetch becomes a dataset; the AI can filter / group / aggregate it and export to Excel.
import { flatten, addHourColumns, columns, num, round, isBlank, sortBy } from './table.mjs';
import { buildXlsx } from './xlsx.mjs';

const PREVIEW_ROWS = 15;
const FULL_RETURN_LIMIT = 40;
let seq = 0;
const newId = () => `ds_${(Date.now() % 1e6).toString(36)}${(seq++).toString(36)}`;

export class DatasetStore {
  // saveFile(filename, bytes) -> Promise<url>
  constructor(saveFile) { this.frames = new Map(); this.labels = new Map(); this.saveFile = saveFile; }

  add(rows, label) { return this.summary(this.addRows(addHourColumns(flatten(rows)), label)); }
  addRows(rows, label) { const id = newId(); this.frames.set(id, rows); this.labels.set(id, label); return id; }

  summary(id) {
    const rows = this.frames.get(id); const full = rows.length <= FULL_RETURN_LIMIT;
    const out = { dataset_id: id, label: this.labels.get(id), row_count: rows.length, columns: columns(rows), rows: full ? rows : rows.slice(0, PREVIEW_ROWS) };
    if (!full) out.note = `Only the first ${PREVIEW_ROWS} of ${rows.length} rows are shown. Use analyze_dataset to filter/aggregate the full data; never extrapolate from the preview.`;
    return out;
  }
  get(id) {
    if (!this.frames.has(id)) throw new Error(`Unknown dataset_id '${id}'. Datasets only last for the current question; fetch the data again.`);
    return this.frames.get(id);
  }

  analyze(id, { filters, group_by, aggregations, sort_by, descending = true, limit, columns: keep } = {}) {
    let rows = this.get(id).map((r) => ({ ...r }));
    const cols = columns(rows);
    for (const f of filters || []) {
      const col = f.column, op = f.op || 'eq', val = f.value;
      if (!cols.includes(col)) throw new Error(`Column '${col}' not in dataset. Columns: ${cols.join(', ')}`);
      rows = rows.filter((r) => {
        const v = r[col];
        if (['gt', 'gte', 'lt', 'lte'].includes(op)) {
          let left = num(v), right = num(val);
          if (Number.isNaN(right) || Number.isNaN(left)) { left = String(v ?? ''); right = String(val); }
          return op === 'gt' ? left > right : op === 'gte' ? left >= right : op === 'lt' ? left < right : left <= right;
        }
        if (op === 'contains') return String(v ?? '').toLowerCase().includes(String(val).toLowerCase());
        if (op === 'in') { const list = (Array.isArray(val) ? val : String(val ?? '').split(',')).map((x) => String(x).trim().toLowerCase()); return list.includes(String(v ?? '').trim().toLowerCase()); }
        if (op === 'ne') return String(v ?? '') !== String(val);
        return String(v ?? '').toLowerCase() === String(val).toLowerCase();
      });
    }
    const agg = (list, col, func) => {
      if (func === 'count') return list.filter((r) => !isBlank(r[col])).length;
      if (func === 'nunique') return new Set(list.map((r) => r[col]).filter((x) => !isBlank(x)).map(String)).size;
      const ns = list.map((r) => num(r[col])).filter((n) => !Number.isNaN(n));
      if (!ns.length) return null;
      if (func === 'sum') return round(ns.reduce((a, b) => a + b, 0));
      if (func === 'mean') return round(ns.reduce((a, b) => a + b, 0) / ns.length);
      if (func === 'min') return Math.min(...ns);
      if (func === 'max') return Math.max(...ns);
      throw new Error(`Unknown aggregation '${func}'`);
    };
    if (group_by?.length) {
      const aggs = aggregations?.length ? aggregations : [{ column: group_by[0], func: 'count' }];
      const groups = new Map();
      for (const r of rows) { const k = JSON.stringify(group_by.map((g) => r[g] ?? null)); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(r); }
      rows = [...groups.entries()].map(([k, list]) => {
        const o = Object.fromEntries(group_by.map((g, i) => [g, JSON.parse(k)[i]]));
        for (const a of aggs) o[`${a.column}_${a.func}`] = agg(list, a.column, a.func);
        return o;
      });
    } else if (aggregations?.length) {
      rows = [Object.fromEntries(aggregations.map((a) => [`${a.column}_${a.func}`, agg(rows, a.column, a.func)]))];
    }
    if (keep?.length) rows = rows.map((r) => Object.fromEntries(keep.filter((c) => c in r).map((c) => [c, r[c]])));
    if (sort_by && rows.length && sort_by in rows[0]) rows = sortBy(rows, sort_by, descending);
    if (limit) rows = rows.slice(0, +limit);
    return this.summary(this.addRows(rows, `Analysis of ${this.labels.get(id)}`));
  }

  // tables: [{ id, name, columns?, headers? }]
  async exportExcel(ids, filename, sheetNames) {
    const sheets = ids.map((id, i) => {
      const t = typeof id === 'object' ? id : { id };
      const rows = this.get(t.id);
      return { name: sheetNames?.[i] || t.name || this.labels.get(t.id), columns: t.columns || columns(rows), headers: t.headers, rows };
    });
    const safe = (String(filename || 'report').replace(/[^A-Za-z0-9_\- ]/g, '').trim().replace(/\s+/g, '_') || 'report').slice(0, 60);
    return this.saveFile(`${safe}.xlsx`, buildXlsx(sheets));
  }
}

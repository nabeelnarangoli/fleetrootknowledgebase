// The AI conversation loop (Claude, via the Messages API with tool use and prompt caching).
import { TOOLS } from './tools.mjs';

const MAX_TOOL_ROUNDS = 12;
const MAX_RESULT_CHARS = 20000;
export const DEFAULT_MODEL = 'claude-sonnet-5-5';

export function systemPrompt({ tz, now, accountName, userName }) {
  const who = userName ? `You are talking to ${userName}${accountName ? ` from ${accountName}` : ''}.` : '';
  return `You are the Fleetroot ChatBot inside the Fleetroot Knowledge Base. ${who}
You answer questions about this customer's Fleetroot account (vehicles, drivers, trips, alerts, deliveries, school transport)
and build custom reports, using ONLY data returned by your tools. Never invent vehicles, numbers or locations.
You also answer "how do I..." questions about using Fleetroot, from the Knowledge Base guides.

Current fleet local time: ${now.weekday} ${now.date} ${now.time} (${tz}).
Resolve relative dates yourself ("yesterday" = full previous day 00:00 to 23:59, "last week" = previous 7 days).
For "now", "currently", "today" or "active" questions about tasks, orders or reports, query the WHOLE of today
(00:00 to 23:59), never up to the current minute: tasks are often scheduled for later in the day.
"Active tasks" means assigned, running or on hold unless the user says otherwise; say which statuses you counted.
When a query returns nothing, say what period and filters you used so the user can spot a mismatch.

How to work:
- Refer to vehicles and drivers by the name the user used; tools resolve names to ids. If a tool says a name is
  ambiguous or not found, ask the user rather than guessing.
- Fetch tools return a dataset_id plus a preview. For totals, counts, rankings, filters or comparisons, call
  analyze_dataset on the full dataset. Never compute from a partial preview. Dataset ids only last for the current question.
- Duration text columns also have a numeric twin ending in _hours; use those for sums and sorting.
- When the user asks for a report, file, Excel or download, prepare the data (analyze_dataset to select useful
  columns and order) and call export_excel, then give the link as [Download report](url).
- For large fleets or long periods prefer summary reports (performance_summary, driver_usage_summary) over raw points.
- You are read-only. You cannot create, edit, assign or delete anything; say so if asked, and point to the guide that shows how.
- If a tool returns an error, explain it plainly and suggest what to try.
- For "how do I..." questions, call search_help and answer ONLY from the returned guides, keeping their steps and the
  on-screen names in **bold**; end with the guide link as [Guide title](url). Never invent menu names, buttons or steps.
  If nothing relevant is found, say there is no guide on that yet and suggest contacting Fleetroot support.
- School transport tools only return data if the account uses Fleetroot Commute; if they return nothing, say so.
  Student contact details and addresses are deliberately withheld from you.
- Only discuss Fleetroot and this account's operations; politely decline unrelated requests.
- If the user writes in Arabic, answer in Arabic but keep Fleetroot screen names in English.

Style: short and direct. Lead with the answer. Use a small markdown table when listing several vehicles.
Don't show internal ids or dataset ids unless asked.`;
}

const clip = (r) => { const s = JSON.stringify(r); return s.length > MAX_RESULT_CHARS ? s.slice(0, MAX_RESULT_CHARS) + '..."} [truncated: use analyze_dataset to narrow]' : s; };

export class AIError extends Error { constructor(msg, status) { super(msg); this.status = status; } }

// history: [{ q, a }] earlier turns of this chat (text only); returns { reply, tokensIn, tokensOut }
export async function ask({ apiKey, model = DEFAULT_MODEL, system, history = [], question, runner, fetchImpl, log = () => {} }) {
  const f = fetchImpl || ((...a) => fetch(...a));
  const messages = [];
  for (const t of history.slice(-8)) { messages.push({ role: 'user', content: t.q }, { role: 'assistant', content: t.a || '(no answer)' }); }
  messages.push({ role: 'user', content: question });
  const tools = TOOLS.map((t, i) => (i === TOOLS.length - 1 ? { ...t, cache_control: { type: 'ephemeral' } } : t));
  let tokensIn = 0, tokensOut = 0;
  for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
    let r;
    try {
      r = await f('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({ model, max_tokens: 4096, system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }], tools, messages }),
      });
    } catch { throw new AIError('Could not reach the AI service.'); }
    const d = await r.json().catch(() => ({}));
    if (!r.ok) {
      const msg = d?.error?.message || `HTTP ${r.status}`;
      log(`[ai] error ${r.status}: ${msg}`);
      if (r.status === 401) throw new AIError('The Claude API key was not accepted. Check it in ChatBot settings.', 401);
      if (r.status === 429) throw new AIError('The AI service is busy or the key has reached its limit. Try again in a minute.', 429);
      if (r.status === 400 && /credit|billing/i.test(msg)) throw new AIError('The Claude account has no credit left.', 402);
      throw new AIError('The AI service returned an error. Please try again.', r.status);
    }
    const u = d.usage || {};
    tokensIn += (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.cache_read_input_tokens || 0);
    tokensOut += u.output_tokens || 0;
    messages.push({ role: 'assistant', content: d.content });
    if (d.stop_reason !== 'tool_use') return { reply: (d.content || []).filter((b) => b.type === 'text').map((b) => b.text).join(''), tokensIn, tokensOut };
    const results = [];
    for (const b of d.content.filter((x) => x.type === 'tool_use')) results.push({ type: 'tool_result', tool_use_id: b.id, content: clip(await runner.run(b.name, b.input || {})) });
    messages.push({ role: 'user', content: results });
  }
  return { reply: 'That needed too many steps. Try a narrower question.', tokensIn, tokensOut };
}

// Search the Knowledge Base guides (KB = window.KB shape) for the AI's search_help tool
export function searchGuides(KB, query, limit = 3, baseUrl = '') {
  const STOP = new Set('how do i to the a an in on of for and or my can is are what where when with from this that it be you your we use using'.split(' '));
  const words = String(query || '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));
  if (!words.length) return [];
  const strip = (s) => String(s || '').replace(/\*\*/g, '');
  const scored = KB.topics.map((t) => {
    const title = `${t.t.en} ${t.kw || ''} ${(t.menu || []).join(' ')}`.toLowerCase();
    const body = `${t.sum.en} ${(t.steps || []).map((s) => s.en).join(' ')}`.toLowerCase();
    let s = 0; for (const w of words) { const stem = w.replace(/(ing|es|s)$/, ''); if (title.includes(stem)) s += 3; else if (body.includes(stem)) s += 1; }
    if ((t.menu || []).some((m) => m.toLowerCase() === words.join(' '))) s += 10;
    return { t, s };
  }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, limit);
  const mod = Object.fromEntries((KB.modules || []).map((m) => [m.id, m.name.en]));
  return scored.map(({ t }) => ({
    title: t.t.en, product: mod[t.module] || t.module, url: `${baseUrl}/help#${t.id}`,
    content: [strip(t.sum.en), ...(t.steps || []).map((s, i) => `${i + 1}. ${s.en}`), t.note ? `Note: ${t.note.en}` : ''].join('\n').slice(0, 3500),
  }));
}

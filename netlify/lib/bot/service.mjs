// Runs one ChatBot request: load the menu, run a menu button, or answer a typed (AI) question.
// Storage, encryption and limits are handled by the caller (Netlify worker or the browser preview).
import { DatasetStore } from './datasets.mjs';
import { ToolRunner } from './tools.mjs';
import * as guided from './guided.mjs';
import { ask, systemPrompt, searchGuides, DEFAULT_MODEL } from './agent.mjs';

export { guided, DEFAULT_MODEL };

// fr: FleetrootClient. saveFile(name, bytes) -> url. getKB() -> KB object. ai: { apiKey, model } or null.
export async function runRequest({ kind, input = {}, fr, saveFile, getKB, ai, history = [], userName, products, baseUrl = '', log = () => {} }) {
  const store = new DatasetStore(saveFile);
  const runner = new ToolRunner(fr, store, { log, searchHelp: async (q, n) => searchGuides(await getKB(), q, n, baseUrl) });
  if (kind === 'options') return { ...(await guided.options(fr, products)), menu_size: guided.MENU_SIZE };
  if (kind === 'menu') {
    try { return await guided.run(runner, input); } catch (e) { if (e instanceof guided.GuidedError) return { error: e.message }; throw e; }
  }
  if (kind === 'ask') {
    const question = String(input.message || '').trim().slice(0, 2000);
    if (!question) return { error: 'Type a question first.' };
    const system = systemPrompt({ tz: fr.tz, now: fr.now(), accountName: input.company, userName });
    const r = await ask({ apiKey: ai.apiKey, model: ai.model || DEFAULT_MODEL, system, history, question, runner, log, fetchImpl: ai.fetchImpl });
    return { reply: r.reply, downloads: runner.downloads, tokensIn: r.tokensIn, tokensOut: r.tokensOut, fleetrootCalls: fr.calls };
  }
  return { error: 'Unknown request.' };
}

// Quick key check used by the setup screen: an invalid key fails with status 403/404/401.
export async function testConnection(fr) {
  const out = { ok: true, vehicles: null, drivers: null };
  try { out.vehicles = ((await fr.call('get_all_vehicles')) || []).length; }
  catch (e) { if ([401, 403, 404].includes(e.status)) return { ok: false, error: 'Fleetroot did not accept this API key. Copy it again from Setting → Integrations → API Key, and check you picked the right server.' }; out.note = e.message; }
  return out;
}

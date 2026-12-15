// Netlify Background Function: runs one Fleetroot ChatBot job (menu report or AI question) for up to 15 minutes.
// Started by /api/bot/run with a signed job id; writes the result to the "botjobs" store for the browser to collect.
import { getStore } from '@netlify/blobs';
import { runJob } from '../lib/bot-server.mjs';

const KEYS = ['ADMIN_PASSWORD', 'SESSION_SECRET', 'SITE_URL', 'ANTHROPIC_API_KEY', 'BOT_ENCRYPTION_KEY'];
const readEnv = (k) => (globalThis.Netlify?.env?.get?.(k)) ?? process.env[k];

export default async (req) => {
  let body = {}; try { body = await req.json(); } catch {}
  if (!body.id || !body.sig) return;
  await runJob({
    getStore: (name) => getStore({ name, consistency: 'strong' }),
    env: () => Object.fromEntries(KEYS.map((k) => [k, readEnv(k)])),
    jobId: String(body.id), sig: String(body.sig),
    origin: readEnv('SITE_URL') || new URL(req.url).origin,
  });
};

export const config = { background: true, path: '/internal/bot-worker' };

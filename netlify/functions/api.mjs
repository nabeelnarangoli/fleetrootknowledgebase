// Netlify Function: every request to /api/* lands here.
import { getStore } from '@netlify/blobs';
import { createHandler } from '../lib/handler.mjs';

const KEYS = ['ADMIN_PASSWORD', 'SESSION_SECRET', 'SITE_URL', 'BREVO_API_KEY', 'RESEND_API_KEY', 'MAIL_FROM', 'MAIL_FROM_NAME', 'ANTHROPIC_API_KEY', 'BOT_ENCRYPTION_KEY'];
const readEnv = (k) => (globalThis.Netlify?.env?.get?.(k)) ?? process.env[k];

let origin = '';
const handler = createHandler({
  getStore: (name) => getStore({ name, consistency: 'strong' }),
  env: () => Object.fromEntries(KEYS.map((k) => [k, readEnv(k)])),
  // ChatBot requests run in the background function (up to 15 minutes); the browser polls for the result
  startJob: async (id, sig) => {
    const r = await fetch(`${origin}/internal/bot-worker`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id, sig }) });
    if (r.status >= 400) throw new Error('Could not start the ChatBot job (' + r.status + ').');
  },
});

export default async (req) => { origin = readEnv('SITE_URL') || new URL(req.url).origin; return handler(req); };

export const config = { path: '/api/*' };

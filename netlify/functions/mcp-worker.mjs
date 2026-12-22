// Netlify Background Function: runs one Fleetroot connector (MCP) tool call for up to 15 minutes.
import { getStore } from '@netlify/blobs';
import { runMcpJob } from '../lib/mcp.mjs';

const KEYS = ['ADMIN_PASSWORD', 'SESSION_SECRET', 'SITE_URL', 'BOT_ENCRYPTION_KEY'];
const readEnv = (k) => (globalThis.Netlify?.env?.get?.(k)) ?? process.env[k];

export default async (req) => {
  let body = {}; try { body = await req.json(); } catch {}
  if (!body.id || !body.sig) return;
  await runMcpJob({
    getStore: (name) => getStore({ name, consistency: 'strong' }),
    env: () => Object.fromEntries(KEYS.map((k) => [k, readEnv(k)])),
    jobId: String(body.id), sig: String(body.sig),
    origin: readEnv('SITE_URL') || new URL(req.url).origin,
  });
};

export const config = { background: true, path: '/internal/mcp-worker' };

// Netlify Function: the Fleetroot connector for Claude and ChatGPT (MCP at /mcp) and its OAuth sign-in.
import { getStore } from '@netlify/blobs';
import { createMcpHandler } from '../lib/mcp.mjs';

const KEYS = ['ADMIN_PASSWORD', 'SESSION_SECRET', 'SITE_URL', 'BOT_ENCRYPTION_KEY'];
const readEnv = (k) => (globalThis.Netlify?.env?.get?.(k)) ?? process.env[k];

let origin = '';
const handler = createMcpHandler({
  getStore: (name) => getStore({ name, consistency: 'strong' }),
  env: () => Object.fromEntries(KEYS.map((k) => [k, readEnv(k)])),
  // Fleetroot calls run in the background function, so long reports never time out
  startJob: async (id, sig) => {
    const r = await fetch(`${origin}/internal/mcp-worker`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id, sig }) });
    if (r.status >= 400) throw new Error('Could not start the job (' + r.status + ').');
  },
});

export default async (req) => { origin = readEnv('SITE_URL') || new URL(req.url).origin; return handler(req); };

export const config = {
  path: ['/mcp', '/oauth/*', '/.well-known/oauth-protected-resource', '/.well-known/oauth-protected-resource/*', '/.well-known/oauth-authorization-server', '/.well-known/oauth-authorization-server/*', '/.well-known/openid-configuration'],
};

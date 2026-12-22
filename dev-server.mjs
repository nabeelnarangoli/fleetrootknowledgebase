// Local test server: `ADMIN_PASSWORD=test123 DEV_MAIL_LOG=1 node dev-server.mjs` then open http://localhost:8888
// Serves /public and runs the same API code as Netlify, saving data as JSON files in ./.data
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHandler } from './netlify/lib/handler.mjs';
import { runJob } from './netlify/lib/bot-server.mjs';
import { createMcpHandler, runMcpJob } from './netlify/lib/mcp.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const pub = path.join(root, 'public');
const dataDir = path.join(root, '.data');
const PORT = Number(process.env.PORT || 8888);

function fileStore(name) {
  const dir = path.join(dataDir, name);
  fs.mkdirSync(dir, { recursive: true });
  const f = (k) => path.join(dir, encodeURIComponent(k) + '.json');
  return {
    async get(k) { try { return JSON.parse(fs.readFileSync(f(k), 'utf8')); } catch { return null; } },
    async setJSON(k, v) { fs.writeFileSync(f(k), JSON.stringify(v)); },
    async delete(k) { try { fs.unlinkSync(f(k)); } catch {} },
    async list({ prefix = '' } = {}) { return { blobs: fs.readdirSync(dir).filter((x) => x.endsWith('.json')).map((x) => ({ key: decodeURIComponent(x.slice(0, -5)) })).filter((b) => b.key.startsWith(prefix)) }; },
    async set(k, bytes, { metadata } = {}) { fs.writeFileSync(f(k) + '.bin', Buffer.from(bytes)); fs.writeFileSync(f(k) + '.meta', JSON.stringify(metadata || {})); },
    async getWithMetadata(k) { try { const b = fs.readFileSync(f(k) + '.bin'); return { data: b.buffer.slice(b.byteOffset, b.byteOffset + b.length), metadata: JSON.parse(fs.readFileSync(f(k) + '.meta', 'utf8')) }; } catch { return null; } },
  };
}
// ChatBot: BOT_MOCK=1 uses a pretend Fleetroot account with sample data instead of api.fleetroot.com
const fleetrootFetch = process.env.BOT_MOCK ? (await import('./preview/mock-fleetroot.mjs')).mockFetch : undefined;
const handler = createHandler({
  getStore: fileStore, env: () => process.env, fleetrootFetch,
  startJob: async (id, sig) => { setTimeout(() => runJob({ getStore: fileStore, env: () => process.env, jobId: id, sig, origin: `http://localhost:${PORT}`, fleetrootFetch }).catch(console.error), 10); },
});
// Claude / ChatGPT connector (MCP + OAuth)
const mcp = createMcpHandler({
  getStore: fileStore, env: () => process.env, fleetrootFetch,
  startJob: async (id, sig) => { setTimeout(() => runMcpJob({ getStore: fileStore, env: () => process.env, jobId: id, sig, origin: `http://localhost:${PORT}`, fleetrootFetch }).catch(console.error), 10); },
});
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const isMcp = url.pathname === '/mcp' || url.pathname.startsWith('/oauth/') || url.pathname.startsWith('/.well-known/oauth') || url.pathname.startsWith('/.well-known/openid');
  if (url.pathname.startsWith('/api/') || isMcp) {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const r = await (isMcp ? mcp : handler)(new Request(url, { method: req.method, headers: req.headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks) }));
    res.writeHead(r.status, Object.fromEntries(r.headers));
    res.end(Buffer.from(await r.arrayBuffer()));
    return;
  }
  let p = path.normalize(path.join(pub, decodeURIComponent(url.pathname)));
  if (!p.startsWith(pub)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!fs.existsSync(p) && fs.existsSync(p + '.html')) p += '.html';
  if (!fs.existsSync(p)) { res.writeHead(404); return res.end('Not found'); }
  res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
}).listen(PORT, () => console.log(`Fleetroot Knowledge Base running at http://localhost:${PORT}`));

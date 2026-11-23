import { defineConfig, loadEnv } from 'vite';

// A tiny server-side endpoint: POST /api/ai
//
// The browser sends { messages, temperature? }. This middleware adds the
// model, the reasoning effort and your API key (from .env) and forwards the
// request to ResetData.
// The key stays here on the dev server. It is never sent to the browser.
function resetDataProxy(env) {
  return {
    name: 'resetdata-proxy',
    configureServer(server) {
      server.middlewares.use('/api/ai', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          return res.end('Use POST');
        }
        if (!env.RESETDATA_API_KEY || !env.RESETDATA_BASE_URL || !env.RESETDATA_MODEL) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          return res.end(JSON.stringify({ error: 'Missing RESETDATA_* settings in .env (see .env.example)' }));
        }

        try {
          const body = JSON.parse(await readBody(req));
          const upstream = await fetch(`${env.RESETDATA_BASE_URL.replace(/\/$/, '')}/chat/completions`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${env.RESETDATA_API_KEY}`,
            },
            body: JSON.stringify({
              ...body,
              model: env.RESETDATA_MODEL,
              ...(env.RESETDATA_REASONING_EFFORT && { reasoning_effort: env.RESETDATA_REASONING_EFFORT }),
            }),
            signal: AbortSignal.timeout(30000),
          });
          res.statusCode = upstream.status;
          res.setHeader('Content-Type', 'application/json');
          res.end(await upstream.text());
        } catch (err) {
          res.statusCode = 502;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: `Could not reach ResetData: ${err.message}` }));
        }
      });
    },
  };
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => (data += chunk));
    req.on('end', () => resolve(data || '{}'));
    req.on('error', reject);
  });
}

export default defineConfig(({ mode }) => {
  // '' = load every variable from .env, not only VITE_-prefixed ones.
  // These stay on the server; only VITE_-prefixed variables ever reach the browser.
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [resetDataProxy(env)],
    test: {
      environment: 'jsdom',
    },
  };
});

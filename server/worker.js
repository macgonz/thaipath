// ThaiPath Talk server — a Cloudflare Worker that lets the app talk to Google Gemini
// without putting the API key inside the app.
//
// Settings (Cloudflare › your worker › Settings › Variables and Secrets):
//   GEMINI_KEY  (Secret, required)  your Gemini API key from aistudio.google.com
//   MODELS      (Text, optional)    models to try in order, comma-separated.
//                                   Default: gemini-2.5-flash-lite, gemini-3.1-flash-lite, gemini-flash-lite-latest,
//                                            gemini-2.5-flash, gemini-3.5-flash, gemini-flash-latest
//   (MODEL from older versions still works: it is tried first.)
//
// The app calls:  POST https://<your-worker>.workers.dev/chat   body: {"prompt": "..."}
// It answers:     {"text": "...", "model": "..."}   or   {"error": "..."} with an HTTP error status.
// Open https://<your-worker>.workers.dev/test in a browser to check the setup.

// Fast models first (Flash-Lite answers without a thinking step), bigger Flash models as backups.
const DEFAULT_MODELS = ['gemini-2.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-flash-lite-latest', 'gemini-2.5-flash', 'gemini-3.5-flash', 'gemini-flash-latest'];
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'content-type, x-thaipath',
  'Access-Control-Max-Age': '86400',
};
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json', ...CORS } });
const models = (env) => {
  const list = (env.MODELS ? String(env.MODELS).split(',') : DEFAULT_MODELS).map((m) => m.trim()).filter(Boolean);
  if (env.MODEL) list.unshift(String(env.MODEL).trim());
  return [...new Set(list)];
};

// Ask Gemini, moving on to the next model when one is busy (503), rate-limited (429) or missing (404).
async function ask(env, prompt, wantJson) {
  const key = String(env.GEMINI_KEY || '').trim();
  const tried = [];
  let limited = false;
  for (const model of models(env)) {
    const call = (thinking) => {
      const gc = wantJson ? { temperature: 0.8, maxOutputTokens: 2048, responseMimeType: 'application/json' } : { maxOutputTokens: 200 };
      if (thinking) gc.thinkingConfig = thinking;
      return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: gc }),
      });
    };
    // Keep thinking to a minimum: it is what makes replies slow.
    const thinking = /lite/.test(model) ? null : /2\.5/.test(model) ? { thinkingBudget: 0 } : { thinkingLevel: 'low' };
    let r;
    try {
      r = await call(thinking);
      if (r.status === 400 && thinking) r = await call(null); // this model doesn't accept that setting: ask normally
    } catch (e) { tried.push({ model, error: 'unreachable' }); continue; }
    if (r.ok) {
      const d = await r.json();
      const cand = d.candidates && d.candidates[0];
      const text = cand && cand.content && Array.isArray(cand.content.parts) ? cand.content.parts.map((p) => p.text || '').join('') : '';
      if (text) return { text, model, tried };
      tried.push({ model, status: 200, error: 'empty', reason: (cand && cand.finishReason) || 'none' });
      continue;
    }
    const detail = (await r.text()).slice(0, 300);
    tried.push({ model, status: r.status, detail });
    console.log('Gemini', model, r.status, detail);
    if (r.status === 429) limited = true;
    if (![429, 500, 503, 404].includes(r.status)) break; // e.g. 400/403: a key or request problem, other models won't help
  }
  return { error: limited ? 'rate_limited' : 'upstream', tried };
}

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    const url = new URL(req.url);
    if (req.method === 'GET' && url.pathname === '/test') {
      if (!env.GEMINI_KEY) return json({ ok: false, problem: 'GEMINI_KEY is not set in Settings › Variables and Secrets' });
      const r = await ask(env, 'Reply with just: สวัสดีค่ะ', false);
      return json({ ok: !!r.text, answeredBy: r.model || null, answer: r.text || null, tried: r.tried, error: r.error || null });
    }
    if (req.method === 'GET') return json({ ok: true, service: 'ThaiPath Talk', keySet: !!env.GEMINI_KEY, models: models(env), test: url.origin + '/test' });
    if (req.method !== 'POST' || url.pathname !== '/chat') return json({ error: 'not_found' }, 404);
    if (req.headers.get('x-thaipath') !== 'v2') return json({ error: 'forbidden' }, 403);
    if (!env.GEMINI_KEY) return json({ error: 'no_key' }, 500);

    let body;
    try { body = await req.json(); } catch (e) { return json({ error: 'bad_json' }, 400); }
    const prompt = typeof body.prompt === 'string' ? body.prompt : '';
    if (!prompt || prompt.length > 24000) return json({ error: 'bad_prompt' }, 400);

    const r = await ask(env, prompt, true);
    if (r.text) return json({ text: r.text, model: r.model });
    return json({ error: r.error, tried: r.tried }, r.error === 'rate_limited' ? 429 : 502);
  },
};

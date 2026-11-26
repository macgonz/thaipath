// ThaiPath Talk server — a Cloudflare Worker that lets the app talk to Google Gemini
// without putting the API key inside the app.
//
// Settings (Cloudflare › your worker › Settings › Variables and Secrets):
//   GEMINI_KEY  (Secret, required)  your Gemini API key from aistudio.google.com
//   MODEL       (Text, optional)    Gemini model id; default "gemini-flash-latest"
//
// The app calls:  POST https://<your-worker>.workers.dev/chat   body: {"prompt": "..."}
// It answers:     {"text": "..."}   or   {"error": "..."} with an HTTP error status.

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'content-type, x-thaipath',
  'Access-Control-Max-Age': '86400',
};
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json', ...CORS } });

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    const url = new URL(req.url);
    if (req.method === 'GET') return json({ ok: true, service: 'ThaiPath Talk', keySet: !!env.GEMINI_KEY, model: env.MODEL || 'gemini-flash-latest' });
    if (req.method !== 'POST' || url.pathname !== '/chat') return json({ error: 'not_found' }, 404);
    if (req.headers.get('x-thaipath') !== 'v2') return json({ error: 'forbidden' }, 403);
    if (!env.GEMINI_KEY) return json({ error: 'no_key' }, 500);

    let body;
    try { body = await req.json(); } catch (e) { return json({ error: 'bad_json' }, 400); }
    const prompt = typeof body.prompt === 'string' ? body.prompt : '';
    if (!prompt || prompt.length > 24000) return json({ error: 'bad_prompt' }, 400);

    const model = env.MODEL || 'gemini-flash-latest';
    let r;
    try {
      r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_KEY },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.8, maxOutputTokens: 4096, responseMimeType: 'application/json' },
        }),
      });
    } catch (e) { return json({ error: 'upstream_unreachable' }, 502); }

    if (r.status === 429) return json({ error: 'rate_limited' }, 429);
    if (!r.ok) { const detail = (await r.text()).slice(0, 400); return json({ error: 'upstream', status: r.status, detail }, 502); }
    const d = await r.json();
    const cand = d.candidates && d.candidates[0];
    const text = cand && cand.content && Array.isArray(cand.content.parts) ? cand.content.parts.map((p) => p.text || '').join('') : '';
    if (!text) return json({ error: 'empty', reason: (cand && cand.finishReason) || (d.promptFeedback && d.promptFeedback.blockReason) || 'none' }, 502);
    return json({ text });
  },
};

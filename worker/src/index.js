/**
 * MedES · servidor de IA (Cloudflare Worker)
 * La app envía { messages:[{role,content}], stream } y este Worker llama a la API de Claude
 * con TU clave, que se guarda como secreto en Cloudflare y nunca llega al navegador.
 *
 * Variables (Cloudflare → tu Worker → Settings → Variables and Secrets):
 *   ANTHROPIC_API_KEY  (Secret, obligatorio)  tu clave de console.anthropic.com
 *   ALLOWED_ORIGINS    webs que pueden usarlo, separadas por comas, p. ej. https://tu-usuario.github.io
 *   MODEL              modelo de Claude (por defecto claude-haiku-5-5, el más económico)
 *   MAX_TOKENS         longitud máxima de cada respuesta (por defecto 2000)
 *   DAILY_LIMIT        consultas por persona (IP) y día (por defecto 60). Necesita el KV "RATE".
 * KV opcional (recomendado): crea un KV namespace y vincúlalo con el nombre RATE.
 */
const SYSTEM = `You are the AI inside MedES, an educational app for medical, nursing and health-science students.
Only help with medicine, health sciences and studying them. Politely decline unrelated requests.
This is education, not medical care: if someone describes their own symptoms or asks for personal treatment,
give general information and recommend seeing a health professional; for emergencies, tell them to call local emergency services.`;
const MAX_MSG_CHARS = 12000, MAX_TOTAL_CHARS = 60000, MAX_MSGS = 16;

const json = (obj, status, headers) =>
  new Response(JSON.stringify(obj), { status, headers: { ...headers, 'content-type': 'application/json' } });

export default {
  async fetch(req, env, ctx) {
    const origin = req.headers.get('Origin') || '';
    const allowed = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
    const originOk = allowed.length === 0 || allowed.includes(origin);
    const cors = {
      'Access-Control-Allow-Origin': originOk ? (origin || '*') : 'null',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin',
    };
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405, cors);
    if (!originOk) return json({ error: 'forbidden' }, 403, cors);
    if (!env.ANTHROPIC_API_KEY) return json({ error: 'not_configured' }, 500, cors);

    // Límite diario por IP (si existe el KV "RATE")
    if (env.RATE) {
      const ip = req.headers.get('CF-Connecting-IP') || 'unknown';
      const key = `${new Date().toISOString().slice(0, 10)}:${ip}`;
      const used = parseInt((await env.RATE.get(key)) || '0', 10);
      if (used >= parseInt(env.DAILY_LIMIT || '60', 10)) return json({ error: 'rate_limited' }, 429, cors);
      ctx.waitUntil(env.RATE.put(key, String(used + 1), { expirationTtl: 60 * 60 * 26 }));
    }

    let body;
    try { body = await req.json(); } catch { return json({ error: 'bad_request' }, 400, cors); }
    let messages = (Array.isArray(body.messages) ? body.messages : [])
      .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
      .slice(-MAX_MSGS)
      .map(m => ({ role: m.role, content: m.content.slice(0, MAX_MSG_CHARS) }));
    while (messages.length && messages[0].role !== 'user') messages.shift();
    if (!messages.length) return json({ error: 'bad_request' }, 400, cors);
    if (messages.reduce((n, m) => n + m.content.length, 0) > MAX_TOTAL_CHARS) return json({ error: 'too_long' }, 413, cors);
    const stream = body.stream === true;

    const upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: env.MODEL || 'claude-haiku-5-5',
        max_tokens: parseInt(env.MAX_TOKENS || '2000', 10),
        system: SYSTEM,
        messages,
        stream,
      }),
    });
    if (!upstream.ok) {
      const code = upstream.status === 429 || upstream.status === 529 ? 'rate_limited' : 'upstream_error';
      return json({ error: code }, upstream.status === 429 || upstream.status === 529 ? 429 : 502, cors);
    }
    if (stream) {
      return new Response(upstream.body, {
        headers: { ...cors, 'content-type': 'text/event-stream; charset=utf-8', 'cache-control': 'no-cache' },
      });
    }
    const data = await upstream.json();
    const text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
    return json({ text }, 200, cors);
  },
};

// Handles the quote form. Every other request is served from dist/ as a static file.
const FIELDS = {
  name: ['Name', 120],
  email: ['Email', 200],
  phone: ['Phone', 40],
  business: ['Business Name', 200],
  address: ['Service Address', 250],
  contactMethod: ['Preferred Contact Method', 20],
  note: ['Message', 5000],
};
const FALLBACK = 'That didn’t go through. Please call (813) 921-5733 or email sales@crossroadstechnology.co.';
const reply = (status, body) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });

async function sendLead(lead, env) {
  if (!env.RESEND_API_KEY) throw new Error('RESEND_API_KEY is not set');
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: `Crossroads website <${env.LEADS_FROM}>`,
      to: [env.LEADS_TO],
      reply_to: lead.email,
      subject: `Quote request: ${lead.business || lead.name}`,
      text: Object.entries(FIELDS).filter(([key]) => lead[key]).map(([key, [label]]) => `${label}: ${lead[key]}`).join('\n'),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Resend returned ${response.status}: ${await response.text()}`);
}

async function contact(request, env) {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return reply(403, { ok: false, error: FALLBACK });
  if (Number(request.headers.get('content-length')) > 50_000) return reply(413, { ok: false, error: 'That message is too long.' });

  let data;
  try {
    const json = (request.headers.get('content-type') || '').includes('json');
    data = json ? await request.json() : Object.fromEntries(await request.formData());
  } catch {
    return reply(400, { ok: false, error: FALLBACK });
  }

  // Hidden field that people never see. Bots fill it in, so accept and discard.
  if (data?.website) return reply(200, { ok: true });

  const lead = {};
  for (const [key, [, max]] of Object.entries(FIELDS)) {
    let value = String(data?.[key] ?? '').trim().slice(0, max);
    if (key !== 'note') value = value.replace(/[\r\n]+/g, ' ');
    lead[key] = value;
  }
  if (!lead.name) return reply(400, { ok: false, error: 'Please enter your name.' });
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(lead.email)) return reply(400, { ok: false, error: 'Please enter a valid email address.' });

  if (env.RATE_LIMIT) {
    const { success } = await env.RATE_LIMIT.limit({ key: request.headers.get('cf-connecting-ip') || 'unknown' });
    if (!success) return reply(429, { ok: false, error: 'Too many requests. Please wait a minute, or call (813) 921-5733.' });
  }

  try {
    await sendLead(lead, env);
  } catch (error) {
    console.error('Lead email failed:', error.message);
    return reply(502, { ok: false, error: FALLBACK });
  }
  return reply(200, { ok: true });
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === '/api/contact') return contact(request, env);
    return env.ASSETS.fetch(request);
  },
};

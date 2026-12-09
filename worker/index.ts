// /api/audit: validates, stores the request in a Google Sheet, emails the founders. See docs/plan.md section 5.
// Static pages are served by Workers Static Assets. This Worker runs first only for /api/*.
import { FIELDS, validate } from './validate.ts';
import { appendRow, deleteOlderThan, type SheetsEnv } from './google.ts';

export interface Env extends SheetsEnv {
  ASSETS: { fetch: (r: Request) => Promise<Response> };
  EMAIL?: { send: (m: { to: string; from: string; subject: string; text: string }) => Promise<unknown> };
  RATE?: { limit: (o: { key: string }) => Promise<{ success: boolean }> };
  ALLOWED_ORIGINS: string; // comma-separated, e.g. https://groww-it.com
  NOTIFY_TO: string;
  MAIL_FROM: string;
  SALT: string;
  MOCK?: string; // "1" in local dev: skip Google and email, log instead
}

const MAX_BODY = 8 * 1024;
const headers = (extra: Record<string, string> = {}) => ({
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'content-security-policy': "default-src 'none'; frame-ancestors 'none'",
  ...extra,
});
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: headers({ 'content-type': 'application/json' }) });
const wantsJson = (r: Request) => (r.headers.get('accept') ?? '').includes('application/json');

async function hashKey(ip: string, salt: string) {
  const day = new Date().toISOString().slice(0, 10);
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${ip}|${day}|${salt}`));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

export async function handleAudit(request: Request, env: Env): Promise<Response> {
  const asJson = wantsJson(request);
  const fail = (status: number, message: string, errors?: unknown) =>
    asJson ? json({ ok: false, message, errors }, status)
      : new Response(`<!doctype html><meta charset="utf-8"><title>${message}</title><p style="font:18px system-ui;max-width:32rem;margin:3rem auto;padding:0 1rem">${message} <a href="/free-audit/">Go back</a> or <a href="/contact/">contact us</a>.</p>`, { status, headers: headers({ 'content-type': 'text/html; charset=utf-8' }) });

  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: headers({ allow: 'POST' }) });

  const origin = request.headers.get('origin');
  const allowed = env.ALLOWED_ORIGINS.split(',').map((s) => s.trim());
  if (!origin || !allowed.includes(origin)) return fail(403, 'This request did not come from our site.');

  const type = request.headers.get('content-type') ?? '';
  if (!type.includes('application/x-www-form-urlencoded')) return fail(415, 'Unsupported form type.');
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY) return fail(413, 'That message is too long.');
  const text = await request.text();
  if (text.length > MAX_BODY) return fail(413, 'That message is too long.');

  const params = new URLSearchParams(text);
  const input: Record<string, string> = {};
  for (const [k, v] of params) {
    if (!(FIELDS as readonly string[]).includes(k)) return fail(400, 'Unexpected form field.');
    input[k] = v;
  }

  // Honeypot: bots fill it. Pretend it worked and store nothing.
  if ((input.company ?? '') !== '') return asJson ? json({ ok: true }) : Response.redirect(new URL('/thank-you/', request.url).href, 303);

  if (env.RATE) {
    const key = await hashKey(request.headers.get('cf-connecting-ip') ?? 'unknown', env.SALT);
    if (!(await env.RATE.limit({ key })).success) return fail(429, 'Too many requests. Please try again in a minute.');
  }

  const result = validate(input);
  if (!result.ok) return fail(400, 'Please check the highlighted fields.', result.errors);
  const { name, whatsapp, website, problem } = result.value;

  const when = new Date().toISOString();
  let stored = false, emailed = false;
  if (env.MOCK === '1') {
    console.log('MOCK audit request', { when, name, whatsapp, website, problem });
    stored = true;
  } else {
    try { await appendRow(env, [when, name, whatsapp, website, problem, 'website', 'consent: yes']); stored = true; } catch (e) { console.error('sheet failed', String(e)); }
    try {
      if (!env.EMAIL) throw new Error('no email binding');
      await env.EMAIL.send({
        to: env.NOTIFY_TO,
        from: env.MAIL_FROM,
        subject: `New audit request: ${name.slice(0, 60)}`,
        text: `New free audit request\n\nName: ${name}\nWhatsApp: ${whatsapp}\nWebsite: ${website}\n\nProblem:\n${problem}\n\nReceived: ${when}\nSaved to sheet: ${stored ? 'yes' : 'NO, this email is the only copy'}\n`,
      });
      emailed = true;
    } catch (e) { console.error('email failed', String(e)); }
  }

  // Success only if at least one copy is safe. Otherwise the visitor keeps their text and gets a WhatsApp route.
  if (!stored && !emailed) return fail(502, 'We could not save your request. Please message us on WhatsApp instead.');
  return asJson ? json({ ok: true }) : Response.redirect(new URL('/thank-you/', request.url).href, 303);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/audit') return handleAudit(request, env);
    if (pathname.startsWith('/api/')) return new Response('Not found', { status: 404, headers: headers() });
    return env.ASSETS.fetch(request);
  },
  // Daily: delete requests older than 12 months (our privacy policy promises this).
  async scheduled(_c: unknown, env: Env): Promise<void> {
    if (env.MOCK === '1') return;
    const cutoff = new Date(); cutoff.setUTCFullYear(cutoff.getUTCFullYear() - 1);
    try { console.log('retention: deleted rows', await deleteOlderThan(env, cutoff)); } catch (e) { console.error('retention failed', String(e)); }
  },
};

// /api/audit: validates, stores the request in a Google Sheet, emails the founders. See docs/plan.md section 5.
// Static pages are served by Workers Static Assets. This Worker runs first so visitors outside India get dollar prices.
import { FIELDS, BOOK_FIELDS, validate, validateBooking, type Clean, type Booking } from './validate.ts';
import { appendRow, deleteOlderThan, type SheetsEnv } from './google.ts';

export interface Env extends SheetsEnv {
  ASSETS: { fetch: (r: Request) => Promise<Response> };
  EMAIL?: { send: (m: { to: string; from: string; subject: string; text: string }) => Promise<unknown> };
  RATE?: { limit: (o: { key: string }) => Promise<{ success: boolean }> };
  ALLOWED_ORIGINS: string; // comma-separated, e.g. https://groww-it.com
  NOTIFY_TO: string;
  MAIL_FROM: string;
  SALT: string;
  TURNSTILE_SECRET?: string; // Cloudflare Turnstile secret key (Worker secret)
  DESK_URL?: string; // our CRM's lead address. Unset = the desk is off and nothing changes
  DESK_KEY?: string; // its key (Worker secret)
  MOCK?: string; // "1" in local dev: skip Google and email, log instead
}

const MAX_BODY = 8 * 1024;
const headers = (extra: Record<string, string> = {}) => ({
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'content-security-policy': "default-src 'none'; frame-ancestors 'none'",
  'cross-origin-resource-policy': 'same-origin',
  'strict-transport-security': 'max-age=31536000',
  'permissions-policy': 'camera=(), microphone=(), geolocation=()',
  ...extra,
});
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: headers({ 'content-type': 'application/json' }) });
const wantsJson = (r: Request) => (r.headers.get('accept') ?? '').includes('application/json');

async function hashKey(ip: string, salt: string) {
  const day = new Date().toISOString().slice(0, 10);
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${ip}|${day}|${salt}`));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

type Spec<V> = {
  fields: readonly string[];
  check: (input: Record<string, string>, abroad: boolean) => { ok: true; value: V } | { ok: false; errors: Record<string, string> };
  row: (v: V, when: string) => string[];
  subject: (v: V) => string;
  body: (v: V, when: string, stored: boolean, desk: boolean | null) => string;
  desk: (v: V) => Record<string, unknown>;
  mock: string;
  back: string;
  phone: (v: V) => string;
};

// Shared path for every form: origin, size, field allow-list, honeypot, rate limit, validation, store, notify.
async function intake<V>(request: Request, env: Env, spec: Spec<V>): Promise<Response> {
  const asJson = wantsJson(request);
  const fail = (status: number, message: string, errors?: unknown) =>
    asJson ? json({ ok: false, message, errors }, status)
      : new Response(`<!doctype html><meta charset="utf-8"><title>${message}</title><p style="font:18px system-ui;max-width:32rem;margin:3rem auto;padding:0 1rem">${message} <a href="${spec.back}">Go back</a> or <a href="/contact/">contact us</a>.</p>`, { status, headers: headers({ 'content-type': 'text/html; charset=utf-8' }) });

  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: headers({ allow: 'POST' }) });

  const origin = request.headers.get('origin');
  const allowed = env.ALLOWED_ORIGINS.split(',').map((s) => s.trim());
  if (!origin || !allowed.includes(origin)) return fail(403, 'This request did not come from our site.');

  // Browsers always label cross-site requests. Anything not from our own pages is refused (CSRF and drive-by posts).
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin') return fail(403, 'This request did not come from our site.');

  const type = request.headers.get('content-type') ?? '';
  if (!type.includes('application/x-www-form-urlencoded')) return fail(415, 'Unsupported form type.');
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY) return fail(413, 'That message is too long.');
  const text = await request.text();
  if (text.length > MAX_BODY) return fail(413, 'That message is too long.');

  const params = new URLSearchParams(text);
  const input: Record<string, string> = {};
  for (const [k, v] of params) {
    if (!spec.fields.includes(k)) return fail(400, 'Unexpected form field.');
    input[k] = v;
  }

  // Honeypot: bots fill it. Pretend it worked and store nothing.
  if ((input.company ?? '') !== '') return asJson ? json({ ok: true }) : Response.redirect(new URL('/thank-you/', request.url).href, 303);

  if (env.RATE) {
    const key = await hashKey(request.headers.get('cf-connecting-ip') ?? 'unknown', env.SALT);
    if (!(await env.RATE.limit({ key })).success) return fail(429, 'Too many requests. Please try again in a minute.');
  }

  const country = visitorCountry(request, env);
  const result = spec.check(input, country !== '' && country !== 'IN');
  if (!result.ok) return fail(400, 'Please check the highlighted fields.', result.errors);
  const v = result.value;

  if (!(await verifyTurnstile(env, input['cf-turnstile-response'] ?? '', request.headers.get('cf-connecting-ip') ?? ''))) return fail(403, 'Please wait a moment for the security check to finish, then send again. Or message us on WhatsApp.');

  // A second limit per phone number, so one number cannot be used to flood the sheet or the inbox from many addresses.
  if (env.RATE && !(await env.RATE.limit({ key: await hashKey(`n:${spec.phone(v)}`, env.SALT) })).success) return fail(429, 'Too many requests. Please try again in a minute.');

  const when = new Date().toISOString();
  let stored = false, emailed = false, desk: boolean | null = null; // null = the desk is not switched on
  if (env.MOCK === '1') {
    console.log(spec.mock, { when, ...v });
    stored = true;
  } else {
    try { await appendRow(env, spec.row(v, when)); stored = true; } catch (e) { console.error('sheet failed', String(e)); }
    if (env.DESK_URL) desk = await sendToDesk(env, spec.desk(v)); // after the sheet, so a slow desk can never cost us a lead
    try {
      if (!env.EMAIL) throw new Error('no email binding');
      await env.EMAIL.send({ to: env.NOTIFY_TO, from: env.MAIL_FROM, subject: spec.subject(v), text: spec.body(v, when, stored, desk) });
      emailed = true;
    } catch (e) { console.error('email failed', String(e)); }
  }

  // Success only if at least one copy is safe. Otherwise the visitor keeps their text and gets a WhatsApp route.
  if (!stored && !emailed && !desk) return fail(502, 'We could not save your request. Please message us on WhatsApp instead.');
  return asJson ? json({ ok: true }) : Response.redirect(new URL('/thank-you/', request.url).href, 303);
}

// Cloudflare Turnstile: the browser proves it is a real visitor; we check the token with Cloudflare. Fails closed.
export async function verifyTurnstile(env: Env, token: string, ip: string): Promise<boolean> {
  if (env.MOCK === '1') return true;
  if (!env.TURNSTILE_SECRET || !token || token.length > 2048) return false;
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token, remoteip: ip }),
    });
    return res.ok && ((await res.json()) as { success?: boolean }).success === true;
  } catch { return false; }
}

// Hand the lead to our CRM. Never throws: the sheet and the email are the safety net.
export async function sendToDesk(env: Env, lead: Record<string, unknown>): Promise<boolean> {
  try {
    const res = await fetch(env.DESK_URL!, { method: 'POST', headers: { 'content-type': 'application/json', 'x-desk-key': env.DESK_KEY ?? '' }, body: JSON.stringify(lead), signal: AbortSignal.timeout(6000) });
    if (!res.ok) console.error('desk failed', res.status);
    return res.ok;
  } catch (e) { console.error('desk failed', String(e)); return false; }
}

// Every morning, from outside the server: is the CRM's lead address answering? It must refuse a wrong key (403).
// A server that is off cannot report itself, so this is the check that catches a silent failure.
export async function checkDesk(env: Env): Promise<boolean> {
  let status = 'no answer';
  try {
    const res = await fetch(env.DESK_URL!, { method: 'POST', headers: { 'x-desk-key': 'health-check' }, signal: AbortSignal.timeout(10000) });
    if (res.status === 403) return true;
    status = String(res.status);
  } catch { /* status already says no answer */ }
  try { await env.EMAIL?.send({ to: env.NOTIFY_TO, from: env.MAIL_FROM, subject: 'CRM is not taking leads', text: `The CRM's lead address gave: ${status} (expected 403).\nWebsite requests are still saved in the sheet and emailed. Add them to the CRM by hand once it is back.\n` }); } catch (e) { console.error('desk alert failed', String(e)); }
  return false;
}

const saved = (stored: boolean, desk: boolean | null) => `Saved to sheet: ${stored ? 'yes' : desk ? 'NO' : 'NO, this email is the only copy'}${desk === null ? '' : `\nIn the CRM: ${desk ? 'yes' : 'NOT CONFIRMED, check and add it by hand'}`}`;

export const handleAudit = (request: Request, env: Env) => intake(request, env, {
  fields: FIELDS, check: validate, back: '/free-audit/', mock: 'MOCK audit request', phone: (v) => v.whatsapp,
  row: (v: Clean, when) => [when, v.name, v.whatsapp, v.website, v.problem, 'website', 'consent: yes'],
  desk: (v: Clean) => ({ name: v.name, whatsapp: v.whatsapp, website: v.website, text: v.problem }),
  subject: (v) => `New audit request: ${v.name.slice(0, 60)}`,
  body: (v, when, stored, desk) => `New free audit request\n\nName: ${v.name}\nWhatsApp: ${v.whatsapp}\nWebsite: ${v.website}\n\nProblem:\n${v.problem}\n\nReceived: ${when}\n${saved(stored, desk)}\n`,
});

export const bookingRow = (v: Booking, when: string) => [when, v.name, v.whatsapp, v.website || '-', `Call ${v.date} (${v.slot}), topic: ${v.topic}${v.note ? `. ${v.note}` : ''}`, 'booking', 'consent: yes'];

// Same sheet tab and columns as the audit: the "Source" column says "booking" and the request column holds the call details.
export const handleBook = (request: Request, env: Env) => intake(request, env, {
  fields: BOOK_FIELDS, check: validateBooking, back: '/book/', mock: 'MOCK call booking', phone: (v) => v.whatsapp,
  row: bookingRow,
  desk: (v: Booking) => ({ name: v.name, whatsapp: v.whatsapp, website: v.website, text: v.note, call: { date: v.date, slot: v.slot, topic: v.topic } }),
  subject: (v) => `New call booking: ${v.name.slice(0, 60)} on ${v.date}`,
  body: (v, when, stored, desk) => `New call booking\n\nName: ${v.name}\nWhatsApp: ${v.whatsapp}\nWebsite: ${v.website || '-'}\nTopic: ${v.topic}\nPreferred: ${v.date}, ${v.slot}\nNote: ${v.note || '-'}\n\nReceived: ${when}\n${saved(stored, desk)}\nConfirm the time with them on WhatsApp.\n`,
});

// Prices follow the visitor's country: India sees rupees, everyone else US dollars. Cloudflare supplies the country; we store nothing.
// Crawlers are never redirected (most crawl from the US and would lose the rupee page), and ?stay lets a person choose the other page.
const CRAWLER = /bot|crawl|spider|slurp|preview|facebookexternalhit|google-|chatgpt|perplexity|claude|lighthouse/i;
// The visitor's country, or '' when we should not act on it (unknown, Tor, a crawler, or they chose with ?stay).
function visitorCountry(request: Request, env: Env): string {
  const url = new URL(request.url);
  // ?country=US only works in local dev (MOCK), so every case can be tried without a VPN.
  const country = (env.MOCK === '1' && url.searchParams.get('country')) || (request as { cf?: { country?: string } }).cf?.country;
  if (!country || country === 'XX' || country === 'T1' || url.searchParams.has('stay') || CRAWLER.test(request.headers.get('user-agent') ?? '')) return '';
  return country;
}

// Every other page has a dollar copy under /usd/ (built by scripts/build-usd.mjs), served at the same address.
// Pricing has its own pages, and the legal pages are one text for everyone.
async function dollarPage(request: Request, env: Env): Promise<Response | null> {
  const url = new URL(request.url);
  const country = visitorCountry(request, env);
  if (!country || country === 'IN' || (request.method !== 'GET' && request.method !== 'HEAD') || !url.pathname.endsWith('/') || /^\/(pricing|terms|privacy-policy)\//.test(url.pathname)) return null;
  const res = await env.ASSETS.fetch(new Request(new URL(`/usd${url.pathname}`, url), request));
  if (res.status !== 200) return null;
  const out = new Response(res.body, res);
  out.headers.set('cache-control', 'private, no-store');
  return out;
}

export function geoRedirect(request: Request, env: Env): Response | null {
  const url = new URL(request.url);
  const m = url.pathname.match(/^\/pricing\/(international\/)?([a-z0-9-]+\/)?$/);
  const plan = m?.[2] === 'starter-site/' && !m[1] ? '' : (m?.[2] ?? ''); // Starter is India only: no dollar page
  const abroadPage = m ? `/pricing/${m[1] ? '' : 'international/'}${plan}` : '';
  const country = visitorCountry(request, env);
  if (!abroadPage || !country) return null;
  if ((country !== 'IN') === Boolean(m![1])) return null; // already on the right page
  return new Response(null, { status: 302, headers: { location: abroadPage + url.search, 'cache-control': 'private, no-store' } });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    // One address per page: www.groww-it.com sends readers (and search engines) to groww-it.com.
    if (url.hostname.startsWith('www.') && (request.method === 'GET' || request.method === 'HEAD')) {
      url.hostname = url.hostname.slice(4);
      return Response.redirect(url.href, 301);
    }
    const { pathname } = url;
    if (pathname === '/api/audit') return handleAudit(request, env);
    if (pathname === '/api/book') return handleBook(request, env);
    if (pathname.startsWith('/api/')) return new Response('Not found', { status: 404, headers: headers() });
    if (pathname === '/usd' || pathname.startsWith('/usd/')) return env.ASSETS.fetch(new Request(new URL('/404/', request.url), request)).then((r) => new Response(r.body, { status: 404, headers: r.headers }));
    return geoRedirect(request, env) ?? (await dollarPage(request, env)) ?? env.ASSETS.fetch(request);
  },
  // Daily: delete requests older than 12 months (our privacy policy promises this).
  async scheduled(_c: unknown, env: Env): Promise<void> {
    if (env.MOCK === '1') return;
    if (env.DESK_URL) await checkDesk(env);
    const cutoff = new Date(); cutoff.setUTCFullYear(cutoff.getUTCFullYear() - 1);
    try { console.log('retention: deleted rows', await deleteOlderThan(env, cutoff)); } catch (e) { console.error('retention failed', String(e)); }
  },
};

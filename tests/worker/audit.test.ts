// Run with: npm run test:worker   (Node's built-in test runner, no extra packages)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker, { handleAudit, handleBook, bookingRow, verifyTurnstile, geoRedirect, checkDesk, type Env } from '../../worker/index.ts';
import { validate, validateBooking, normaliseWhatsapp, normaliseWebsite } from '../../worker/validate.ts';

const base: Env = { ASSETS: { fetch: async () => new Response('') }, ALLOWED_ORIGINS: 'https://groww-it.com', NOTIFY_TO: 'a@b.c', MAIL_FROM: 'x@groww-it.com', SALT: 's', SHEET_ID: 'id', SHEET_TAB: 'Requests', GOOGLE_SA_EMAIL: 'sa@x', GOOGLE_SA_KEY: 'not-a-key', MOCK: '1' };
const good = { name: 'Dr Rao', whatsapp: '98765 43210', website: 'myclinic.com', problem: 'Few calls', consent: 'yes', company: '' };
const post = (fields: Record<string, string>, over: Record<string, string> = {}) =>
  new Request('https://groww-it.com/api/audit', { method: 'POST', headers: { origin: 'https://groww-it.com', 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json', ...over }, body: new URLSearchParams(fields) });

test('valid request succeeds', async () => { const r = await handleAudit(post(good), base); assert.equal(r.status, 200); assert.deepEqual(await r.json(), { ok: true }); });
test('no-JS post redirects to thank-you with 303', async () => { const r = await handleAudit(post(good, { accept: 'text/html' }), base); assert.equal(r.status, 303); assert.match(r.headers.get('location')!, /\/thank-you\/$/); });
test('request without consent is refused', async () => {
  const { consent, ...rest } = good; void consent;
  const r = await handleAudit(post(rest), base);
  assert.equal(r.status, 400);
  assert.ok(((await r.json()) as { errors: Record<string, string> }).errors.consent);
});
test('GET is refused', async () => { const r = await handleAudit(new Request('https://groww-it.com/api/audit'), base); assert.equal(r.status, 405); });
test('wrong or missing origin is refused', async () => {
  assert.equal((await handleAudit(post(good, { origin: 'https://evil.example' }), base)).status, 403);
  const noOrigin = new Request('https://groww-it.com/api/audit', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: 'name=a' });
  assert.equal((await handleAudit(noOrigin, base)).status, 403);
});
test('unexpected field is refused', async () => { assert.equal((await handleAudit(post({ ...good, admin: '1' }), base)).status, 400); });
test('oversized body is refused', async () => { assert.equal((await handleAudit(post({ ...good, problem: 'x'.repeat(9000) }), base)).status, 413); });
test('honeypot looks like success but stores nothing', async () => {
  const logs: unknown[] = []; const orig = console.log; console.log = (...a) => logs.push(a);
  try { const r = await handleAudit(post({ ...good, company: 'Spam Ltd' }), base); assert.equal(r.status, 200); } finally { console.log = orig; }
  assert.equal(logs.length, 0);
});
test('validation errors come back per field', async () => {
  const r = await handleAudit(post({ ...good, whatsapp: '123', website: 'javascript:alert(1)', name: '' }), base);
  assert.equal(r.status, 400);
  const body = (await r.json()) as { errors: Record<string, string> };
  assert.deepEqual(Object.keys(body.errors).sort(), ['name', 'website', 'whatsapp']);
});
test('rate limit returns 429', async () => { const r = await handleAudit(post(good), { ...base, RATE: { limit: async () => ({ success: false }) } }); assert.equal(r.status, 429); });
// Production-like env: real Turnstile check (stubbed to pass) so the storage paths can be tested.
const withTurnstile = async <T>(f: () => Promise<T>) => {
  const orig = globalThis.fetch; globalThis.fetch = (async () => new Response(JSON.stringify({ success: true }))) as typeof fetch;
  try { return await f(); } finally { globalThis.fetch = orig; }
};
const live = { ...base, MOCK: '0', TURNSTILE_SECRET: 's' };
test('if the sheet fails but the email works, the visitor sees success', () => withTurnstile(async () => {
  let sent = '';
  const r = await handleAudit(post({ ...good, 'cf-turnstile-response': 'tok' }), { ...live, EMAIL: { send: async (m) => { sent = m.text; } } });
  assert.equal(r.status, 200); assert.match(sent, /this email is the only copy/);
}));
// The CRM is optional: it gets the lead when switched on, and can never make a visitor's request fail.
const withDesk = async (desk: () => Response, f: (sent: { url: string; init?: RequestInit }[]) => Promise<void>) => {
  const orig = globalThis.fetch; const sent: { url: string; init?: RequestInit }[] = [];
  globalThis.fetch = (async (u: string, init?: RequestInit) => { if (String(u).includes('desk')) { sent.push({ url: u, init }); return desk(); } return new Response(JSON.stringify({ success: true })); }) as typeof fetch;
  try { await f(sent); } finally { globalThis.fetch = orig; }
};
test('with the CRM on, it gets the lead and its key, and the email says so', () => withDesk(() => new Response('{}'), async (sent) => {
  let mail = '';
  const r = await handleAudit(post({ ...good, 'cf-turnstile-response': 'tok' }), { ...live, DESK_URL: 'https://desk.test/webhook/lead', DESK_KEY: 'k', EMAIL: { send: async (m) => { mail = m.text; } } });
  assert.equal(r.status, 200); assert.equal(sent.length, 1);
  assert.equal(new Headers(sent[0].init!.headers).get('x-desk-key'), 'k');
  assert.deepEqual(JSON.parse(String(sent[0].init!.body)), { name: 'Dr Rao', whatsapp: '+919876543210', website: 'https://myclinic.com/', text: 'Few calls' });
  assert.match(mail, /In the CRM: yes/);
}));
test('if the CRM is down, the visitor still sees success and the email warns us', () => withDesk(() => { throw new Error('down'); }, async () => {
  let mail = '';
  const r = await handleAudit(post({ ...good, 'cf-turnstile-response': 'tok' }), { ...live, DESK_URL: 'https://desk.test/webhook/lead', EMAIL: { send: async (m) => { mail = m.text; } } });
  assert.equal(r.status, 200); assert.match(mail, /only copy[\s\S]*In the CRM: NOT CONFIRMED/);
}));
test('the morning check stays quiet when the CRM answers and emails us when it does not', async () => {
  const mails: string[] = []; const env = { ...live, DESK_URL: 'https://desk.test/webhook/lead', EMAIL: { send: async (m: { subject: string }) => { mails.push(m.subject); } } };
  await withDesk(() => new Response('', { status: 403 }), async () => assert.equal(await checkDesk(env), true));
  assert.equal(mails.length, 0);
  await withDesk(() => new Response('', { status: 502 }), async () => assert.equal(await checkDesk(env), false));
  await withDesk(() => { throw new Error('down'); }, async () => assert.equal(await checkDesk(env), false));
  assert.deepEqual(mails, ['CRM is not taking leads', 'CRM is not taking leads']);
});
test('with the CRM off, nothing is sent to it', () => withDesk(() => new Response('{}'), async (sent) => {
  let mail = '';
  await handleAudit(post({ ...good, 'cf-turnstile-response': 'tok' }), { ...live, EMAIL: { send: async (m) => { mail = m.text; } } });
  assert.equal(sent.length, 0); assert.ok(!/In the CRM/.test(mail));
}));
test('if both fail, the visitor gets an error and a way out', () => withTurnstile(async () => {
  const r = await handleAudit(post({ ...good, 'cf-turnstile-response': 'tok' }), live);
  assert.equal(r.status, 502); assert.match(((await r.json()) as { message: string }).message, /WhatsApp/);
}));
test('formula-like input stays plain text and line breaks in single-line fields are removed', () => {
  const v = validate({ ...good, name: '=HYPERLINK("x")\nboss', problem: '=1+2' });
  assert.ok(v.ok); if (v.ok) { assert.equal(v.value.name, '=HYPERLINK("x") boss'); assert.equal(v.value.problem, '=1+2'); }
});
test('WhatsApp numbers: Indian and international forms', () => {
  for (const [i, o] of [['98765 43210', '+919876543210'], ['+91 98765-43210', '+919876543210'], ['09876543210', '+919876543210'], ['919876543210', '+919876543210'], ['+44 7700 900123', '+447700900123']]) assert.equal(normaliseWhatsapp(i), o);
  for (const bad of ['12345', '5876543210', 'abcdefghij', '']) assert.equal(normaliseWhatsapp(bad), null);
});
test('websites: bare domains get https, odd schemes and spaces are rejected, "no website" allowed', () => {
  assert.equal(normaliseWebsite('myclinic.com'), 'https://myclinic.com/');
  assert.equal(normaliseWebsite('https://maps.google.com/?cid=1'), 'https://maps.google.com/?cid=1');
  assert.equal(normaliseWebsite('No website'), 'No website');
  for (const bad of ['javascript:alert(1)', 'ftp://x.com', 'my clinic.com', 'localhost', 'http://', '']) assert.equal(normaliseWebsite(bad), null);
});

test('Google Sheets: signs a real RS256 JWT, appends with RAW, and deletes old rows', async () => {
  const { generateKeyPairSync, createVerify } = await import('node:crypto');
  const { publicKey, privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
  const pem = privateKey.export({ type: 'pkcs8', format: 'pem' }) as string;
  const { appendRow, deleteOlderThan } = await import('../../worker/google.ts');
  const env = { ...base, GOOGLE_SA_KEY: pem.replace(/\n/g, '\n'), GOOGLE_SA_EMAIL: 'sa@proj.iam.gserviceaccount.com', SHEET_ID: 'SID', SHEET_TAB: 'Requests' };
  const calls: { url: string; init?: RequestInit }[] = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async (url: string, init?: RequestInit) => {
    calls.push({ url: String(url), init });
    const u = String(url);
    if (u.includes('oauth2')) return new Response(JSON.stringify({ access_token: 'T' }));
    if (u.includes(':append')) return new Response('{}');
    if (u.includes('fields=sheets')) return new Response(JSON.stringify({ sheets: [{ properties: { sheetId: 7, title: 'Requests' } }] }));
    if (u.includes('A2%3AA')) return new Response(JSON.stringify({ values: [['2020-01-01T00:00:00Z'], ['2020-06-01T00:00:00Z'], [new Date().toISOString()]] }));
    return new Response('{}');
  }) as typeof fetch;
  try {
    await appendRow(env, ['t', '=1+2', 'x', 'y', 'z', 'website']);
    const token = calls[0].init!.body as URLSearchParams;
    const [h, c, s] = token.get('assertion')!.split('.');
    const ok = createVerify('RSA-SHA256').update(`${h}.${c}`).verify(publicKey, Buffer.from(s.replace(/-/g, '+').replace(/_/g, '/'), 'base64'));
    assert.ok(ok, 'JWT signature verifies with the public key');
    assert.equal(JSON.parse(Buffer.from(c, 'base64url').toString()).iss, 'sa@proj.iam.gserviceaccount.com');
    const append = calls[1];
    assert.match(append.url, /valueInputOption=RAW/);
    assert.equal((append.init!.headers as Record<string, string>).authorization, 'Bearer T');
    calls.length = 0;
    const cutoff = new Date(); cutoff.setUTCFullYear(cutoff.getUTCFullYear() - 1);
    assert.equal(await deleteOlderThan(env, cutoff), 2);
    const del = JSON.parse(calls.at(-1)!.init!.body as string);
    assert.deepEqual(del.requests[0].deleteDimension.range, { sheetId: 7, dimension: 'ROWS', startIndex: 1, endIndex: 3 });
  } finally { globalThis.fetch = realFetch; }
});

// ---------- Call booking ----------
const day = (plus: number) => new Date(Date.now() + 5.5 * 3600e3 + plus * 864e5).toISOString().slice(0, 10);
const bookGood = { name: 'Asha', whatsapp: '98765 43210', website: '', topic: 'website', date: day(2), slot: 'morning', note: '', consent: 'yes', company: '' };
const book = (fields: Record<string, string>) =>
  new Request('https://groww-it.com/api/book', { method: 'POST', headers: { origin: 'https://groww-it.com', 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json' }, body: new URLSearchParams(fields).toString() });

test('booking: valid request succeeds', async () => { const r = await handleBook(book(bookGood), base); assert.equal(r.status, 200); assert.deepEqual(await r.json(), { ok: true }); });
test('booking: needs a date inside the next 30 days, a slot, a topic and consent', async () => {
  const bad = await handleBook(book({ ...bookGood, date: day(-1), slot: 'night', topic: 'x', consent: '' }), base);
  assert.equal(bad.status, 400);
  assert.deepEqual(Object.keys(((await bad.json()) as { errors: Record<string, string> }).errors).sort(), ['consent', 'date', 'slot', 'topic']);
  assert.equal((await handleBook(book({ ...bookGood, date: day(31) }), base)).status, 400);
  assert.equal((await handleBook(book({ ...bookGood, date: day(0) }), base)).status, 200);
});
test('booking: website is optional but must be valid when given, audit fields are not accepted', async () => {
  assert.equal((await handleBook(book({ ...bookGood, website: 'mybusiness.com' }), base)).status, 200);
  assert.equal((await handleBook(book({ ...bookGood, website: 'javascript:alert(1)' }), base)).status, 400);
  assert.equal((await handleBook(book({ ...bookGood, problem: 'x' }), base)).status, 400);
  assert.equal((await handleAudit(book({ ...bookGood }), base)).status, 400); // booking fields are unexpected on the audit endpoint
});
test('booking: the sheet row uses the audit columns with source "booking", and formulas stay plain text', () => {
  const r = validateBooking({ ...bookGood, note: '=1+2' });
  assert.ok(r.ok);
  const row = bookingRow(r.value, 'T');
  assert.equal(row.length, 7); assert.equal(row[5], 'booking'); assert.equal(row[3], '-'); assert.match(row[4], /Call .* \(morning\), topic: website\. =1\+2/);
});

// ---------- Hardening ----------
test('cross-site and non-navigational posts are refused when the browser labels them', async () => {
  assert.equal((await handleAudit(post(good, { 'sec-fetch-site': 'cross-site' }), base)).status, 403);
  assert.equal((await handleAudit(post(good, { 'sec-fetch-site': 'same-site' }), base)).status, 403);
  assert.equal((await handleAudit(post(good, { 'sec-fetch-site': 'same-origin' }), base)).status, 200);
});
test('one phone number is limited separately from the address', async () => {
  const keys: string[] = [];
  const env = { ...base, RATE: { limit: async (o: { key: string }) => { keys.push(o.key); return { success: keys.length < 2 }; } } };
  assert.equal((await handleAudit(post(good), env)).status, 429); // second call (phone key) is refused
  assert.equal(keys.length, 2); assert.notEqual(keys[0], keys[1]);
});
test('API responses carry no-store and anti-sniffing headers and never echo the visitor input', async () => {
  const r = await handleAudit(post({ ...good, whatsapp: '123' }), base);
  assert.equal(r.headers.get('cache-control'), 'no-store'); assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
  assert.ok(!(await r.text()).includes('Dr Rao'));
});

// ---------- Turnstile ----------
test('turnstile: without a secret, or without a token, the request is refused (fails closed)', async () => {
  const live = { ...base, MOCK: '0' };
  assert.equal((await handleAudit(post(good), live)).status, 403);
  assert.equal((await handleAudit(post({ ...good, 'cf-turnstile-response': 'tok' }), live)).status, 403); // no secret configured
  assert.equal(await verifyTurnstile({ ...live, TURNSTILE_SECRET: 's' }, '', '1.2.3.4'), false);
});
test('turnstile: Cloudflare says yes or no, errors count as no', async () => {
  const orig = globalThis.fetch; const env = { ...base, MOCK: '0', TURNSTILE_SECRET: 'secret' };
  try {
    let sent = '';
    globalThis.fetch = (async (_u: unknown, init?: RequestInit) => { sent = String(init?.body); return new Response(JSON.stringify({ success: true })); }) as typeof fetch;
    assert.equal(await verifyTurnstile(env, 'tok', '1.2.3.4'), true);
    assert.match(sent, /secret=secret/); assert.match(sent, /response=tok/);
    globalThis.fetch = (async () => new Response(JSON.stringify({ success: false }))) as typeof fetch;
    assert.equal(await verifyTurnstile(env, 'tok', '1.2.3.4'), false);
    globalThis.fetch = (async () => { throw new Error('down'); }) as typeof fetch;
    assert.equal(await verifyTurnstile(env, 'tok', '1.2.3.4'), false);
  } finally { globalThis.fetch = orig; }
});

test('pricing follows the country, but never for crawlers or an explicit choice', () => {
  const go = (path: string, country?: string, ua = 'Mozilla/5.0') => {
    const r = new Request(`https://groww-it.com${path}`, { headers: { 'user-agent': ua } });
    Object.defineProperty(r, 'cf', { value: { country } });
    return geoRedirect(r, { ...base, MOCK: '' })?.headers.get('location') ?? null;
  };
  assert.equal(go('/pricing/', 'US'), '/pricing/international/');
  assert.equal(go('/pricing/?utm_source=x', 'GB'), '/pricing/international/?utm_source=x');
  assert.equal(go('/pricing/international/', 'IN'), '/pricing/');
  assert.equal(go('/pricing/', 'IN'), null);
  assert.equal(go('/pricing/international/', 'US'), null);
  assert.equal(go('/pricing/?stay', 'US'), null);
  assert.equal(go('/pricing/', 'US', 'Mozilla/5.0 (compatible; Googlebot/2.1)'), null);
  assert.equal(go('/pricing/', undefined), null);
  assert.equal(go('/pricing/?country=US', 'IN'), null); // the override is for local dev only
  assert.equal(go('/hi/pricing/', 'US'), null);
  assert.equal(go('/pricing/web-app/', 'US'), '/pricing/international/web-app/');
  assert.equal(go('/pricing/starter-site/', 'US'), '/pricing/international/');
  assert.equal(go('/pricing/international/web-app/', 'IN'), '/pricing/web-app/');
  assert.equal(go('/pricing/web-app/', 'IN'), null);
});

test('visitors abroad get the dollar copy; India, crawlers and legal pages do not', async () => {
  const asked: string[] = [];
  const env = { ...base, MOCK: '', ASSETS: { fetch: async (r: Request) => { asked.push(new URL(r.url).pathname); return new Response('x'); } } };
  const get = async (path: string, country: string, ua = 'Mozilla/5.0') => {
    asked.length = 0;
    const r = new Request(`https://groww-it.com${path}`, { headers: { 'user-agent': ua } });
    Object.defineProperty(r, 'cf', { value: { country } });
    const res = await worker.fetch(r, env);
    return { path: asked[0], status: res.status };
  };
  assert.equal((await get('/services/local-seo/', 'US')).path, '/usd/services/local-seo/');
  assert.equal((await get('/', 'AE')).path, '/usd/');
  assert.equal((await get('/services/local-seo/', 'IN')).path, '/services/local-seo/');
  assert.equal((await get('/', 'US', 'Googlebot/2.1')).path, '/');
  assert.equal((await get('/terms/', 'US')).path, '/terms/');
  assert.equal((await get('/sitemap-0.xml', 'US')).path, '/sitemap-0.xml');
  assert.equal((await get('/usd/services/local-seo/', 'US')).status, 404);
  assert.equal((await get('/hi/pricing/web-app/', 'US')).path, '/usd/hi/pricing/web-app/');
});

test('visitors abroad must give a country code; India can leave it out', () => {
  assert.equal(normaliseWhatsapp('650 555 1234'), '+916505551234'); // India
  assert.equal(normaliseWhatsapp('650 555 1234', true), null); // abroad: would be saved as the wrong number
  assert.equal(normaliseWhatsapp('+1 (650) 555-1234', true), '+16505551234');
  assert.equal(normaliseWhatsapp('00971 50 123 4567', true), '+971501234567');
  assert.equal(normaliseWhatsapp('+91 98765 43210', true), '+919876543210');
});

test('www goes to the bare domain, keeping the path and query', async () => {
  const res = await worker.fetch(new Request('https://www.groww-it.com/pricing/?a=1'), base);
  assert.equal(res.status, 301);
  assert.equal(res.headers.get('location'), 'https://groww-it.com/pricing/?a=1');
});

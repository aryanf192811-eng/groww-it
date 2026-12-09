// Run with: npm run test:worker   (Node's built-in test runner, no extra packages)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleAudit, type Env } from '../../worker/index.ts';
import { validate, normaliseWhatsapp, normaliseWebsite } from '../../worker/validate.ts';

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
test('if the sheet fails but the email works, the visitor sees success', async () => {
  let sent = '';
  const r = await handleAudit(post(good), { ...base, MOCK: '0', EMAIL: { send: async (m) => { sent = m.text; } } });
  assert.equal(r.status, 200); assert.match(sent, /this email is the only copy/);
});
test('if both fail, the visitor gets an error and a way out', async () => {
  const r = await handleAudit(post(good), { ...base, MOCK: '0' });
  assert.equal(r.status, 502); assert.match(((await r.json()) as { message: string }).message, /WhatsApp/);
});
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

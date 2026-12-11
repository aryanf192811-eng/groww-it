// Server-side validation for the audit form. Pure functions, no network, easy to test.
// The submitted website is only ever stored as text. We never fetch it.

export const FIELDS = ['name', 'whatsapp', 'website', 'problem', 'consent', 'company', 'cf-turnstile-response'] as const;
export type Field = (typeof FIELDS)[number];
export type Clean = { name: string; whatsapp: string; website: string; problem: string };
export type Result = { ok: true; value: Clean } | { ok: false; errors: Partial<Record<Field, string>> };

// Remove control characters (including line breaks inside single-line fields) and trim.
const clean = (s: string, multiline = false) =>
  s.replace(multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, ' ').replace(/[ \t]+/g, ' ').trim();

// `abroad` is a visitor outside India: they must give a country code, or a number like 650 555 1234 would be saved as +91.
export function normaliseWhatsapp(raw: string, abroad = false): string | null {
  const s = raw.replace(/[\s\-().]/g, '').replace(/^00/, '+');
  if (abroad && !s.startsWith('+')) return null;
  if (/^\+91[6-9]\d{9}$/.test(s)) return s;
  if (/^91[6-9]\d{9}$/.test(s)) return `+${s}`;
  if (/^0[6-9]\d{9}$/.test(s)) return `+91${s.slice(1)}`;
  if (/^[6-9]\d{9}$/.test(s)) return `+91${s}`;
  if (/^\+(?!91)[1-9]\d{7,14}$/.test(s)) return s; // other countries
  return null;
}

export function normaliseWebsite(raw: string): string | null {
  const s = raw.trim();
  if (/^(no|i have no|i don'?t have a?) ?website$/i.test(s) || /^no website\b/i.test(s)) return 'No website';
  if (s.length > 300 || /\s/.test(s)) return null;
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(s) ? s : `https://${s}`;
  let u: URL;
  try { u = new URL(withScheme); } catch { return null; }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
  if (!/^[a-z0-9.-]+$/i.test(u.hostname) || !u.hostname.includes('.') || u.hostname.startsWith('.') || u.hostname.endsWith('.')) return null;
  return u.href;
}

const phoneError = (abroad: boolean) => (abroad ? 'Please enter your WhatsApp number with the country code, for example +1 415 555 0132.' : 'Please enter a WhatsApp number, for example 98765 43210.');

export function validate(input: Record<string, string>, abroad = false): Result {
  const errors: Partial<Record<Field, string>> = {};
  const name = clean(input.name ?? '');
  const problem = clean(input.problem ?? '', true);
  const whatsapp = normaliseWhatsapp(input.whatsapp ?? '', abroad);
  const website = normaliseWebsite(input.website ?? '');
  if (name.length < 1 || name.length > 100) errors.name = 'Please enter your name (up to 100 characters).';
  if (!whatsapp) errors.whatsapp = phoneError(abroad);
  if (!website) errors.website = 'Please enter a website like myclinic.com, a Google Maps link, or type "no website".';
  if (input.consent !== 'yes') errors.consent = 'Please tick the box so we know you are happy for us to use your details to reply.';
  if (problem.length < 1 || problem.length > 1000) errors.problem = 'Please tell us the biggest problem (up to 1,000 characters).';
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value: { name, whatsapp: whatsapp!, website: website!, problem } };
}

// ---------- Call booking ----------
export const BOOK_FIELDS = ['name', 'whatsapp', 'website', 'topic', 'date', 'slot', 'note', 'consent', 'company', 'cf-turnstile-response'] as const;
export const TOPICS = ['website', 'local-seo', 'google-ads', 'not-sure'] as const;
export const SLOTS = ['morning', 'afternoon', 'evening'] as const;
export type Booking = { name: string; whatsapp: string; website: string; topic: string; date: string; slot: string; note: string };
export type BookResult = { ok: true; value: Booking } | { ok: false; errors: Record<string, string> };

const istDay = (now: Date, plusDays = 0) => new Date(now.getTime() + 5.5 * 3600e3 + plusDays * 864e5).toISOString().slice(0, 10);

export function validateBooking(input: Record<string, string>, abroad = false, now = new Date()): BookResult {
  const errors: Record<string, string> = {};
  const name = clean(input.name ?? '');
  const note = clean(input.note ?? '', true);
  const whatsapp = normaliseWhatsapp(input.whatsapp ?? '', abroad);
  const rawSite = (input.website ?? '').trim();
  const website = rawSite ? normaliseWebsite(rawSite) : '';
  const date = (input.date ?? '').trim();
  const dateOk = /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date)) && date >= istDay(now) && date <= istDay(now, 30);
  if (name.length < 1 || name.length > 100) errors.name = 'Please enter your name (up to 100 characters).';
  if (!whatsapp) errors.whatsapp = phoneError(abroad);
  if (website === null) errors.website = 'Please enter a website like mybusiness.com, or leave it empty.';
  if (!(TOPICS as readonly string[]).includes(input.topic ?? '')) errors.topic = 'Please choose what the call is about.';
  if (!dateOk) errors.date = 'Please choose a date from today up to 30 days ahead.';
  if (!(SLOTS as readonly string[]).includes(input.slot ?? '')) errors.slot = 'Please choose a time of day.';
  if (note.length > 500) errors.note = 'Please keep the note under 500 characters.';
  if (input.consent !== 'yes') errors.consent = 'Please tick the box so we know you are happy for us to use your details to reply.';
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value: { name, whatsapp: whatsapp!, website: website || '', topic: input.topic, date, slot: input.slot, note } };
}

// Server-side validation for the audit form. Pure functions, no network, easy to test.
// The submitted website is only ever stored as text. We never fetch it.

export const FIELDS = ['name', 'whatsapp', 'website', 'problem', 'consent', 'company'] as const;
export type Field = (typeof FIELDS)[number];
export type Clean = { name: string; whatsapp: string; website: string; problem: string };
export type Result = { ok: true; value: Clean } | { ok: false; errors: Partial<Record<Field, string>> };

// Remove control characters (including line breaks inside single-line fields) and trim.
const clean = (s: string, multiline = false) =>
  s.replace(multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, ' ').replace(/[ \t]+/g, ' ').trim();

export function normaliseWhatsapp(raw: string): string | null {
  const s = raw.replace(/[\s\-().]/g, '');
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

export function validate(input: Record<string, string>): Result {
  const errors: Partial<Record<Field, string>> = {};
  const name = clean(input.name ?? '');
  const problem = clean(input.problem ?? '', true);
  const whatsapp = normaliseWhatsapp(input.whatsapp ?? '');
  const website = normaliseWebsite(input.website ?? '');
  if (name.length < 1 || name.length > 100) errors.name = 'Please enter your name (up to 100 characters).';
  if (!whatsapp) errors.whatsapp = 'Please enter a WhatsApp number, for example 98765 43210.';
  if (!website) errors.website = 'Please enter a website like myclinic.com, a Google Maps link, or type "no website".';
  if (input.consent !== 'yes') errors.consent = 'Please tick the box so we know you are happy for us to use your details to reply.';
  if (problem.length < 1 || problem.length > 1000) errors.problem = 'Please tell us the biggest problem (up to 1,000 characters).';
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, value: { name, whatsapp: whatsapp!, website: website!, problem } };
}

// Google Sheets storage through a service account. valueInputOption=RAW stores everything as text, so a
// value such as =1+2 can never become a formula. The key lives in a Worker secret, never in the repo.

export interface SheetsEnv { GOOGLE_SA_EMAIL: string; GOOGLE_SA_KEY: string; SHEET_ID: string; SHEET_TAB: string }

const enc = new TextEncoder();
const b64u = (data: ArrayBuffer | string) => {
  const bytes = typeof data === 'string' ? enc.encode(data) : new Uint8Array(data);
  let bin = ''; for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

async function accessToken(env: SheetsEnv): Promise<string> {
  const pem = env.GOOGLE_SA_KEY.replace(/\\n/g, '\n').replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('pkcs8', der, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const iat = Math.floor(Date.now() / 1000);
  const head = b64u(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claims = b64u(JSON.stringify({ iss: env.GOOGLE_SA_EMAIL, scope: 'https://www.googleapis.com/auth/spreadsheets', aud: 'https://oauth2.googleapis.com/token', iat, exp: iat + 3000 }));
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, enc.encode(`${head}.${claims}`));
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${head}.${claims}.${b64u(sig)}` }),
  });
  if (!res.ok) throw new Error(`token ${res.status}`);
  return ((await res.json()) as { access_token: string }).access_token;
}

export async function appendRow(env: SheetsEnv, row: string[]): Promise<void> {
  const token = await accessToken(env);
  const range = encodeURIComponent(`${env.SHEET_TAB}!A:G`);
  const res = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${env.SHEET_ID}/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({ values: [row] }),
  });
  if (!res.ok) throw new Error(`append ${res.status}`);
}

// Rows are appended in time order, so the old ones are the first rows under the header. Delete them in one request.
export async function deleteOlderThan(env: SheetsEnv, cutoff: Date): Promise<number> {
  const token = await accessToken(env);
  const auth = { authorization: `Bearer ${token}` };
  const meta = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${env.SHEET_ID}?fields=sheets.properties(sheetId,title)`, { headers: auth });
  if (!meta.ok) throw new Error(`meta ${meta.status}`);
  const sheet = ((await meta.json()) as { sheets: { properties: { sheetId: number; title: string } }[] }).sheets.find((s) => s.properties.title === env.SHEET_TAB);
  if (!sheet) throw new Error('tab not found');
  const col = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${env.SHEET_ID}/values/${encodeURIComponent(`${env.SHEET_TAB}!A2:A`)}`, { headers: auth });
  if (!col.ok) throw new Error(`read ${col.status}`);
  const stamps = (((await col.json()) as { values?: string[][] }).values ?? []).map((r) => Date.parse(r[0] ?? ''));
  let n = 0;
  while (n < stamps.length && stamps[n] < cutoff.getTime()) n++;
  if (n === 0) return 0;
  const res = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${env.SHEET_ID}:batchUpdate`, {
    method: 'POST',
    headers: { ...auth, 'content-type': 'application/json' },
    body: JSON.stringify({ requests: [{ deleteDimension: { range: { sheetId: sheet.properties.sheetId, dimension: 'ROWS', startIndex: 1, endIndex: 1 + n } } }] }),
  });
  if (!res.ok) throw new Error(`delete ${res.status}`);
  return n;
}

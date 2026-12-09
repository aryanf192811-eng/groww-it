# Security notes

## What is exposed
| Path | What it is | Protection |
|---|---|---|
| everything except `/api/*` | static pages from `dist/` | public by design; no personal data is ever in them |
| `POST /api/audit`, `POST /api/book` | the only two endpoints that take input | see below |
| any other `/api/*` | | 404; other methods on the two endpoints get 405 |

There is no endpoint that reads leads. Leads only go **into** the Google Sheet and the founders' inbox; the Worker has no way to list or return them, so there is nothing for an attacker to pull.

## Protections on the two endpoints (worker/index.ts, worker/validate.ts)
1. `Origin` must be our own site; `Sec-Fetch-Site`, when the browser sends it, must be `same-origin`. Cross-site posts are refused (403).
2. Only `application/x-www-form-urlencoded`, body under 8 KB, and only the fields the form defines. Anything else is refused.
3. Honeypot field: bots that fill it get a fake success and nothing is stored.
4. Rate limit: 5 per minute per visitor address (salted daily hash, the raw address is never stored) and a second limit per phone number.
5. Server-side validation of every field. Control characters and line breaks are stripped (stops email header injection); the Sheet is written with `valueInputOption=RAW`, so `=1+2` stays text and can never run as a formula. The submitted website is stored as text and never fetched.
6. Responses are `no-store`, `nosniff`, CSP `default-src 'none'`, never echo the visitor's input.
7. Secrets (`GOOGLE_SA_KEY` etc.) live only as Worker secrets, never in the repo. `.dev.vars` is git-ignored. Logs contain error names only, no personal data.
8. Pages: strict CSP (no inline script or style), HSTS, frame denial, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, `form-action` limited to our site and wa.me, `upgrade-insecure-requests`.
9. Leads older than 12 months are deleted daily (the privacy policy promises this).

## What you must do outside the code (this is where leads are really lost)
- Turn on **two-step verification** on the Google account that owns the Sheet and on the Cloudflare account. Use a passkey or authenticator app.
- The Sheet must **not** be shared by link. Share it only with the founders' Google accounts and the service account (Editor). Check "General access: Restricted".
- Create the service account **only** for this Sheet; never reuse the key anywhere else. Rotate the key if a laptop is lost or someone leaves.
- Keep the founders' inbox for `NOTIFY_TO` protected the same way.
- At production: in `wrangler.jsonc` set `"workers_dev": false` and `"preview_urls": false` so the site is reachable only through `groww-it.com`.
- Optional, free, stronger bot protection: Cloudflare Turnstile on the two forms (needs a Cloudflare widget; ask before I add it). Cloudflare's WAF rate-limiting rule on `/api/*` is the second layer.
- Never paste secrets into chat, issues or commits. If one leaks, rotate it.

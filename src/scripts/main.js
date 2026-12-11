// Small progressive enhancements. The site works without any of this.
const $ = (s, r = document) => r.querySelector(s);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Menu (phones): button toggles the panel, Escape and outside click close it.
const header = $('[data-header]');
const menuBtn = $('[data-menu]');
if (header && menuBtn) {
  const setOpen = (open) => {
    header.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  menuBtn.addEventListener('click', () => setOpen(menuBtn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('is-open')) { setOpen(false); menuBtn.focus(); }
  });
  document.addEventListener('click', (e) => { if (!header.contains(e.target)) setOpen(false); });
  header.addEventListener('click', (e) => { if (e.target.closest('.nav-links a')) setOpen(false); });
  matchMedia('(min-width: 1200px)').addEventListener('change', (e) => e.matches && setOpen(false));
}

// Hero form: open WhatsApp with the audit request and the typed website already in the message.
const hero = $('[data-hero-form]');
const full = $('[data-audit-form]');
if (hero) {
  hero.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = $('input', hero).value.trim();
    location.href = hero.dataset.wa + (value ? encodeURIComponent(value) : '');
  });
}

// Sticky bar (phones): show after the hero form leaves the screen, hide while the main form is visible or a field has focus.
const bar = $('[data-sticky]');
if (bar && hero && full && 'IntersectionObserver' in window) {
  let heroGone = false, formVisible = false, typing = false;
  const update = () => bar.classList.toggle('is-visible', heroGone && !formVisible && !typing);
  new IntersectionObserver((e) => { heroGone = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; update(); }).observe(hero);
  new IntersectionObserver((e) => { formVisible = e[0].isIntersecting; update(); }, { threshold: 0.05 }).observe($('#audit'));
  document.addEventListener('focusin', (e) => { typing = e.target.matches('input, textarea'); update(); });
  document.addEventListener('focusout', () => { typing = false; update(); });
}

// ---------- Analytics: nothing loads until the visitor says yes ----------
const gaId = document.querySelector('meta[name=ga4-id]')?.content ?? '';
const gaReady = /^G-[A-Z0-9]+$/.test(gaId);
const store = { get: () => { try { return localStorage.getItem('analytics'); } catch { return null; } }, set: (v) => { try { localStorage.setItem('analytics', v); } catch {} } };
const banner = $('[data-consent]');
const openBtn = $('[data-consent-open]');
let gaOn = false;
function loadGa() {
  if (gaOn || !gaReady) return;
  gaOn = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', gaId, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement('script'); s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`; document.head.append(s);
}
const track = (name) => { if (gaOn && window.gtag) window.gtag('event', name); };
if (gaReady && banner) {
  if (openBtn) openBtn.closest('[data-consent-wrap]').hidden = false;
  if (store.get() === 'yes') loadGa(); else if (!store.get()) banner.hidden = false;
  $('[data-consent-yes]', banner).addEventListener('click', () => { store.set('yes'); banner.hidden = true; loadGa(); });
  $('[data-consent-no]', banner).addEventListener('click', () => { store.set('no'); banner.hidden = true; });
  openBtn?.addEventListener('click', () => { banner.hidden = false; $('[data-consent-yes]', banner).focus(); });
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!a) return;
  if (a.href.includes('wa.me')) track('whatsapp_click');
  else if (a.href.startsWith('tel:')) track('call_click');
});
if (location.pathname.startsWith('/work/')) track('case_study_view');

// ---------- Audit form: send with fetch, show errors beside the fields, never lose what was typed ----------
if (full) {
  const status = $('[data-form-status]', full);
  const submit = $('button[type=submit]', full);
  let started = false;
  full.addEventListener('focusin', () => { if (!started) { started = true; track('audit_start'); } });
  const clear = () => full.querySelectorAll('[aria-invalid]').forEach((f) => { f.removeAttribute('aria-invalid'); f.removeAttribute('aria-errormessage'); });
  const showErrors = (errors) => {
    let first;
    for (const [name, msg] of Object.entries(errors)) {
      const input = $(`[name=${name}]`, full); if (!input) continue;
      input.setAttribute('aria-invalid', 'true');
      let p = $(`#err-${name}`, full);
      if (!p) { p = document.createElement('p'); p.id = `err-${name}`; p.className = 'field-error'; input.closest('.field').append(p); }
      p.textContent = msg; input.setAttribute('aria-errormessage', p.id);
      first ??= input;
    }
    first?.focus();
  };
  full.addEventListener('input', (e) => { e.target.removeAttribute?.('aria-invalid'); $(`#err-${e.target.name}`, full)?.remove(); });
  // Cloudflare Turnstile loads only when the form is about to be seen, so it never costs the first paint.
  const ts = $('[data-ts]', full);
  if (ts && 'IntersectionObserver' in window) {
    // Our real key only works on our own domains. Local previews use Cloudflare's public "always passes" test key.
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) ts.dataset.sitekey = '1x00000000000000000000AA';
    new IntersectionObserver((e, o) => {
      if (!e[0].isIntersecting) return;
      o.disconnect(); ts.hidden = false;
      document.head.append(Object.assign(document.createElement('script'), { src: 'https://challenges.cloudflare.com/turnstile/v0/api.js', async: true, defer: true }));
    }, { rootMargin: '500px' }).observe(full);
  }
  const m = JSON.parse(full.dataset.msgs || '{}'); // Hindi pages pass their own messages; English falls back to the defaults below
  const hi = document.documentElement.lang === 'hi-IN';
  // Booking form: after the request is saved, open WhatsApp with the details already typed.
  const bookingWa = () => {
    const L = JSON.parse(full.dataset.labels || '{}'), v = (n) => full.elements[n].value;
    const text = full.dataset.waTpl.replace('{nm}', v('name')).replace('{date}', v('date')).replace('{slot}', L.slots?.[v('slot')] || v('slot')).replace('{topic}', L.topics?.[v('topic')] || v('topic'));
    return `${full.dataset.wa}?text=${encodeURIComponent(text)}`;
  };
  const day = $('[data-date]', full);
  if (day) { const d = new Date(), f = (x) => new Date(x.getTime() - x.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); day.min = f(d); day.max = f(new Date(d.getTime() + 30 * 864e5)); }
  full.addEventListener('submit', async (e) => {
    if (!window.fetch) return; // falls back to the normal form post
    e.preventDefault();
    clear(); full.querySelectorAll('.field-error').forEach((p) => p.remove());
    status.textContent = m.sending || 'Sending…'; submit.setAttribute('aria-busy', 'true');
    try {
      const res = await fetch(full.action, { method: 'POST', headers: { accept: 'application/json', 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(full)) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) { track(full.dataset.waTpl ? 'booking_submit' : 'audit_submit'); status.textContent = m.sent || 'Sent. Taking you to the next step…'; { const u = full.dataset.waTpl ? bookingWa() : ''; location.assign(u.startsWith('http') ? u : '/thank-you/'); } return; }
      status.textContent = (!hi && data.message) || m.failed || 'Something went wrong. Your text is still here.';
      if (data.errors) showErrors(hi ? Object.fromEntries(Object.keys(data.errors).map((k) => [k, m.check])) : data.errors);
      else { const wa = document.querySelector('a[href*="wa.me"]'); if (wa) { status.append(' ', Object.assign(document.createElement('a'), { href: wa.href, className: 'link', textContent: m.wa || 'Message us on WhatsApp' })); } }
    } catch {
      status.textContent = m.network || 'We could not reach the server. Your text is still here. Please try again.';
    }
    submit.removeAttribute('aria-busy');
    window.turnstile?.reset(); // a token works once; ask for a fresh one before the next try
  });
}

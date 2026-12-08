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
  matchMedia('(min-width: 900px)').addEventListener('change', (e) => e.matches && setOpen(false));
}

// Soundrich phone: plays previous -> redesign once when seen, then the switch is in charge.
const phone = $('[data-phone]');
if (phone) {
  const buttons = [...phone.querySelectorAll('[data-view]')];
  const status = $('[data-phone-status]', phone);
  const labels = { previous: 'Showing the previous website', redesign: 'Showing the redesign' };
  const show = (view, announce = true) => {
    phone.dataset.state = view;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    if (announce && status) status.textContent = labels[view];
  };
  buttons.forEach((b) => b.addEventListener('click', () => { played = true; show(b.dataset.view); }));
  let played = false;
  if (reduced) {
    show('redesign', false);
  } else if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !played) {
        played = true;
        io.disconnect();
        setTimeout(() => show('redesign'), 1100);
      }
    }, { threshold: 0.6 });
    io.observe(phone);
  } else {
    show('redesign', false);
  }
}

// Hero form: carry the website into the full form, then focus the next empty field.
const hero = $('[data-hero-form]');
const full = $('[data-audit-form]');
if (hero && full) {
  hero.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = $('input', hero).value.trim();
    const site = $('[name=website]', full);
    if (value) site.value = value;
    $('#audit').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    const next = [...full.querySelectorAll('input:not([name=company]), textarea')].find((f) => !f.value);
    setTimeout(() => (next || site).focus({ preventScroll: true }), reduced ? 0 : 450);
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

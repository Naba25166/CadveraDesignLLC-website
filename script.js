(() => {
  'use strict';

  const INQUIRY_EMAIL = 'cadveradesignllc@gmail.com';
  const DESKTOP_WIDTH = 900;

  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.getElementById('nav-mobile');
  const navLinks = [...document.querySelectorAll('[data-nav-target]')];

  // Each scrollable section and the nav item that should highlight for it.
  const SECTIONS = [
    { id: 'home', nav: 'home' },
    { id: 'services', nav: 'services' },
    { id: 'about', nav: 'about' },
    { id: 'expertise', nav: 'about' },
    { id: 'portfolio', nav: 'portfolio' },
    { id: 'contact', nav: 'portfolio' }
  ];

  let lastY = window.scrollY;

  // The section crossing the viewport midpoint wins, otherwise the last one
  // above it, so the highlight is never blank.
  const activeSection = () => {
    const mid = window.innerHeight / 2;
    let active = SECTIONS[0].nav;

    for (const section of SECTIONS) {
      const element = document.getElementById(section.id);
      if (!element) continue;

      const { top, bottom } = element.getBoundingClientRect();
      if (top <= mid && bottom >= mid) return section.nav;
      if (top <= mid) active = section.nav;
    }

    return active;
  };

  const onScroll = () => {
    const y = window.scrollY;
    const active = activeSection();

    header.classList.toggle('is-scrolled', y > 10);
    if (y > lastY && y > 140) header.classList.add('is-hidden');
    else if (y < lastY) header.classList.remove('is-hidden');
    lastY = y;

    navLinks.forEach((link) => {
      link.setAttribute('aria-current', link.dataset.navTarget === active ? 'true' : 'false');
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const setMenu = (open) => {
    mobileNav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  toggle.addEventListener('click', () => setMenu(!mobileNav.classList.contains('is-open')));
  mobileNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth >= DESKTOP_WIDTH) setMenu(false);
  });

  document.querySelector('.to-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const form = document.querySelector('.inquiry');
  if (!form) return;

  const status = form.querySelector('.form-status');
  const submit = form.querySelector('button[type="submit"]');

  const RULES = {
    firstName: (value) => value.trim() !== '',
    lastName: (value) => value.trim() !== '',
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
    phone: (value) => value.trim() === '' || /^[\d\s()+.-]{7,}$/.test(value.trim()),
    message: (value) => value.trim() !== ''
  };

  const setFieldState = (field, valid) => {
    form.elements[field].setAttribute('aria-invalid', valid ? 'false' : 'true');
    form.querySelector(`[data-error-for="${field}"]`)?.classList.toggle('is-visible', !valid);
  };

  Object.keys(RULES).forEach((field) => {
    const input = form.elements[field];
    input?.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true' && RULES[field](input.value)) {
        setFieldState(field, true);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const values = {};
    let firstInvalid = null;

    Object.keys(RULES).forEach((field) => {
      const input = form.elements[field];
      values[field] = input.value;

      const valid = RULES[field](values[field]);
      setFieldState(field, valid);
      if (!valid && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      status.textContent = 'Please fix the highlighted fields above.';
      firstInvalid.focus();
      return;
    }

    const subject = `Project Inquiry from ${values.firstName} ${values.lastName}`;
    const body = [
      `Name: ${values.firstName} ${values.lastName}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone.trim() || 'Not provided'}`,
      `Project Type: ${form.elements.projectType.value || 'Not specified'}`,
      '',
      values.message
    ].join('\n');

    window.location.href = `mailto:${INQUIRY_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    submit.textContent = 'SENT!';
    status.textContent = 'Thanks — your email app should now open with your inquiry ready to send.';
  });
})();

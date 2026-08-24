// ---------------------------------------------------------
// Light / dark theme toggle
// Persists the person's explicit choice; falls back to the
// system's prefers-color-scheme until they choose one.
// ---------------------------------------------------------
(function () {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const label = document.querySelector('.theme-toggle__label');
  if (!toggle) return;

  const stored = localStorage.getItem('theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = stored || (systemDark ? 'dark' : 'light');
  applyTheme(initial);

  function applyTheme(mode) {
    root.setAttribute('data-theme', mode);
    toggle.setAttribute('aria-pressed', String(mode === 'dark'));
    if (label) label.textContent = mode === 'dark' ? 'Light' : 'Dark';
  }

  toggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });
})();

// ---------------------------------------------------------
// Mobile navigation toggle
// ---------------------------------------------------------
const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.getElementById('primary-nav');

if (navToggle && primaryNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// ---------------------------------------------------------
// Landmark map: visually exposes every semantic landmark
// (header/nav/main/section/aside/footer) with its ARIA role
// or element name — a live teaching aid for the a11y audience
// this portfolio is built for.
// ---------------------------------------------------------
const landmarkToggle = document.querySelector('.landmark-toggle');

if (landmarkToggle) {
  landmarkToggle.addEventListener('click', () => {
    const isOn = document.body.classList.toggle('show-landmarks');
    landmarkToggle.setAttribute('aria-pressed', String(isOn));
    landmarkToggle.textContent = isOn
      ? 'Hide semantic landmarks'
      : 'Show semantic landmarks';
  });
}

// ---------------------------------------------------------
// Accessible contact form validation
// Errors are associated to fields via aria-describedby and
// announced through a polite live region (#form-status).
// ---------------------------------------------------------
const form = document.getElementById('contact-form');

if (form) {
  const status = document.getElementById('form-status');

  const fields = [
    {
      input: document.getElementById('name'),
      error: document.getElementById('name-error'),
      validate: (v) => v.trim().length > 0,
      message: 'Please enter your name.',
    },
    {
      input: document.getElementById('email'),
      error: document.getElementById('email-error'),
      validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
      message: 'Please enter a valid email address, for example name@example.com.',
    },
    {
      input: document.getElementById('message'),
      error: document.getElementById('message-error'),
      validate: (v) => v.trim().length >= 10,
      message: 'Please enter at least 10 characters.',
    },
  ];

  function setFieldState(field, valid) {
    field.input.setAttribute('aria-invalid', valid ? 'false' : 'true');
    field.error.textContent = valid ? '' : field.message;
  }

  fields.forEach((field) => {
    field.input.addEventListener('blur', () => {
      setFieldState(field, field.validate(field.input.value));
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let allValid = true;
    let firstInvalid = null;

    fields.forEach((field) => {
      const valid = field.validate(field.input.value);
      setFieldState(field, valid);
      if (!valid) {
        allValid = false;
        if (!firstInvalid) firstInvalid = field.input;
      }
    });

    status.classList.remove('success', 'error');

    if (!allValid) {
      status.classList.add('error');
      status.textContent = 'There is a problem with your submission. Please review the highlighted fields.';
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // No backend is wired up in this skeleton — simulate a success state.
    status.classList.add('success');
    status.textContent = 'Thanks! Your message has been noted. (Demo form — no data is actually sent.)';
    form.reset();
    fields.forEach((field) => field.input.removeAttribute('aria-invalid'));
  });
}

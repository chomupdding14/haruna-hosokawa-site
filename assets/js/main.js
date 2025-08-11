// Language toggle logic
(function() {
  const buttons = document.querySelectorAll('.lang-btn');
  let current = localStorage.getItem('lang') || 'en';

  function applyLang(lang) {
    current = lang;
    localStorage.setItem('lang', lang);
    document.querySelectorAll('[data-lang-content]').forEach(el => {
      const target = el.getAttribute('data-lang-content');
      if (target === lang) el.classList.remove('hidden');
      else el.classList.add('hidden');
    });
    // Update html lang attribute
    document.documentElement.setAttribute('lang', lang === 'ja' ? 'ja' : (lang === 'ro' ? 'ro' : 'en'));
  }

  buttons.forEach(btn => btn.addEventListener('click', () => applyLang(btn.dataset.lang)));
  applyLang(current);

  // Year
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Formspree minimal JS feedback
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      try {
        const res = await fetch(form.action, {
          method: form.method,
          body: data,
          headers: { 'Accept': 'application/json' }
        });
        if (res.ok) {
          status.textContent = 'Thanks! Your message has been sent.';
          form.reset();
        } else {
          const json = await res.json();
          status.textContent = json.errors ? json.errors.map(e => e.message).join(', ') : 'Submission failed.';
        }
      } catch (err) {
        status.textContent = 'Network error. Please try again later.';
      }
    });
  }
})();
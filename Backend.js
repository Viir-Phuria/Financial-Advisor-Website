// DOM utilities
function onReady(callback) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', callback);
  } else {
    callback();
  }
}

onReady(() => {
  // Smooth in-page scrolling
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Dynamic year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // FAQ accordion (ARIA-friendly)
  document.querySelectorAll('.accordion .accordion-item button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      const panelId = btn.getAttribute('aria-controls');
      if (!panelId) return;
      const panel = document.getElementById(panelId);
      if (!panel) return;
      if (expanded) {
        panel.hidden = true;
      } else {
        panel.hidden = false;
      }
    });
  });

  // Contact form microcopy and fake submission
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  if (form && statusEl) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('submitBtn');
      if (submitBtn) submitBtn.setAttribute('disabled', 'true');
      statusEl.textContent = 'Sending…';

      // Simulate request; integrate backend or form tool later
      setTimeout(() => {
        statusEl.textContent = 'Thanks! We will reach out within 1 business day.';
        form.reset();
        if (submitBtn) submitBtn.removeAttribute('disabled');
        trackConversion('lead_submission');
      }, 800);
    });
  }
});

// Analytics placeholders
function trackConversion(eventName) {
  // Replace with GTM/GA event push
  // dataLayer.push({ event: eventName });
  try { console.info('[tracking]', eventName); } catch (_) {}
}

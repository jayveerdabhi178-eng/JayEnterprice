(() => {
  'use strict';
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-nav');
  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const expanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!expanded));
      menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
      navigation.classList.toggle('is-open', !expanded);
    });
    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
        navigation.classList.remove('is-open');
      }
    });
  }

  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  const revealTargets = document.querySelectorAll('.intro-grid, .service-tile, .feature-grid, .service-detail, .values-grid article, .gallery-card, .contact-grid, .cta-inner');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((element) => {
      element.classList.add('fade-in');
      observer.observe(element);
    });
  }

  const form = document.querySelector('#enquiry-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const fields = new FormData(form);
      const subject = `Project enquiry from ${fields.get('name')}`;
      const body = [
        `Name: ${fields.get('name')}`,
        `Company: ${fields.get('company') || 'Not provided'}`,
        `Email: ${fields.get('email')}`,
        `Phone: ${fields.get('phone')}`,
        `Service: ${fields.get('service')}`,
        '',
        'Project details:',
        fields.get('message')
      ].join('\n');
      const status = document.querySelector('#form-status');
      // Set the verified business email in the mailto recipient once supplied by the owner.
      const recipient = '';
      if (!recipient) {
        status.textContent = 'Your message is ready, but Jay Enterprise’s email address has not been configured yet. Please use WhatsApp or update the recipient in assets/js/main.js.';
        return;
      }
      window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = 'Your email app should open with the enquiry details. Please send the email to complete your enquiry.';
    });
  }
})();

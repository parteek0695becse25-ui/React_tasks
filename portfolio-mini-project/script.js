// Portfolio interactions. This file is intentionally dependency-free.
(() => {
  const byId = (id) => document.getElementById(id);
  const menuToggle = byId('menuToggle');
  const navLinks = byId('navLinks');
  const navItems = document.querySelectorAll('.nav-link');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    navItems.forEach((link) => link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    }));
  }

  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) navItems.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
  } else {
    document.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'));
  }

  const contactForm = byId('contactForm');
  const formMessage = byId('formMessage');
  if (contactForm && formMessage) contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = byId('name')?.value.trim() || '';
    const email = byId('email')?.value.trim() || '';
    const message = byId('message')?.value.trim() || '';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (name.length < 2) { formMessage.textContent = 'Please enter a name with at least 2 characters.'; byId('name')?.focus(); return; }
    if (!emailPattern.test(email)) { formMessage.textContent = 'Please enter a valid email address.'; byId('email')?.focus(); return; }
    if (message.length < 10) { formMessage.textContent = 'Please write a message with at least 10 characters.'; byId('message')?.focus(); return; }
    formMessage.textContent = 'Opening your email app…';
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:parteek@example.com?subject=${subject}&body=${body}`;
  });

  const year = byId('year');
  if (year) year.textContent = new Date().getFullYear();
})();

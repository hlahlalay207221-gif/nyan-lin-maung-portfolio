/* ============================================================
   Portfolio interactions — vanilla JavaScript
   ============================================================ */

// --- Mobile navigation ---
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// --- Highlight the active section in the nav ---
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    },
    { threshold: 0.35, rootMargin: '-10% 0px -55% 0px' }
  );
  sections.forEach((section) => navObserver.observe(section));
}

// --- Animate skill bars when they scroll into view ---
const bars = document.querySelectorAll('.bar-fill');

if ('IntersectionObserver' in window && bars.length) {
  const barObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.style.width = entry.target.dataset.level || '0%';
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.6 }
  );
  bars.forEach((bar) => barObserver.observe(bar));
} else {
  bars.forEach((bar) => { bar.style.width = bar.dataset.level || '0%'; });
}

// --- Contact form -> open the user's email app ---
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    const subject = `Portfolio message from ${name}`;
    const body = `${message}\n\n— ${name}\n${email}`;

    // TODO: change this address to your real email.
    const to = 'hello@example.com';

    window.location.href =
      `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

// --- Footer year ---
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

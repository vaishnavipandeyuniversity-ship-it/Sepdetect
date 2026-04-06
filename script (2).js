/* ============================================
   script.js — Main JavaScript File
   ============================================ */

/* -------- 1. Dynamic Footer Year -------- */
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* -------- 2. Scroll-Reveal Cards -------- */
/**
 * Uses IntersectionObserver to add a `.visible` class
 * to elements with [data-animate] when they enter the viewport.
 */
const animatedEls = document.querySelectorAll('[data-animate]');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger each card slightly
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, i * 120);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  animatedEls.forEach((el) => observer.observe(el));
} else {
  // Fallback: just make them visible immediately
  animatedEls.forEach((el) => el.classList.add('visible'));
}

/* -------- 3. Header Scroll Shadow -------- */
/**
 * Adds a subtle shadow to the header once the user scrolls down.
 */
const header = document.querySelector('.site-header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    header?.style.setProperty('box-shadow', '0 4px 32px rgba(0,0,0,0.5)');
  } else {
    header?.style.removeProperty('box-shadow');
  }
}, { passive: true });

/* -------- 4. CTA Button Interaction -------- */
const ctaBtn = document.getElementById('ctaBtn');
if (ctaBtn) {
  ctaBtn.addEventListener('click', () => {
    // Smooth-scroll to the features section
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  });
}

/* -------- 5. Contact Form Handling -------- */
const sendBtn      = document.getElementById('sendBtn');
const nameInput    = document.getElementById('nameInput');
const emailInput   = document.getElementById('emailInput');
const messageInput = document.getElementById('messageInput');
const feedback     = document.getElementById('formFeedback');

/**
 * Simple email format validator.
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Shows a feedback message below the form.
 * @param {string} text
 * @param {'success'|'error'} type
 */
function showFeedback(text, type) {
  if (!feedback) return;
  feedback.textContent = text;
  feedback.style.color = type === 'success' ? '#d4ff57' : '#ff7878';

  // Clear after 4 seconds
  setTimeout(() => {
    feedback.textContent = '';
  }, 4000);
}

if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const name    = nameInput?.value.trim();
    const email   = emailInput?.value.trim();
    const message = messageInput?.value.trim();

    // Basic validation
    if (!name) {
      showFeedback('Please enter your name.', 'error');
      nameInput?.focus();
      return;
    }
    if (!email || !isValidEmail(email)) {
      showFeedback('Please enter a valid email address.', 'error');
      emailInput?.focus();
      return;
    }
    if (!message) {
      showFeedback('Please write a message.', 'error');
      messageInput?.focus();
      return;
    }

    // ✅ All good — simulate a send (replace with real API call)
    sendBtn.textContent = 'Sending…';
    sendBtn.disabled = true;

    setTimeout(() => {
      showFeedback(`Thanks, ${name}! Your message was sent.`, 'success');

      // Reset form
      if (nameInput)    nameInput.value    = '';
      if (emailInput)   emailInput.value   = '';
      if (messageInput) messageInput.value = '';

      sendBtn.textContent = 'Send Message';
      sendBtn.disabled    = false;
    }, 1200);
  });
}

/* -------- 6. Smooth Nav Link Scroll -------- */
/**
 * Intercepts nav anchor clicks for smooth scroll behaviour
 * and accounts for the fixed header height.
 */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const headerHeight = header?.offsetHeight ?? 0;
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

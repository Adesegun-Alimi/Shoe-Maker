document.addEventListener('DOMContentLoaded', () => {
  // year in footer
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // nav toggle for mobile
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  if(navToggle && primaryNav){
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      primaryNav.classList.toggle('open', !expanded);
      primaryNav.setAttribute('aria-hidden', expanded ? 'true' : 'false');
    });

    primaryNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        if(window.innerWidth <= 640){
          navToggle.setAttribute('aria-expanded', 'false');
          primaryNav.classList.remove('open');
          primaryNav.setAttribute('aria-hidden', 'true');
        }
      });
    });
  }

  // Dark mode toggle
  const themeToggle = document.getElementById('themeToggle');
  if(themeToggle){
    // Load saved preference
    if(localStorage.getItem('theme') === 'dark'){
      document.body.classList.add('dark');
      themeToggle.textContent = '🔆'; // Light mode icon
    }

    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      themeToggle.textContent = isDark ? '🔆' : '🌗';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  // "Add to cart" micro-interaction
  document.querySelectorAll('.add-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const original = btn.textContent;
      btn.textContent = 'Added ✓';
      btn.disabled = true;
      btn.style.opacity = 0.9;
      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
        btn.style.opacity = 1;
      }, 1100);
    });
  });

  // contact form fake submit
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Sending...';
      setTimeout(() => {
        btn.textContent = 'Sent ✓';
        contactForm.reset();
        setTimeout(() => {
          btn.disabled = false;
          btn.textContent = 'Send';
        }, 1400);
      }, 900);
    });
  }
});

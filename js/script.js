/**
 * IMPERIOdesign BarberShop — script.js
 * Premium Urban Barber · Santo Domingo Este, RD
 * ============================================================
 */

/* ============================================================
   1. NAVBAR — scroll effect + mobile toggle
   ============================================================ */
(function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const toggle   = document.getElementById('navToggle');
  const menu     = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll → add .scrolled class
  const handleScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on load

  // Mobile toggle
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('open');
    document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      menu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && menu.classList.contains('open')) {
      toggle.classList.remove('active');
      menu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const setActiveLink = () => {
    const scrollPos = window.scrollY + 80;
    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      const link   = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach(l => l.classList.remove('active-link'));
          link.classList.add('active-link');
        }
      }
    });
  };
  window.addEventListener('scroll', setActiveLink, { passive: true });
})();

/* ============================================================
   2. REVEAL ON SCROLL — IntersectionObserver
   ============================================================ */
(function initReveal() {
  const revealEls = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right'
  );

  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // only animate once
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => observer.observe(el));

  // Also trigger hero elements on load (above the fold)
  window.addEventListener('load', () => {
    document.querySelectorAll('.hero .reveal-up').forEach(el => {
      el.classList.add('visible');
    });
  });
})();

/* ============================================================
   3. COUNTER ANIMATION — stats bar numbers
   ============================================================ */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target   = parseFloat(el.getAttribute('data-target'));
    const duration = 1800;
    const step     = 16;
    const steps    = duration / step;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Number.isInteger(target)
        ? Math.floor(current)
        : current.toFixed(0);
    }, step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => observer.observe(el));
})();

/* ============================================================
   4. SMOOTH SCROLL — anchor links
   ============================================================ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offsetTop = target.offsetTop - 70;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    });
  });
})();

/* ============================================================
   5. BACK TO TOP BUTTON
   ============================================================ */
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ============================================================
   6. WHATSAPP FLOAT — show after delay
   ============================================================ */
(function initWhatsApp() {
  const wa = document.getElementById('whatsappFloat');
  if (!wa) return;
  wa.style.opacity = '0';
  wa.style.transform = 'scale(0.7)';
  wa.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

  setTimeout(() => {
    wa.style.opacity = '1';
    wa.style.transform = 'scale(1)';
  }, 1500);
})();

/* ============================================================
   7. NAVBAR ACTIVE LINK STYLE
   ============================================================ */
(function injectActiveStyle() {
  const style = document.createElement('style');
  style.textContent = `
    .nav-link.active-link {
      color: var(--gold) !important;
    }
    .nav-link.active-link::after {
      transform: scaleX(1) !important;
    }
  `;
  document.head.appendChild(style);
})();

/* ============================================================
   8. HERO ENTRANCE ANIMATION — staggered fade-in on load
   ============================================================ */
(function initHeroEntrance() {
  document.addEventListener('DOMContentLoaded', () => {
    const heroEls = document.querySelectorAll('.hero .reveal-up');
    heroEls.forEach((el, i) => {
      setTimeout(() => {
        el.style.opacity    = '1';
        el.style.transform  = 'translateY(0)';
      }, 200 + i * 180);
    });
  });
})();

/* ============================================================
   9. GALLERY — subtle parallax on hover
   ============================================================ */
(function initGalleryHover() {
  const items = document.querySelectorAll('.gallery-item');
  items.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect    = item.getBoundingClientRect();
      const x       = (e.clientX - rect.left) / rect.width  - 0.5;
      const y       = (e.clientY - rect.top)  / rect.height - 0.5;
      const ph      = item.querySelector('.gallery-placeholder');
      if (ph) {
        ph.style.transform = `scale(1.07) translate(${x * 8}px, ${y * 8}px)`;
      }
    });
    item.addEventListener('mouseleave', () => {
      const ph = item.querySelector('.gallery-placeholder');
      if (ph) ph.style.transform = '';
    });
  });
})();

/* ============================================================
   10. SERVICE CARDS — tilt effect on hover
   ============================================================ */
(function initCardTilt() {
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect  = card.getBoundingClientRect();
      const x     = (e.clientX - rect.left) / rect.width  - 0.5;
      const y     = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-6px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'all 0.5s ease';
    });
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'border-color 0.35s ease, box-shadow 0.35s ease';
    });
  });
})();

/* ============================================================
   11. PAGE LOAD — remove body flash / loading state
   ============================================================ */
(function initPageLoad() {
  document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.4s ease';
    requestAnimationFrame(() => {
      document.body.style.opacity = '1';
    });
  });
})();

/* ============================================================
   12. STATS BAR — horizontal scroll on mobile
   ============================================================ */
(function initStatsMobile() {
  const statsContainer = document.querySelector('.stats-container');
  if (!statsContainer) return;
  // Makes stats scrollable on very small screens without breaking layout
  if (window.innerWidth < 400) {
    statsContainer.style.overflowX = 'auto';
    statsContainer.style.justifyContent = 'flex-start';
    statsContainer.style.padding = '0 24px';
    statsContainer.style.gap = '32px';
    statsContainer.style.scrollbarWidth = 'none';
  }
})();

/* ============================================================
   13. LOG / DEBUG (dev only)
   ============================================================ */
console.log(
  '%c IMPERIOdesign BarberShop %c\n Santo Domingo Este, RD ',
  'background:#c9a84c;color:#0a0a0a;font-weight:bold;padding:4px 8px;font-size:14px;',
  'background:#0a0a0a;color:#c9a84c;padding:4px 8px;font-size:12px;'
);

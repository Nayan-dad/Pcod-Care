/* ============================================================
   PCOD CARE — home.js
   Premium Homepage Animations & Interactions
   All Django auth logic preserved
   ============================================================ */

'use strict';

// ── 1. AOS INIT ───────────────────────────────────────────
AOS.init({
  duration: 700,
  easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  once: true,
  offset: 80,
});

// ── 2. NAVBAR SCROLL EFFECT ───────────────────────────────
const navbar = document.getElementById('navbar');

function handleNavScroll() {
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();

// ── 3. HAMBURGER MENU ─────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('mobile-open');
    hamburger.setAttribute('aria-expanded', isOpen);
    // Animate hamburger spans
    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    }
  });
}

// ── 4. PROFILE DROPDOWN ───────────────────────────────────
// (Preserves Django auth logic — no routing changes)
const profileTrigger  = document.getElementById('profileTrigger');
const profileDropdown = document.getElementById('profileDropdown');

if (profileTrigger && profileDropdown) {
  profileTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const expanded = profileTrigger.getAttribute('aria-expanded') === 'true';
    profileTrigger.setAttribute('aria-expanded', !expanded);
    profileDropdown.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!profileTrigger.contains(e.target) && !profileDropdown.contains(e.target)) {
      profileTrigger.setAttribute('aria-expanded', 'false');
      profileDropdown.classList.remove('open');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      profileTrigger.setAttribute('aria-expanded', 'false');
      profileDropdown.classList.remove('open');
    }
  });
}

// ── 5. PARTICLE CANVAS ────────────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }, { passive: true });

  const COLORS = ['#ff6fa5', '#b388ff', '#ffc1a6', '#ff9cc2', '#d4a4ff'];
  const COUNT  = 55;

  class Particle {
    constructor() { this.reset(true); }

    reset(initial = false) {
      this.x   = Math.random() * W;
      this.y   = initial ? Math.random() * H : H + 10;
      this.r   = Math.random() * 2.2 + 0.4;
      this.vy  = -(Math.random() * 0.5 + 0.15);
      this.vx  = (Math.random() - 0.5) * 0.25;
      this.a   = 0;
      this.ta  = Math.random() * 0.55 + 0.1;
      this.c   = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.life = 0;
      this.maxLife = Math.random() * 300 + 200;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life++;
      const t = this.life / this.maxLife;
      this.a = t < 0.15
        ? (t / 0.15) * this.ta
        : t > 0.75
          ? ((1 - t) / 0.25) * this.ta
          : this.ta;
      if (this.life > this.maxLife) this.reset();
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.a;
      ctx.fillStyle = this.c;
      ctx.shadowBlur = this.r * 4;
      ctx.shadowColor = this.c;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  const particles = Array.from({ length: COUNT }, () => new Particle());

  function tick() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(tick);
  }

  tick();
})();

// ── 6. COUNTER ANIMATION ──────────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-count'), 10);
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out expo
    const eased = 1 - Math.pow(1 - progress, 4);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString();
  }

  requestAnimationFrame(update);
}

// Observe stat numbers
const counters = document.querySelectorAll('.stat-num[data-count]');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  counters.forEach(c => observer.observe(c));
}

// ── 7. SMOOTH SCROLL (CTA "Learn About PCOS") ────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const id  = this.getAttribute('href');
    const el  = document.querySelector(id);
    if (el) {
      e.preventDefault();
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── 8. ACTIVE NAV LINK ON SCROLL ─────────────────────────
(function trackActiveSection() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
})();

// ── 9. FEATURE CARD TILT EFFECT ──────────────────────────
document.querySelectorAll('.feature-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-8px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';
    setTimeout(() => { card.style.transition = ''; }, 500);
  });
});

// ── 10. MAGNETIC HERO CTA ─────────────────────────────────
const ctaPrimary = document.querySelector('.hero-ctas .cta-primary');
if (ctaPrimary) {
  ctaPrimary.addEventListener('mousemove', (e) => {
    const rect = ctaPrimary.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top  - rect.height / 2;
    ctaPrimary.style.transform = `translateY(-3px) translate(${x * 0.12}px, ${y * 0.18}px)`;
  });
  ctaPrimary.addEventListener('mouseleave', () => {
    ctaPrimary.style.transform = '';
  });
}

// ── 11. LAZY STAGGER FOR HERO CHIPS ──────────────────────
document.querySelectorAll('.chip').forEach((chip, i) => {
  chip.style.animationDelay = `${i * 0.2}s`;
  chip.style.opacity = '0';
  setTimeout(() => {
    chip.style.transition = 'opacity 0.6s ease';
    chip.style.opacity = '1';
  }, 700 + i * 150);
});

// ── 12. SCROLL-LINKED ORB PARALLAX ───────────────────────
(function parallaxOrbs() {
  const orbs = document.querySelectorAll('.orb');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        orbs.forEach((orb, i) => {
          const speed = 0.04 + i * 0.015;
          orb.style.transform = `translateY(${y * speed}px)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();

// ── 13. TESTIMONIAL AUTO-PAUSE ON HOVER ──────────────────
// (handled via CSS animation-play-state in stylesheet)

// ── 14. PAGE LOAD REVEAL ──────────────────────────────────
(function pageReveal() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });
})();

// ── 15. DASHBOARD MOCKUP CHART ANIMATION ─────────────────
(function animateChart() {
  const bars = document.querySelectorAll('.chart-bars .bar');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        bars.forEach((bar, i) => {
          bar.style.animationDelay = `${0.2 + i * 0.1}s`;
          bar.style.animationPlayState = 'running';
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 });

  const chartEl = document.querySelector('.mw-chart');
  if (chartEl) observer.observe(chartEl);
})();

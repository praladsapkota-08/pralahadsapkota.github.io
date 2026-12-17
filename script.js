/* ============================================================
   PRALAHAD SAPKOTA — Portfolio JavaScript
   ============================================================ */

/* ── Loader ─────────────────────────────────────────────────── */
let loaderHidden = false;
function hideLoader() {
  if (loaderHidden) return;
  loaderHidden = true;
  const loader = document.getElementById('loader');
  if (loader) loader.classList.add('hidden');
  document.querySelectorAll('.hero .reveal-up').forEach(el => {
    const delay = parseInt(el.dataset.delay || 0, 10);
    setTimeout(() => el.classList.add('visible'), delay + 200);
  });
}

window.addEventListener('load', () => {
  setTimeout(hideLoader, 1400);
});

// Fallback in case a third-party font or asset delays window.load
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(hideLoader, 2500);
});

/* ── Custom Cursor (desktop fine-pointer only) ──────────────── */
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursor-follower');
const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (cursor && cursorFollower && hasFinePointer) {
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;
  let cursorActivated = false;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!cursorActivated) {
      cursorActivated = true;
      followerX = mouseX;
      followerY = mouseY;
      cursor.classList.add('active');
      cursorFollower.classList.add('active');
    }
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // Smooth follower with RAF
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Cursor scale on hover
  document.querySelectorAll('a, button, .project-card, .contact-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
      cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.4)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  });
}

/* ── Hero Canvas — Particle Grid ───────────────────────────── */
const heroCanvas = document.getElementById('hero-canvas');
const hCtx = heroCanvas ? heroCanvas.getContext('2d') : null;
let particles = [];
let animFrameId;
let lastCanvasWidth = 0;

function resizeHeroCanvas(force = false) {
  if (!heroCanvas) return;
  const nextWidth = heroCanvas.offsetWidth;
  if (!force && nextWidth === lastCanvasWidth) return;
  lastCanvasWidth = nextWidth;
  heroCanvas.width = nextWidth;
  heroCanvas.height = heroCanvas.offsetHeight;
  initParticles();
}

function initParticles() {
  if (!heroCanvas) return;
  particles = [];
  const count = Math.floor((heroCanvas.width * heroCanvas.height) / 10000);
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * heroCanvas.width,
      y: Math.random() * heroCanvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.4 + 0.1,
    });
  }
}

function drawParticles() {
  if (!hCtx || !heroCanvas) return;
  hCtx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);

  // Connections
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = 100;

      if (dist < maxDist) {
        const alpha = (1 - dist / maxDist) * 0.12;
        hCtx.beginPath();
        hCtx.strokeStyle = `rgba(200, 241, 53, ${alpha})`;
        hCtx.lineWidth = 0.5;
        hCtx.moveTo(particles[i].x, particles[i].y);
        hCtx.lineTo(particles[j].x, particles[j].y);
        hCtx.stroke();
      }
    }
  }

  // Dots
  particles.forEach(p => {
    hCtx.beginPath();
    hCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    hCtx.fillStyle = `rgba(200, 241, 53, ${p.alpha})`;
    hCtx.fill();

    // Update position
    p.x += p.vx;
    p.y += p.vy;

    // Bounce off edges
    if (p.x < 0 || p.x > heroCanvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > heroCanvas.height) p.vy *= -1;
  });

  animFrameId = requestAnimationFrame(drawParticles);
}

if (heroCanvas && hCtx) {
  resizeHeroCanvas(true);
  drawParticles();
  window.addEventListener('resize', () => {
    if (heroCanvas.offsetWidth !== lastCanvasWidth) {
      cancelAnimationFrame(animFrameId);
      resizeHeroCanvas(true);
      drawParticles();
    }
  });
}

/* ── Sticky Navbar ──────────────────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

/* ── Mobile hamburger menu ──────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  });
});

/* ── Smooth Scroll ──────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 80; // nav height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── Scroll Reveal ──────────────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.dataset.delay || 0);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

// Observe all reveal elements (excluding hero — those animate after loader)
document.querySelectorAll('.reveal-up:not(.hero .reveal-up), .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* ── Animated Skill Bars ────────────────────────────────────── */
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(fill => {
        const width = fill.dataset.width;
        fill.style.width = width + '%';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-category').forEach(cat => {
  skillObserver.observe(cat);
});

/* ── Count-up Stats ─────────────────────────────────────────── */
function countUp(el, target, duration = 1200) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target + '+';
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-num').forEach(el => {
        countUp(el, parseInt(el.dataset.count));
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ── Footer year ────────────────────────────────────────────── */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ── Active nav link highlighting ───────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--lime)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => activeObserver.observe(s));

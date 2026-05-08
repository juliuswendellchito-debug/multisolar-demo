/* ============================================================
   Multi-Solar — Anime.js v4 Animations (Premium Edition)
   Requires Vite dev server (npm run dev) for module resolution.
   ============================================================ */

import { animate, stagger, spring } from 'animejs';

/* ──────────────────────────────────────────────────────────
   1. Page fade-in — subtle entrance on load
   ────────────────────────────────────────────────────────── */
function initPageFadeIn() {
  document.body.style.opacity = '0';
  animate(document.body, {
    opacity: [0, 1],
    duration: 600,
    ease:     'outQuad',
  });
}

/* ──────────────────────────────────────────────────────────
   2. Hero — slide headline + subtitles in from the left
   ────────────────────────────────────────────────────────── */
function initHero() {
  if (!document.querySelector('.hero-title')) return;

  const sequence = [
    { sel: '.hero-badge',    translateX: -50, translateY: 0,  delay: 200  },
    { sel: '.hero-title',    translateX: -70, translateY: 0,  delay: 350  },
    { sel: '.hero-subtitle', translateX: -50, translateY: 0,  delay: 480  },
    { sel: '.hero-cta',      translateX:   0, translateY: 24, delay: 600  },
    { sel: '.hero-trustpilot', translateX: 0, translateY: 20, delay: 750  },
  ];

  sequence.forEach(({ sel }) => {
    const el = document.querySelector(sel);
    if (el) el.style.opacity = '0';
  });

  sequence.forEach(({ sel, translateX, translateY, delay }) => {
    const el = document.querySelector(sel);
    if (!el) return;

    const props = {
      opacity:  [0, 1],
      duration: 750,
      ease:     'outExpo',
      delay,
    };
    if (translateX) props.translateX = [translateX, 0];
    if (translateY) props.translateY = [translateY, 0];

    animate(el, props);
  });

  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) {
    heroVisual.style.opacity = '0';
    animate(heroVisual, {
      opacity:    [0, 1],
      translateX: [60, 0],
      duration:   800,
      ease:       'outExpo',
      delay:      300,
    });
  }
}

/* ──────────────────────────────────────────────────────────
   3. Hero parallax — image drifts up slowly on scroll
   ────────────────────────────────────────────────────────── */
function initParallax() {
  const hero = document.querySelector('.hero');
  const heroWrap = document.querySelector('.hero-image-wrap');
  if (!hero || !heroWrap) return;

  function onScroll() {
    const scrollY = window.scrollY;
    if (scrollY > hero.offsetHeight + 100) return;
    heroWrap.style.transform = `translateY(${-scrollY * 0.1}px)`;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ──────────────────────────────────────────────────────────
   4. Product & Deal Cards — scale up as they enter viewport
   ────────────────────────────────────────────────────────── */
function initCards() {
  const cards = document.querySelectorAll('.product-card, .deal-card');
  if (!cards.length) return;

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'scale(0.9) translateY(20px)';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animate(entry.target, {
          opacity:    [0, 1],
          scale:      [0.9, 1],
          translateY: [20, 0],
          duration:   500,
          ease:       'outExpo',
        });
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  cards.forEach(card => observer.observe(card));
}

/* ──────────────────────────────────────────────────────────
   5. Feature Cards — staggered fade + slide up on scroll
   ────────────────────────────────────────────────────────── */
function initFeatureCards() {
  const cards = document.querySelectorAll('.feature-card');
  if (!cards.length) return;

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(32px)';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some(e => e.isIntersecting)) return;
      cards.forEach((card, i) => {
        animate(card, {
          opacity:    [0, 1],
          translateY: [32, 0],
          duration:   600,
          ease:       'outExpo',
          delay:      i * 130,
        });
      });
      observer.disconnect();
    },
    { threshold: 0.15 }
  );

  if (cards[0]) observer.observe(cards[0]);
}

/* ──────────────────────────────────────────────────────────
   6. Brands — infinite marquee + clone for seamless loop
   ────────────────────────────────────────────────────────── */
function initBrandsMarquee() {
  const track = document.getElementById('brands-track');
  if (!track) return;

  // Duplicate all items so the CSS scroll loops seamlessly at -50%
  const originals = Array.from(track.children);
  originals.forEach(item => {
    const clone = item.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });
}

/* ──────────────────────────────────────────────────────────
   7. Reviews — slide in from sides on scroll
   ────────────────────────────────────────────────────────── */
function initReviews() {
  const cards = document.querySelectorAll('.testimonial-card');
  if (!cards.length) return;

  // Directional entrance: left | up | right
  const dirs = [
    { translateX: -55, translateY: 0,  delay: 0   },
    { translateX:   0, translateY: 40, delay: 120  },
    { translateX:  55, translateY: 0,  delay: 240  },
  ];

  cards.forEach(card => { card.style.opacity = '0'; });

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some(e => e.isIntersecting)) return;
      cards.forEach((card, i) => {
        const { translateX, translateY, delay } = dirs[i] || { translateX: 0, translateY: 24, delay: i * 130 };
        const props = { opacity: [0, 1], duration: 650, ease: 'outExpo', delay };
        if (translateX) props.translateX = [translateX, 0];
        if (translateY) props.translateY = [translateY, 0];
        animate(card, props);
      });
      observer.disconnect();
    },
    { threshold: 0.15 }
  );

  if (cards[0]) observer.observe(cards[0]);
}

/* ──────────────────────────────────────────────────────────
   8. Add-to-Cart — bounce button + pulse navbar cart icon
   ────────────────────────────────────────────────────────── */
function initCartAnimation() {
  function bounceBtn(btn) {
    btn.style.transform = 'scale(0.84)';
    animate(btn, {
      scale: [0.84, 1],
      ease:  spring({ bounce: 0.4, duration: 380 }),
      onComplete: () => console.log('Cart button spring complete'),
    });

    const cartWrapper = document.querySelector('.cart-icon-wrapper');
    if (cartWrapper) {
      animate(cartWrapper, {
        scale:    [1, 1.45, 1],
        duration: 480,
        ease:     'outElastic(1, 0.45)',
        delay:    180,
      });
    }

    const badge = document.getElementById('cart-count');
    if (badge && badge.style.display !== 'none') {
      animate(badge, {
        scale:           [1, 1.6, 1],
        backgroundColor: ['#f97316', '#fbbf24', '#f97316'],
        duration:        400,
        ease:            'outExpo',
        delay:           220,
      });
    }
  }

  document.addEventListener('click', function (e) {
    const btn = e.target.closest('button');
    if (!btn) return;
    const isCartBtn =
      (btn.getAttribute('onclick') || '').includes('Cart.add') ||
      btn.classList.contains('bundle-add-btn') ||
      btn.classList.contains('promo-add-btn') ||
      btn.id === 'add-to-cart-btn';
    if (isCartBtn) bounceBtn(btn);
  }, true);
}

/* ──────────────────────────────────────────────────────────
   9. Hero Stats — count up from 0 when scrolled into view
   ────────────────────────────────────────────────────────── */
function initStats() {
  const statEls = document.querySelectorAll('.hero-stat-number');
  if (!statEls.length) return;

  function parse(text) {
    const stripped = text.trim().replace(/[\.,]/g, '');
    const match    = stripped.match(/^([\d]+)(.*)/);
    if (!match) return null;
    return { end: parseFloat(match[1]), suffix: match[2] };
  }

  const stats = Array.from(statEls).map(el => ({ el, ...parse(el.textContent) }));

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some(e => e.isIntersecting)) return;
      stats.forEach(({ el, end, suffix }) => {
        if (end == null) return;
        const counter = { value: 0 };
        animate(counter, {
          value:    end,
          duration: 1800,
          ease:     'outExpo',
          onUpdate: () => {
            el.textContent = Math.floor(counter.value).toLocaleString('nl-NL') + suffix;
          },
        });
      });
      observer.disconnect();
    },
    { threshold: 0.5 }
  );

  if (statEls[0]) observer.observe(statEls[0]);
}

/* ──────────────────────────────────────────────────────────
   10. Section headers — fade + rise on scroll
   ────────────────────────────────────────────────────────── */
function initSectionHeaders() {
  const headers = document.querySelectorAll('.section-header');
  if (!headers.length) return;

  headers.forEach(h => { h.style.opacity = '0'; });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animate(entry.target, {
          opacity:    [0, 1],
          translateY: [28, 0],
          duration:   600,
          ease:       'outExpo',
        });
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.2 }
  );

  headers.forEach(h => observer.observe(h));
}

/* ──────────────────────────────────────────────────────────
   11. Newsletter particles — floating solar dots
   ────────────────────────────────────────────────────────── */
function initNewsletterParticles() {
  const section = document.querySelector('.newsletter-section');
  if (!section) return;

  const count = 22;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span');
    dot.className = 'newsletter-particle';
    const size = 2 + Math.random() * 5;
    Object.assign(dot.style, {
      width:             size + 'px',
      height:            size + 'px',
      left:              Math.random() * 100 + '%',
      bottom:            '-8px',
      animationDuration: (5 + Math.random() * 9) + 's',
      animationDelay:    (Math.random() * 8) + 's',
      opacity:           String(0.3 + Math.random() * 0.5),
    });
    section.appendChild(dot);
  }
}

/* ──────────────────────────────────────────────────────────
   12. SVG hexagon pattern — injected into features section
   ────────────────────────────────────────────────────────── */
function initFeatureSVGPattern() {
  const section = document.querySelector('.why-section');
  if (!section) return;

  const ns  = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = [
    'position:absolute', 'top:0', 'left:0',
    'width:100%', 'height:100%',
    'pointer-events:none', 'z-index:0',
  ].join(';');

  svg.innerHTML = `
    <defs>
      <pattern id="hexGrid" x="0" y="0" width="28" height="49" patternUnits="userSpaceOnUse">
        <path d="M14 33.3L1 26V13L14 5.7 27 13v13L14 33.3z
                 M0 0v12L14 19.3 28 12V0
                 M0 49v-12L14 29.7 28 37v12"
              fill="none" stroke="#d97706"
              stroke-opacity="0.1" stroke-width="0.9"/>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#hexGrid)"/>
  `;

  section.insertBefore(svg, section.firstChild);

  // Ensure content sits above the pattern
  section.querySelectorAll(':scope > *:not(svg)').forEach(el => {
    if (!el.style.position) el.style.position = 'relative';
    if (!el.style.zIndex)   el.style.zIndex   = '1';
  });
}

/* ──────────────────────────────────────────────────────────
   13. Category Cards — spring up with stagger on scroll
   ────────────────────────────────────────────────────────── */
function initCategoryCards() {
  const cards = document.querySelectorAll('.category-card');
  if (!cards.length) return;

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(60px) scale(0.93)';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some(e => e.isIntersecting)) return;
      animate(cards, {
        opacity:    [0, 1],
        translateY: [60, 0],
        scale:      [0.93, 1],
        delay:      stagger(90),
        ease:       spring({ bounce: 0.25, duration: 350 }),
        onComplete: () => console.log('Category cards spring complete'),
      });
      observer.disconnect();
    },
    { threshold: 0.08 }
  );

  if (cards[0]) observer.observe(cards[0]);
}

/* ──────────────────────────────────────────────────────────
   14. Scroll-to-top button — appears after 400px scroll
   ────────────────────────────────────────────────────────── */
function initScrollToTop() {
  const btn = document.createElement('button');
  btn.id = 'scroll-top-btn';
  btn.setAttribute('aria-label', 'Scroll naar boven');
  btn.innerHTML = '&#8679;';
  document.body.appendChild(btn);

  function onScroll() {
    btn.classList.toggle('visible', window.scrollY > 400);
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    animate(btn, {
      scale:    [1, 0.85, 1.1, 1],
      duration: 400,
      ease:     'outElastic(1, 0.5)',
    });
  });
}

/* ──────────────────────────────────────────────────────────
   Boot
   ────────────────────────────────────────────────────────── */
function boot() {
  initPageFadeIn();
  initHero();
  initParallax();
  initCards();
  initFeatureCards();
  initBrandsMarquee();
  initReviews();
  initCartAnimation();
  initStats();
  initSectionHeaders();
  initNewsletterParticles();
  initFeatureSVGPattern();
  initCategoryCards();
  initScrollToTop();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

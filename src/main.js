import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ROASTS, SLIDES, UI_COPY } from './data/roasts.js';
import { CoffeeStage } from './scene/CoffeeScene.js';

gsap.registerPlugin(ScrollTrigger);

let currentLang = 'en';
let activeRoast = 0;
let activeSlide = 0;
let stage;
let lenis;

const preloaderEl = document.getElementById('preloader');
const preloaderPercentEl = document.getElementById('preloader-percent');
const preloaderFillEl = document.getElementById('preloader-fill');
const headerEl = document.getElementById('site-header');
const showcaseBgEl = document.getElementById('showcase-bg');
const showcaseSpotlightEl = document.getElementById('showcase-spotlight');
const roastSwitcherEl = document.getElementById('roast-switcher');
const roastPanelsEl = document.getElementById('roast-panels');
const cultureDimEl = document.getElementById('culture-dim');

const carouselTrackEl = document.getElementById('carousel-track');
const slideCounterEl = document.getElementById('slide-counter');
const carouselCaptionEl = document.getElementById('carousel-caption');

const modalBackdrop = document.getElementById('info-modal');
const modalEyebrow = document.getElementById('modal-eyebrow');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');

function renderRoastPanels() {
  const copy = UI_COPY[currentLang];
  roastPanelsEl.innerHTML = ROASTS.map((roast, idx) => {
    const t = roast[currentLang];
    const isDark = roast.id === 'sumatra';
    return `
      <article class="roast-panel ${isDark ? 'is-dark-bg' : ''}" id="roast-${roast.id}" data-roast-panel="${idx}">
        <header class="roast-panel__header">
          <span class="roast-panel__num">${roast.num}</span>
          <h2 class="roast-panel__name">${t.name}</h2>
        </header>
        <div class="roast-panel__rule"></div>
        <div class="roast-panel__body">
          <div class="roast-panel__meta">
            <div class="roast-meta-row">
              <span>${t.type}</span>
              <span>·</span>
              <span>${t.harvest}</span>
            </div>
            <p class="roast-notes">${t.notes}</p>
          </div>
          <div aria-hidden="true"></div>
          <div class="roast-panel__detail">
            <h3 class="heading-4">${t.headline}</h3>
            <p class="body-copy">${t.description}</p>
            <div class="roast-actions">
              <button type="button" class="action-btn" data-modal-type="tech" data-roast-idx="${idx}">
                ${copy.techBtn}
              </button>
              <button type="button" class="action-btn" data-modal-type="pairing" data-roast-idx="${idx}">
                ${copy.pairingBtn}
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderSlides() {
  carouselTrackEl.innerHTML = SLIDES.map(
    (s, i) => `
      <div class="carousel-slide">
        <img src="${s.src}" alt="${currentLang === 'fr' ? s.captionFr : s.captionEn}" loading="${i === 0 ? 'eager' : 'lazy'}" />
      </div>
    `
  ).join('');
  updateSlideUI();
}

function updateSlideUI() {
  carouselTrackEl.style.transform = `translate3d(-${activeSlide * 100}%, 0, 0)`;
  slideCounterEl.textContent = `${String(activeSlide + 1).padStart(2, '0')} / ${String(SLIDES.length).padStart(2, '0')}`;
  const slide = SLIDES[activeSlide];
  carouselCaptionEl.textContent = currentLang === 'fr' ? slide.captionFr : slide.captionEn;
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const copy = UI_COPY[lang];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (copy[key] !== undefined) {
      if (copy[key].includes('\n')) {
        el.innerHTML = copy[key].replace(/\n/g, '<br />');
      } else {
        el.textContent = copy[key];
      }
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === lang);
  });

  renderRoastPanels();
  updateSlideUI();
  ScrollTrigger.refresh();
}

function setActiveRoast(idx) {
  activeRoast = idx;
  const roast = ROASTS[idx];
  if (stage) stage.setVariant(idx);

  showcaseBgEl.style.backgroundColor = roast.color;
  const isDarkBg = roast.id === 'sumatra';
  headerEl.setAttribute('data-theme', isDarkBg ? 'light' : 'dark');

  document.querySelectorAll('.roast-pill').forEach((pill, i) => {
    const active = i === idx;
    pill.classList.toggle('is-active', active);
    pill.setAttribute('aria-selected', String(active));
  });
}

function openModal({ eyebrow, title, html }) {
  modalEyebrow.textContent = eyebrow;
  modalTitle.textContent = title;
  modalBody.innerHTML = html;
  modalBackdrop.hidden = false;
  if (lenis) lenis.stop();
}

function closeModal() {
  modalBackdrop.hidden = true;
  if (lenis) lenis.start();
}

function jumpToTarget(selector) {
  const target = document.querySelector(selector);
  if (!target) return;
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.2 });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

function initScrollChoreography() {
  if (!stage) return;

  // 1. Hero -> Behind the brand transition
  gsap.timeline({
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onEnter: () => headerEl.setAttribute('data-theme', 'light'),
      onEnterBack: () => headerEl.setAttribute('data-theme', 'light'),
    },
  })
    .to(stage.pose, {
      x: 1.12,
      y: -0.08,
      rx: 0.22,
      ry: 0.95,
      rz: -0.06,
      scale: 0.92,
      ease: 'none',
    })
    .to('.hero-title', { y: -60, opacity: 0.25, ease: 'none' }, 0);

  // 2. Behind the brand -> Showcase entry
  ScrollTrigger.create({
    trigger: '#behind',
    start: 'top 65px',
    end: 'bottom 65px',
    onEnter: () => headerEl.setAttribute('data-theme', 'dark'),
    onLeaveBack: () => headerEl.setAttribute('data-theme', 'light'),
  });

  gsap.to(stage.pose, {
    x: 0,
    y: -0.06,
    rx: 0.16,
    ry: 0.12,
    rz: 0,
    scale: 1.0,
    ease: 'none',
    scrollTrigger: {
      trigger: '#behind',
      start: 'center center',
      end: 'bottom top',
      scrub: true,
    },
  });

  // 3. Roast Showcase Panels (01, 02, 03)
  ScrollTrigger.create({
    trigger: '#showcase',
    start: 'top 65%',
    end: 'bottom 45%',
    onEnter: () => {
      showcaseBgEl.classList.add('is-visible');
      showcaseSpotlightEl.classList.add('is-visible');
      roastSwitcherEl.classList.add('is-visible');
      setActiveRoast(activeRoast);
    },
    onLeave: () => {
      showcaseBgEl.classList.remove('is-visible');
      showcaseSpotlightEl.classList.remove('is-visible');
      roastSwitcherEl.classList.remove('is-visible');
    },
    onEnterBack: () => {
      showcaseBgEl.classList.add('is-visible');
      showcaseSpotlightEl.classList.add('is-visible');
      roastSwitcherEl.classList.add('is-visible');
      setActiveRoast(activeRoast);
    },
    onLeaveBack: () => {
      showcaseBgEl.classList.remove('is-visible');
      showcaseSpotlightEl.classList.remove('is-visible');
      roastSwitcherEl.classList.remove('is-visible');
      headerEl.setAttribute('data-theme', 'dark');
    },
  });

  document.querySelectorAll('[data-roast-panel]').forEach((panel, idx) => {
    ScrollTrigger.create({
      trigger: panel,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => setActiveRoast(idx),
      onEnterBack: () => setActiveRoast(idx),
    });

    gsap.to(stage.pose, {
      ry: idx * Math.PI * 2 + (idx === 1 ? 0.32 : idx === 2 ? -0.28 : 0.12),
      rx: 0.15 + (idx % 2 === 0 ? 0.06 : -0.03),
      rz: idx === 1 ? 0.04 : -0.03,
      ease: 'none',
      scrollTrigger: {
        trigger: panel,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  });

  // 4. Culture Sequence: Macro 3D inspection + two-title crossfade
  const cultureTl = gsap.timeline({
    scrollTrigger: {
      trigger: '#culture',
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onEnter: () => headerEl.setAttribute('data-theme', 'light'),
      onLeave: () => {
        stage.pose.visible = 0;
        headerEl.setAttribute('data-theme', 'dark');
      },
      onEnterBack: () => {
        stage.pose.visible = 1;
        headerEl.setAttribute('data-theme', 'light');
      },
      onLeaveBack: () => {
        stage.pose.visible = 1;
      },
    },
  });

  cultureTl
    .to(cultureDimEl, { opacity: 1, duration: 0.25 }, 0)
    .to(
      stage.pose,
      {
        x: 0,
        y: -0.18,
        camZ: 3.1,
        camY: 0.58,
        rx: 0.44,
        ry: 4.8,
        rz: -0.12,
        scale: 1.05,
        duration: 0.85,
      },
      0
    )
    .to('.culture-title--first', { opacity: 1, duration: 0.2 }, 0.1)
    .to('.culture-title--first', { opacity: 0, duration: 0.2 }, 0.45)
    .to('.culture-title--second', { opacity: 1, duration: 0.25 }, 0.52)
    .to('.culture-title--second', { opacity: 0, duration: 0.15 }, 0.88)
    .to(cultureDimEl, { opacity: 0, duration: 0.15 }, 0.88)
    .to(stage.pose, { visible: 0, duration: 0.1 }, 0.92);

  // Ensure hero/showcase WebGL stage stays hidden once entering Heritage & below
  ScrollTrigger.create({
    trigger: '#heritage',
    start: 'top 90%',
    onEnter: () => {
      stage.pose.visible = 0;
      stage.current.visible = 0;
    },
    onLeaveBack: () => {
      stage.pose.visible = 1;
    },
  });

  // 5. Region map dark header contrast
  ScrollTrigger.create({
    trigger: '#region',
    start: 'top 65px',
    end: 'bottom 65px',
    onEnter: () => headerEl.setAttribute('data-theme', 'light'),
    onLeave: () => headerEl.setAttribute('data-theme', 'dark'),
    onEnterBack: () => headerEl.setAttribute('data-theme', 'light'),
    onLeaveBack: () => headerEl.setAttribute('data-theme', 'dark'),
  });

  // 6. Buy Section 3D cup reveal
  ScrollTrigger.create({
    trigger: '#buy',
    start: 'top 85%',
    end: 'bottom top',
    onUpdate: (self) => {
      const revealP = gsap.utils.clamp(0, 1, self.progress * 1.9);
      stage.setBuyVisible(self.isActive, revealP);
    },
    onLeave: () => stage.setBuyVisible(false, 1),
    onLeaveBack: () => stage.setBuyVisible(false, 0),
  });
}

function initInteractions() {
  // Dropdown
  const menuBtn = document.getElementById('roasts-menu-btn');
  const dropdown = document.getElementById('roasts-dropdown');

  menuBtn.addEventListener('click', () => {
    const open = !dropdown.hidden;
    dropdown.hidden = open;
    menuBtn.setAttribute('aria-expanded', String(!open));
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header-center')) {
      dropdown.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Roast jump links (header dropdown, hero menu, footer)
  document.addEventListener('click', (e) => {
    const jumpBtn = e.target.closest('[data-jump-roast]');
    if (jumpBtn) {
      const idx = Number(jumpBtn.dataset.jumpRoast);
      dropdown.hidden = true;
      setActiveRoast(idx);
      jumpToTarget(`#roast-${ROASTS[idx].id}`);
      return;
    }

    const pillBtn = e.target.closest('[data-roast-index]');
    if (pillBtn) {
      const idx = Number(pillBtn.dataset.roastIndex);
      setActiveRoast(idx);
      jumpToTarget(`#roast-${ROASTS[idx].id}`);
      return;
    }

    const modalBtn = e.target.closest('[data-modal-type]');
    if (modalBtn) {
      const idx = Number(modalBtn.dataset.roastIdx);
      const type = modalBtn.dataset.modalType;
      const roast = ROASTS[idx];
      const t = roast[currentLang];

      if (type === 'tech') {
        const rows = Object.entries(t.tech)
          .map(([k, v]) => `<div class="spec-row"><span>${k}</span><strong>${v}</strong></div>`)
          .join('');
        openModal({
          eyebrow: `${roast.num} · ${t.type}`,
          title: t.headline,
          html: rows,
        });
      } else {
        const items = t.pairing
          .map(
            (p) => `
              <div class="pairing-item">
                <strong>${p.title}</strong>
                <p>${p.detail}</p>
              </div>
            `
          )
          .join('');
        openModal({
          eyebrow: UI_COPY[currentLang].pairingBtn,
          title: t.name,
          html: items,
        });
      }
      return;
    }

    const partnerBtn = e.target.closest('.partner-btn');
    if (partnerBtn) {
      const partner = partnerBtn.dataset.partner;
      openModal({
        eyebrow: currentLang === 'fr' ? 'Partenaire Torréfacteur' : 'Roastery Partner',
        title: partner,
        html:
          currentLang === 'fr'
            ? `<p class="body-copy">Tous les cafés ABRINGO et nos gobelets signatures sont disponibles en boutique et en ligne chez <strong>${partner}</strong>.</p><br/><p class="body-copy">Pour les commandes en gros : <a class="email-link" href="mailto:hello@abringocoffee.com">hello@abringocoffee.com</a></p>`
            : `<p class="body-copy">All ABRINGO single-origin roasts and signature 3D café cups are stocked fresh weekly through <strong>${partner}</strong>.</p><br/><p class="body-copy">Wholesale &amp; café inquiries: <a class="email-link" href="mailto:hello@abringocoffee.com">hello@abringocoffee.com</a></p>`,
      });
    }
  });

  // Smooth anchor links
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href && href.length > 1) {
        e.preventDefault();
        jumpToTarget(href);
      }
    });
  });

  // Language buttons
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Carousel controls
  document.getElementById('slide-prev').addEventListener('click', () => {
    activeSlide = (activeSlide - 1 + SLIDES.length) % SLIDES.length;
    updateSlideUI();
  });
  document.getElementById('slide-next').addEventListener('click', () => {
    activeSlide = (activeSlide + 1) % SLIDES.length;
    updateSlideUI();
  });

  // Modal close
  document.getElementById('modal-close').addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalBackdrop.hidden) closeModal();
  });
}

function bootstrap() {
  renderRoastPanels();
  renderSlides();
  initInteractions();

  lenis = new Lenis({
    duration: 1.15,
    smoothWheel: true,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  const heroCanvas = document.getElementById('hero-canvas');
  const buyCanvas = document.getElementById('buy-canvas');

  let dismissed = false;
  const finishPreloader = () => {
    if (dismissed) return;
    dismissed = true;
    preloaderPercentEl.textContent = '100%';
    preloaderFillEl.style.width = '100%';
    setTimeout(() => preloaderEl.classList.add('is-done'), 260);
  };

  // Fallback timeout in case slow network
  setTimeout(finishPreloader, 4000);

  stage = new CoffeeStage({
    heroCanvas,
    buyCanvas,
    onProgress: (pct) => {
      preloaderPercentEl.textContent = `${pct}%`;
      preloaderFillEl.style.width = `${pct}%`;
    },
    onReady: () => {
      finishPreloader();
      initScrollChoreography();
    },
  });
}

bootstrap();

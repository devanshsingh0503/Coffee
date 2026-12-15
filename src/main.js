import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ROASTS, SLIDES } from './data/roasts.js';
import { CoffeeStage } from './scene/CoffeeScene.js';
import { initScrollChoreography } from './scroll/choreography.js';
import {
  applyTranslations,
  buildPartnerModalContent,
  buildRoastModalContent,
  renderRoastPanels,
  renderSlides,
  updateRoastPanelsLanguage,
  updateSlideUI,
} from './ui/renderers.js';

gsap.registerPlugin(ScrollTrigger);

const state = {
  lang: 'en',
  activeRoast: 0,
  activeSlide: 0,
  stage: null,
  lenis: null,
};

const dom = {
  preloader: document.getElementById('preloader'),
  preloaderPercent: document.getElementById('preloader-percent'),
  preloaderFill: document.getElementById('preloader-fill'),
  header: document.getElementById('site-header'),
  showcaseBg: document.getElementById('showcase-bg'),
  showcaseSpotlight: document.getElementById('showcase-spotlight'),
  roastSwitcher: document.getElementById('roast-switcher'),
  roastPanels: document.getElementById('roast-panels'),
  cultureDim: document.getElementById('culture-dim'),
  carouselTrack: document.getElementById('carousel-track'),
  slideCounter: document.getElementById('slide-counter'),
  carouselCaption: document.getElementById('carousel-caption'),
  modalBackdrop: document.getElementById('info-modal'),
  modalEyebrow: document.getElementById('modal-eyebrow'),
  modalTitle: document.getElementById('modal-title'),
  modalBody: document.getElementById('modal-body'),
  menuBtn: document.getElementById('roasts-menu-btn'),
  dropdown: document.getElementById('roasts-dropdown'),
};

function syncSlideUI() {
  updateSlideUI({
    trackEl: dom.carouselTrack,
    counterEl: dom.slideCounter,
    captionEl: dom.carouselCaption,
    activeSlide: state.activeSlide,
    lang: state.lang,
  });
}

function selectRoast(idx) {
  state.activeRoast = idx;
  const roast = ROASTS[idx];
  state.stage?.setVariant(idx);

  dom.showcaseBg.style.backgroundColor = roast.color;
  dom.header.setAttribute('data-theme', roast.id === 'sumatra' ? 'light' : 'dark');

  document.querySelectorAll('.roast-pill').forEach((pill, i) => {
    const active = i === idx;
    pill.classList.toggle('is-active', active);
    pill.setAttribute('aria-selected', String(active));
  });
}

function openModal({ eyebrow, title, html }) {
  dom.modalEyebrow.textContent = eyebrow;
  dom.modalTitle.textContent = title;
  dom.modalBody.innerHTML = html;
  dom.modalBackdrop.hidden = false;
  state.lenis?.stop();
}

function closeModal() {
  dom.modalBackdrop.hidden = true;
  state.lenis?.start();
}

function jumpToTarget(selector) {
  const target = document.querySelector(selector);
  if (!target) return;
  if (state.lenis) {
    state.lenis.scrollTo(target, { duration: 1.2 });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

function switchLanguage(lang) {
  state.lang = lang;
  applyTranslations(lang);
  updateRoastPanelsLanguage(dom.roastPanels, lang);
  syncSlideUI();
}

function bindInteractions() {
  dom.menuBtn.addEventListener('click', () => {
    const open = !dom.dropdown.hidden;
    dom.dropdown.hidden = open;
    dom.menuBtn.setAttribute('aria-expanded', String(!open));
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header-center')) {
      dom.dropdown.hidden = true;
      dom.menuBtn.setAttribute('aria-expanded', 'false');
    }

    const jumpBtn = e.target.closest('[data-jump-roast], [data-roast-index]');
    if (jumpBtn) {
      const idx = Number(jumpBtn.dataset.jumpRoast ?? jumpBtn.dataset.roastIndex);
      dom.dropdown.hidden = true;
      selectRoast(idx);
      jumpToTarget(`#roast-${ROASTS[idx].id}`);
      return;
    }

    const modalBtn = e.target.closest('[data-modal-type]');
    if (modalBtn) {
      const idx = Number(modalBtn.dataset.roastIdx);
      openModal(buildRoastModalContent(idx, modalBtn.dataset.modalType, state.lang));
      return;
    }

    const partnerBtn = e.target.closest('.partner-btn');
    if (partnerBtn) {
      openModal(buildPartnerModalContent(partnerBtn.dataset.partner, state.lang));
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href && href.length > 1) {
        e.preventDefault();
        jumpToTarget(href);
      }
    });
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchLanguage(btn.dataset.lang));
  });

  document.getElementById('slide-prev').addEventListener('click', () => {
    state.activeSlide = (state.activeSlide - 1 + SLIDES.length) % SLIDES.length;
    syncSlideUI();
  });

  document.getElementById('slide-next').addEventListener('click', () => {
    state.activeSlide = (state.activeSlide + 1) % SLIDES.length;
    syncSlideUI();
  });

  document.getElementById('modal-close').addEventListener('click', closeModal);
  dom.modalBackdrop.addEventListener('click', (e) => {
    if (e.target === dom.modalBackdrop) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !dom.modalBackdrop.hidden) closeModal();
  });
}

function bootstrap() {
  renderRoastPanels(dom.roastPanels, state.lang);
  renderSlides(dom.carouselTrack, state.lang);
  syncSlideUI();
  bindInteractions();

  state.lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  state.lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => state.lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  let dismissed = false;
  const finishPreloader = () => {
    if (dismissed) return;
    dismissed = true;
    dom.preloaderPercent.textContent = '100%';
    dom.preloaderFill.style.width = '100%';
    setTimeout(() => dom.preloader.classList.add('is-done'), 260);
  };

  setTimeout(finishPreloader, 4000);

  state.stage = new CoffeeStage({
    heroCanvas: document.getElementById('hero-canvas'),
    buyCanvas: document.getElementById('buy-canvas'),
    onProgress: (pct) => {
      dom.preloaderPercent.textContent = `${pct}%`;
      dom.preloaderFill.style.width = `${pct}%`;
    },
    onReady: () => {
      finishPreloader();
      initScrollChoreography({
        stage: state.stage,
        headerEl: dom.header,
        showcaseBgEl: dom.showcaseBg,
        showcaseSpotlightEl: dom.showcaseSpotlight,
        roastSwitcherEl: dom.roastSwitcher,
        cultureDimEl: dom.cultureDim,
        getActiveRoast: () => state.activeRoast,
        onSelectRoast: selectRoast,
      });
    },
  });
}

bootstrap();

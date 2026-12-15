import { ROASTS, SLIDES, UI_COPY } from '../data/roasts.js';

/** Renders the three localized roast showcase panels into the container. */
export function renderRoastPanels(container, lang) {
  const copy = UI_COPY[lang];
  container.innerHTML = ROASTS.map((roast, idx) => {
    const t = roast[lang];
    const isDark = roast.id === 'sumatra';
    return `
      <article class="roast-panel ${isDark ? 'is-dark-bg' : ''}" id="roast-${roast.id}" data-roast-panel="${idx}">
        <header class="roast-panel__header">
          <span class="roast-panel__num">${roast.num}</span>
          <h2 class="roast-panel__name" data-roast-field="name">${t.name}</h2>
        </header>
        <div class="roast-panel__rule"></div>
        <div class="roast-panel__body">
          <div class="roast-panel__meta">
            <div class="roast-meta-row">
              <span data-roast-field="type">${t.type}</span>
              <span>·</span>
              <span data-roast-field="harvest">${t.harvest}</span>
            </div>
            <p class="roast-notes" data-roast-field="notes">${t.notes}</p>
          </div>
          <div class="roast-panel__detail">
            <h3 class="heading-4" data-roast-field="headline">${t.headline}</h3>
            <p class="body-copy" data-roast-field="description">${t.description}</p>
            <div class="roast-actions">
              <button type="button" class="action-btn" data-modal-type="tech" data-roast-idx="${idx}" data-roast-field="techBtn">
                ${copy.techBtn}
              </button>
              <button type="button" class="action-btn" data-modal-type="pairing" data-roast-idx="${idx}" data-roast-field="pairingBtn">
                ${copy.pairingBtn}
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/** Updates roast panel copy in-place when switching language without replacing DOM nodes. */
export function updateRoastPanelsLanguage(container, lang) {
  const copy = UI_COPY[lang];
  container.querySelectorAll('[data-roast-panel]').forEach((panel, idx) => {
    const t = ROASTS[idx][lang];
    const set = (field, text) => {
      const el = panel.querySelector(`[data-roast-field="${field}"]`);
      if (el) el.textContent = text;
    };
    set('name', t.name);
    set('type', t.type);
    set('harvest', t.harvest);
    set('notes', t.notes);
    set('headline', t.headline);
    set('description', t.description);
    set('techBtn', copy.techBtn);
    set('pairingBtn', copy.pairingBtn);
  });
}

/** Renders the studio render carousel slides. */
export function renderSlides(trackEl, lang) {
  trackEl.innerHTML = SLIDES.map(
    (s, i) => `
      <div class="carousel-slide">
        <img
          src="${s.src}"
          alt="${lang === 'fr' ? s.captionFr : s.captionEn}"
          loading="${i === 0 ? 'eager' : 'lazy'}"
        />
      </div>
    `
  ).join('');
}

/** Updates slide track offset, counter, and localized caption. */
export function updateSlideUI({ trackEl, counterEl, captionEl, activeSlide, lang }) {
  trackEl.style.transform = `translate3d(-${activeSlide * 100}%, 0, 0)`;
  counterEl.textContent = `${String(activeSlide + 1).padStart(2, '0')} / ${String(SLIDES.length).padStart(2, '0')}`;
  const slide = SLIDES[activeSlide];
  captionEl.textContent = lang === 'fr' ? slide.captionFr : slide.captionEn;
}

/** Applies localized copy across all `[data-i18n]` elements. */
export function applyTranslations(lang) {
  document.documentElement.lang = lang;
  const copy = UI_COPY[lang];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = copy[key];
    if (value === undefined) return;
    if (value.includes('\n')) {
      el.innerHTML = value.replace(/\n/g, '<br />');
    } else {
      el.textContent = value;
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === lang);
  });
}

/** Builds HTML content for a roast's Brew Sheet or Food Pairing modal. */
export function buildRoastModalContent(roastIndex, type, lang) {
  const roast = ROASTS[roastIndex];
  const t = roast[lang];

  if (type === 'tech') {
    const rows = Object.entries(t.tech)
      .map(([k, v]) => `<div class="spec-row"><span>${k}</span><strong>${v}</strong></div>`)
      .join('');
    return {
      eyebrow: `${roast.num} · ${t.type}`,
      title: t.headline,
      html: rows,
    };
  }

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

  return {
    eyebrow: UI_COPY[lang].pairingBtn,
    title: t.name,
    html: items,
  };
}

/** Builds HTML content for a Roastery Partner modal. */
export function buildPartnerModalContent(partner, lang) {
  return {
    eyebrow: lang === 'fr' ? 'Partenaire Torréfacteur' : 'Roastery Partner',
    title: partner,
    html:
      lang === 'fr'
        ? `<p class="body-copy">Tous les cafés ABRINGO et nos gobelets signatures sont disponibles en boutique et en ligne chez <strong>${partner}</strong>.</p><br/><p class="body-copy">Pour les commandes en gros : <a class="email-link" href="mailto:hello@abringocoffee.com">hello@abringocoffee.com</a></p>`
        : `<p class="body-copy">All ABRINGO single-origin roasts and signature 3D café cups are stocked fresh weekly through <strong>${partner}</strong>.</p><br/><p class="body-copy">Wholesale &amp; café inquiries: <a class="email-link" href="mailto:hello@abringocoffee.com">hello@abringocoffee.com</a></p>`,
  };
}

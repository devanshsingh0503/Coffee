import { ROASTS, SLIDES } from '../data/roasts.js';

/** Renders the three roast showcase panels into the container. */
export function renderRoastPanels(container) {
  container.innerHTML = ROASTS.map((roast, idx) => {
    const isDark = roast.id === 'sumatra';
    return `
      <article class="roast-panel ${isDark ? 'is-dark-bg' : ''}" id="roast-${roast.id}" data-roast-panel="${idx}">
        <header class="roast-panel__header">
          <span class="roast-panel__num">${roast.num}</span>
          <h2 class="roast-panel__name">${roast.name}</h2>
        </header>
        <div class="roast-panel__rule"></div>
        <div class="roast-panel__body">
          <div class="roast-panel__meta">
            <div class="roast-meta-row">
              <span>${roast.type}</span>
              <span>·</span>
              <span>${roast.harvest}</span>
            </div>
            <p class="roast-notes">${roast.notes}</p>
          </div>
          <div class="roast-panel__detail">
            <h3 class="heading-4">${roast.headline}</h3>
            <p class="body-copy">${roast.description}</p>
            <div class="roast-actions">
              <button type="button" class="action-btn" data-modal-type="tech" data-roast-idx="${idx}">
                Brew sheet
              </button>
              <button type="button" class="action-btn" data-modal-type="pairing" data-roast-idx="${idx}">
                Food pairing
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/** Renders the studio render carousel slides. */
export function renderSlides(trackEl) {
  trackEl.innerHTML = SLIDES.map(
    (s, i) => `
      <div class="carousel-slide">
        <img src="${s.src}" alt="${s.caption}" loading="${i === 0 ? 'eager' : 'lazy'}" />
      </div>
    `
  ).join('');
}

/** Updates slide track offset, counter, and caption. */
export function updateSlideUI({ trackEl, counterEl, captionEl, activeSlide }) {
  trackEl.style.transform = `translate3d(-${activeSlide * 100}%, 0, 0)`;
  counterEl.textContent = `${String(activeSlide + 1).padStart(2, '0')} / ${String(SLIDES.length).padStart(2, '0')}`;
  captionEl.textContent = SLIDES[activeSlide].caption;
}

/** Builds HTML content for a roast's Brew Sheet or Food Pairing modal. */
export function buildRoastModalContent(roastIndex, type) {
  const roast = ROASTS[roastIndex];

  if (type === 'tech') {
    const rows = Object.entries(roast.tech)
      .map(([k, v]) => `<div class="spec-row"><span>${k}</span><strong>${v}</strong></div>`)
      .join('');
    return {
      eyebrow: `${roast.num} · ${roast.type}`,
      title: roast.headline,
      html: rows,
    };
  }

  const items = roast.pairing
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
    eyebrow: 'Food pairing',
    title: roast.name,
    html: items,
  };
}

/** Builds HTML content for a Roastery Partner modal. */
export function buildPartnerModalContent(partner) {
  return {
    eyebrow: 'Roastery Partner',
    title: partner,
    html: `<p class="body-copy">All ABRINGO single-origin roasts and signature 3D café cups are stocked fresh weekly through <strong>${partner}</strong>.</p><br/><p class="body-copy">Wholesale &amp; café inquiries: <a class="email-link" href="mailto:hello@abringocoffee.com">hello@abringocoffee.com</a></p>`,
  };
}

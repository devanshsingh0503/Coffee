import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Sets up GSAP ScrollTrigger timelines for the 3D coffee cup poses,
 * section background transitions, header contrast themes, and Buy reveal.
 *
 * @param {object} options
 * @param {import('../scene/CoffeeScene.js').CoffeeStage} options.stage
 * @param {HTMLElement} options.headerEl
 * @param {HTMLElement} options.showcaseBgEl
 * @param {HTMLElement} options.showcaseSpotlightEl
 * @param {HTMLElement} options.roastSwitcherEl
 * @param {HTMLElement} options.cultureDimEl
 * @param {() => number} options.getActiveRoast
 * @param {(idx: number) => void} options.onSelectRoast
 */
export function initScrollChoreography({
  stage,
  headerEl,
  showcaseBgEl,
  showcaseSpotlightEl,
  roastSwitcherEl,
  cultureDimEl,
  getActiveRoast,
  onSelectRoast,
}) {
  if (!stage) return;

  const setHeaderTheme = (theme) => headerEl.setAttribute('data-theme', theme);

  const toggleShowcaseUI = (visible) => {
    showcaseBgEl.classList.toggle('is-visible', visible);
    showcaseSpotlightEl.classList.toggle('is-visible', visible);
    roastSwitcherEl.classList.toggle('is-visible', visible);
  };

  // 1. Hero -> Behind the brand transition
  gsap
    .timeline({
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onEnter: () => setHeaderTheme('light'),
        onEnterBack: () => setHeaderTheme('light'),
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
    onEnter: () => setHeaderTheme('dark'),
    onLeaveBack: () => setHeaderTheme('light'),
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
      toggleShowcaseUI(true);
      onSelectRoast(getActiveRoast());
    },
    onLeave: () => toggleShowcaseUI(false),
    onEnterBack: () => {
      toggleShowcaseUI(true);
      onSelectRoast(getActiveRoast());
    },
    onLeaveBack: () => {
      toggleShowcaseUI(false);
      setHeaderTheme('dark');
    },
  });

  const roastYTargets = [0.12, Math.PI * 2 + 0.32, Math.PI * 4 - 0.28];
  document.querySelectorAll('[data-roast-panel]').forEach((panel, idx) => {
    ScrollTrigger.create({
      trigger: panel,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => onSelectRoast(idx),
      onEnterBack: () => onSelectRoast(idx),
    });

    gsap.to(stage.pose, {
      ry: roastYTargets[idx] ?? idx * Math.PI * 2,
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
  gsap
    .timeline({
      scrollTrigger: {
        trigger: '#culture',
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onEnter: () => setHeaderTheme('light'),
        onLeave: () => {
          stage.pose.visible = 0;
          setHeaderTheme('dark');
        },
        onEnterBack: () => {
          stage.pose.visible = 1;
          setHeaderTheme('light');
        },
        onLeaveBack: () => {
          stage.pose.visible = 1;
        },
      },
    })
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

  // 5. Ensure hero/showcase WebGL stage stays hidden once entering Heritage & below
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

  // 6. Header contrast for Heritage, Region (dark), and Buy/Where/Contacts (light)
  ScrollTrigger.create({
    trigger: '#heritage',
    start: 'top 65px',
    end: 'bottom 65px',
    onEnter: () => setHeaderTheme('dark'),
    onEnterBack: () => setHeaderTheme('dark'),
  });

  ScrollTrigger.create({
    trigger: '#region',
    start: 'top 65px',
    end: 'bottom 65px',
    onEnter: () => setHeaderTheme('light'),
    onLeave: () => setHeaderTheme('dark'),
    onEnterBack: () => setHeaderTheme('light'),
    onLeaveBack: () => setHeaderTheme('dark'),
  });

  ScrollTrigger.create({
    trigger: '#buy',
    start: 'top 65px',
    end: 'bottom 65px',
    onEnter: () => setHeaderTheme('dark'),
    onEnterBack: () => setHeaderTheme('dark'),
  });

  // 7. Buy Section 3D cup reveal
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

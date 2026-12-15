# ABRINGO Coffee — Interactive 3D Showcase

An editorial 3D showcase website built with **Vite**, **Three.js**, **GSAP ScrollTrigger**, and **Lenis** featuring an interactive single-origin coffee cup model.

## Project Structure

```text
├── index.html                  # Semantic page markup & SVG artwork
├── public/
│   ├── 3d/
│   │   ├── coffee-cup-single.obj
│   │   └── Light_512.hdr       # Studio HDRI environment lighting
│   ├── fonts/                  # Canela Thin & ABC Monument Grotesk
│   ├── images/                 # Studio renders for the heritage carousel
│   └── tex/                    # Cup sleeve texture & lid roughness map
└── src/
    ├── data/roasts.js          # Bilingual (EN/FR) roast editions & copy
    ├── scene/CoffeeScene.js    # Three.js WebGL stages & PBR material logic
    ├── scroll/choreography.js  # GSAP ScrollTrigger camera & section timelines
    ├── styles/main.css         # Editorial layout & responsive styles
    ├── ui/renderers.js         # Localized DOM & modal content builders
    └── main.js                 # Application entry point
```

## Scripts

```bash
npm install
npm run dev      # Start local Vite server
npm run build    # Build production bundle into dist/
npm run preview  # Preview production build locally
```

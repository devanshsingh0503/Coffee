export const ROASTS = [
  {
    id: 'yirgacheffe',
    num: '01',
    color: '#a4a473',
    tint: {
      body: '#f6f3ec',
      sleeve: '#d7b889',
      lid: '#1a1816',
    },
    en: {
      name: 'Yirgacheffe',
      type: 'Light Roast',
      harvest: '2026 Harvest',
      notes: 'Bergamot, white peach, jasmine, paired with a bright honeyed finish',
      headline: '2026 ABRINGO Yirgacheffe',
      description:
        'A luminous, washed Ethiopian single-origin with vibrant bergamot aroma, delicate jasmine florals and crisp stone fruit. Clean and silky, crafted for slow morning pours and quiet ritual.',
      tech: {
        Origin: 'Gedeb, Yirgacheffe, Ethiopia',
        Elevation: '1,950 – 2,200 m',
        Varietal: 'Heirloom (74110 & 74112)',
        Process: 'Washed, raised-bed sun dried',
        'Roast Profile': 'Light / Agtron 72',
        'Brew Ratio': '1 : 16 (93°C · 2:45 pour-over)',
      },
      pairing: [
        { title: 'Almond Croissant', detail: 'Flaky laminated butter pastry highlights the bergamot and honey sweetness.' },
        { title: 'Lemon Ricotta Tart', detail: 'Bright citrus zest echoes the floral jasmine lift without overpowering the cup.' },
        { title: 'Poached Pear & Cardamom', detail: 'Soft spiced fruit mirrors the delicate white-peach finish.' },
      ],
    },
    fr: {
      name: 'Yirgacheffe',
      type: 'Torréfaction Claire',
      harvest: 'Récolte 2026',
      notes: 'Bergamote, pêche blanche, jasmin, avec une finale miellée lumineuse',
      headline: '2026 ABRINGO Yirgacheffe',
      description:
        'Un café d’origine unique d’Éthiopie lavé et éclatant, aux arômes de bergamote, de jasmin délicat et de fruits à noyau. Pur et soyeux, pensé pour les matins paisibles.',
      tech: {
        Origine: 'Gedeb, Yirgacheffe, Éthiopie',
        Altitude: '1 950 – 2 200 m',
        Variété: 'Heirloom (74110 & 74112)',
        Procédé: 'Lavé, séché sur lits africains',
        Torréfaction: 'Claire / Agtron 72',
        Extraction: '1 : 16 (93 °C · 2 min 45)',
      },
      pairing: [
        { title: 'Croissant aux amandes', detail: 'Le feuilletage au beurre révèle les notes de bergamote et de miel.' },
        { title: 'Tarte citron-ricotta', detail: 'Les agrumes vifs prolongent la fraîcheur florale du jasmin.' },
        { title: 'Poire pochée à la cardamome', detail: 'Une douceur épicée qui répond à la finale de pêche blanche.' },
      ],
    },
  },
  {
    id: 'huila',
    num: '02',
    color: '#cfc6bd',
    tint: {
      body: '#ffffff',
      sleeve: '#cfa56e',
      lid: '#141312',
    },
    en: {
      name: 'Huila Reserve',
      type: 'Medium Roast',
      harvest: '2026 Harvest',
      notes: 'Caramelized sugar — red apple — toasted almond — silky balanced body',
      headline: '2026 ABRINGO Huila Reserve',
      description:
        'A warm, harmonious Colombian reserve offering toasted almond sweetness, crisp red-apple acidity and a rounded caramel body. Balanced and comforting, made for everyday craft.',
      tech: {
        Origin: 'San Agustín, Huila, Colombia',
        Elevation: '1,750 – 1,900 m',
        Varietal: 'Pink Bourbon & Caturra',
        Process: 'Honey-washed fermentation',
        'Roast Profile': 'Medium / Agtron 58',
        'Brew Ratio': '1 : 15 (92°C · AeroPress / Drip)',
      },
      pairing: [
        { title: 'Brown Butter Financier', detail: 'Nutty browned butter amplifies the toasted almond and caramel core.' },
        { title: 'Salted Caramel Brioche', detail: 'Rich caramelized sugar creates a velvety, café-au-lait harmony.' },
        { title: 'Roasted Hazelnut Gelato', detail: 'Creamy nuttiness balances the crisp red-apple acidity.' },
      ],
    },
    fr: {
      name: 'Huila Réserve',
      type: 'Torréfaction Moyenne',
      harvest: 'Récolte 2026',
      notes: 'Sucre caramélisé — pomme rouge — amande grillée — corps velouté',
      headline: '2026 ABRINGO Huila Réserve',
      description:
        'Une réserve colombienne chaleureuse et équilibrée aux notes d’amande grillée, de pomme rouge croquante et de caramel doré. Douce et accessible pour chaque instant.',
      tech: {
        Origine: 'San Agustín, Huila, Colombie',
        Altitude: '1 750 – 1 900 m',
        Variété: 'Pink Bourbon & Caturra',
        Procédé: 'Fermentation Honey',
        Torréfaction: 'Moyenne / Agtron 58',
        Extraction: '1 : 15 (92 °C · Filtre / AeroPress)',
      },
      pairing: [
        { title: 'Financier au beurre noisette', detail: 'Les notes de noisette prolongent la douceur d’amande grillée.' },
        { title: 'Brioche au caramel salé', detail: 'Une harmonie veloutée autour du sucre caramélisé.' },
        { title: 'Glace aux noisettes torréfiées', detail: 'L’onctuosité équilibre l’acidité vive de pomme rouge.' },
      ],
    },
  },
  {
    id: 'sumatra',
    num: '03',
    color: '#670000',
    tint: {
      body: '#ebe5dc',
      sleeve: '#b88b58',
      lid: '#0e0d0c',
    },
    en: {
      name: 'Sumatra Noir',
      type: 'Dark Espresso',
      harvest: '2026 Harvest',
      notes: 'Dark cacao — black cherry — roasted spice — syrupy crema & velvet finish',
      headline: '2026 ABRINGO Sumatra Noir',
      description:
        'An expressive, deep-roasted espresso blend uniting bittersweet dark cacao, ripe black cherry and warm cedar spice. Full-bodied and intense, crafted to anchor bold espresso and milk rituals.',
      tech: {
        Origin: 'Aceh Gayo, Sumatra, Indonesia',
        Elevation: '1,500 – 1,700 m',
        Varietal: 'Abyssinia & Timtim',
        Process: 'Wet-hulled (Giling Basah)',
        'Roast Profile': 'Dark Espresso / Agtron 44',
        'Brew Ratio': '1 : 2 (91°C · 28s Espresso)',
      },
      pairing: [
        { title: '70% Dark Chocolate Tart', detail: 'Bittersweet ganache deepens the cacao richness and syrupy crema.' },
        { title: 'Black Cherry Clafoutis', detail: 'Stone-fruit sweetness lifts the smoky, spiced espresso core.' },
        { title: 'Spiced Cardamom Canele', detail: 'Caramelized crust pairs effortlessly with the velvety dark roast.' },
      ],
    },
    fr: {
      name: 'Sumatra Noir',
      type: 'Espresso Intense',
      harvest: 'Récolte 2026',
      notes: 'Cacao noir — cerise noire — épices torréfiées — crema sirupeuse',
      headline: '2026 ABRINGO Sumatra Noir',
      description:
        'Un assemblage espresso profond et expressif mêlant cacao amer, cerise noire mûre et épices boisées. Corsé et velouté, idéal en espresso pur ou allongé de lait.',
      tech: {
        Origine: 'Aceh Gayo, Sumatra, Indonésie',
        Altitude: '1 500 – 1 700 m',
        Variété: 'Abyssinia & Timtim',
        Procédé: 'Décorticage humide (Giling Basah)',
        Torréfaction: 'Foncée / Agtron 44',
        Extraction: '1 : 2 (91 °C · 28s Espresso)',
      },
      pairing: [
        { title: 'Tarte au chocolat noir 70%', detail: 'La ganache intense souligne la richesse cacaotée de la crema.' },
        { title: 'Clafoutis aux cerises noires', detail: 'La douceur du fruit révèle le caractère épicé de la torréfaction.' },
        { title: 'Cannelé à la cardamome', detail: 'La croûte caramélisée s’accorde à la finale veloutée.' },
      ],
    },
  },
];

export const SLIDES = [
  {
    src: '/images/rend-6.png',
    captionEn: 'Dual-cup studio composition — Abringo signature kraft sleeve & matte lid',
    captionFr: 'Composition studio — manchon kraft Abringo et couvercle mat',
  },
  {
    src: '/images/rend-1.png',
    captionEn: 'Elevated three-quarter profile — tactile corrugated insulation & seal',
    captionFr: 'Profil trois-quarts — isolation ondulée tactile et sceau gravé',
  },
  {
    src: '/images/rend-3.png',
    captionEn: 'Macro lid architecture — precision sip tab & micro-textured finish',
    captionFr: 'Architecture du couvercle — bec verseur de précision et fini texturé',
  },
  {
    src: '/images/rend-4.png',
    captionEn: 'Fluted kraft collar — engineered for warmth in hand without excess',
    captionFr: 'Collier kraft cannelé — conçu pour la chaleur en main',
  },
  {
    src: '/images/rend-2.png',
    captionEn: 'Eye-level silhouette — balanced proportions crafted for daily ritual',
    captionFr: 'Silhouette à hauteur des yeux — proportions pensées pour le rituel quotidien',
  },
];

export const UI_COPY = {
  en: {
    navHeritage: 'Heritage',
    navRegion: 'Origin',
    navContacts: 'Contacts',
    navBuyCta: 'Buy Abringo Coffee',
    navBuyShort: 'Buy',
    ourRoasts: 'Our Roasts',
    heroTitle: 'Where Craft Meets Coffee',
    heroSubtitle:
      'Explore the taste of ABRINGO Coffee — a collection roasted with passion and inspired by craft.',
    scrollExplore: 'Scroll to explore',
    behindEyebrow: 'Behind the brand',
    behindText:
      'Artisan roasters have shaped café culture for centuries. ABRINGO Coffee continues this legacy, pairing tactile cup design with single-origin precision.',
    techBtn: 'Brew sheet',
    pairingBtn: 'Food pairing',
    cultureFirst: 'The craft shaped the roast',
    cultureSecond: 'Together, they shaped ABRINGO',
    carouselEyebrow: 'Ethiopia & Beyond:\nLand of Craft and Coffee',
    carouselDesc:
      'Abringo Coffee follows the quiet rhythm of the roastery, from early steam to hand-sleeved cups and golden afternoon light.',
    mapTitle: 'Yirgacheffe:\nThe Coffee Highland',
    mapCoord: '6.1620° N · 38.2058° E',
    mapArea: '2 150 m',
    mapDesc:
      'Yirgacheffe rises along Ethiopia’s southern green highlands — a landscape shaped by mist, red volcanic soil, and heirloom coffee forests. Here, coffees with luminous, expressive character take form: floral, structured, and unmistakably crafted.',
    buyTitle: 'Taste the Art of Coffee',
    buyCopy:
      'ABRINGO single-origin roasts and signature café cups are available through our roastery partners.',
    buyNow: 'Buy Now',
    whereTitle: 'Where to Buy',
    visitNow: 'Visit now',
    region1: 'Québec, Canada',
    partner1: 'Café Saint-Henri Roasters',
    region2: 'Ontario, Canada',
    partner2: 'Pilot Coffee Collective',
    distNote:
      'For more information on our café wholesale & international distribution partners please contact us at:',
    distBy: 'ABRINGO Coffee · Signature 3D Cup & Roastery Distributed in Québec',
    copyright: '© 2026 Abringo Coffee. All rights reserved.',
    credit: 'Adapted from Klimt Wine design',
    privacy: 'Privacy Policy',
    dragHint: 'Drag 3D cup to inspect · Scroll to explore',
    loadingText: 'Roast and craft loading...',
  },
  fr: {
    navHeritage: 'Héritage',
    navRegion: 'Origine',
    navContacts: 'Contacts',
    navBuyCta: 'Acheter Abringo',
    navBuyShort: 'Acheter',
    ourRoasts: 'Nos Cafés',
    heroTitle: 'Là où l’Art Rencontre le Café',
    heroSubtitle:
      'Découvrez les cafés ABRINGO — une collection torréfiée avec passion et inspirée par l’artisanat.',
    scrollExplore: 'Défiler pour explorer',
    behindEyebrow: 'Derrière la marque',
    behindText:
      'Les maîtres torréfacteurs façonnent la culture café depuis des siècles. ABRINGO Coffee perpétue cet héritage entre design tactile et terroirs d’exception.',
    techBtn: 'Fiche technique',
    pairingBtn: 'Accords gourmands',
    cultureFirst: 'Le geste a façonné le grain',
    cultureSecond: 'Ensemble, ils ont créé ABRINGO',
    carouselEyebrow: 'Éthiopie & Terroirs :\nTerre d’Art et de Café',
    carouselDesc:
      'Abringo Coffee suit le rythme paisible de la torréfaction, des premières vapeurs matinales aux tasses kraft dorées par la lumière du soir.',
    mapTitle: 'Yirgacheffe :\nLes Hauts Plateaux',
    mapCoord: '6.1620° N · 38.2058° E',
    mapArea: '2 150 m',
    mapDesc:
      'Yirgacheffe s’étend sur les hauts plateaux verdoyants du sud de l’Éthiopie — façonnés par la brume, la terre volcanique et les forêts d’origine. Ici naissent des cafés floraux, précis et inoubliables.',
    buyTitle: 'Goûtez l’Art du Café',
    buyCopy:
      'Les crus ABRINGO et nos gobelets signatures sont disponibles chez nos partenaires torréfacteurs.',
    buyNow: 'Acheter',
    whereTitle: 'Points de Vente',
    visitNow: 'Découvrir',
    region1: 'Québec, Canada',
    partner1: 'Torréfacteur Saint-Henri',
    region2: 'Ontario, Canada',
    partner2: 'Pilot Coffee Collective',
    distNote:
      'Pour toute demande de distribution internationale ou café partenaire, écrivez-nous à :',
    distBy: 'ABRINGO Coffee · Gobelet Signature 3D distribué au Québec',
    copyright: '© 2026 Abringo Coffee. Tous droits réservés.',
    credit: 'Inspiré du design Klimt Wine',
    privacy: 'Confidentialité',
    dragHint: 'Glisser le gobelet 3D · Défiler pour explorer',
    loadingText: 'Arômes et savoir-faire en chargement...',
  },
};

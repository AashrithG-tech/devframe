export type ProjectCategory =
  | 'WEBSITE DESIGN'
  | 'DIGITAL EXPERIENCE'
  | 'WEB DEVELOPMENT'
  | 'BRAND IDENTITY'
  | 'PRODUCT DESIGN'
  | 'CREATIVE DIRECTION';

export interface ProjectEntry {
  id: string;
  number: string;
  slug: string;
  title: string;
  industry: string;
  category: ProjectCategory;
  secondaryCategories: ProjectCategory[];
  year: string;
  isPlaceholder: boolean;
  shortDescription: string;
  coverImage: string;
  coverAlt: string;
  liveUrl?: string;
  overview: string;
  objectives: string[];
  creativeApproach: string;
  technicalExecution: string[];
  gallery: {
    src: string;
    alt: string;
    caption: string;
    aspect: 'landscape' | 'portrait' | 'wide';
  }[];
}

/**
 * DEVFRAME Portfolio Data
 */
export const PROJECTS: ProjectEntry[] = [
  {
    id: 'regency-pu-college',
    number: '01',
    slug: 'regency-pu-college',
    title: 'THE REGENCY PU COLLEGE',
    industry: 'EDUCATION & INSTITUTIONAL · BENGALURU',
    category: 'WEBSITE DESIGN',
    secondaryCategories: ['WEB DEVELOPMENT', 'PRODUCT DESIGN'],
    year: '2026',
    isPlaceholder: false,
    shortDescription:
      'Editorial institutional flagship for The Regency PU College in Vidyaranyapura, uniting Cormorant Garamond typography, heritage timelines, and Science & Commerce admissions.',
    coverImage: '/images/regency-hero.png',
    coverAlt:
      'The Regency PU College website hero showing campus photography, burgundy gradient overlay, and Science and Commerce streams overview',
    liveUrl: 'https://regency-kappa.vercel.app/',
    overview:
      'A ground-up editorial web platform for The Regency PU College (Karnataka PUC Board Code: AN 625) in Vidyaranyapura, Bengaluru. Crafted to present two decades of academic heritage, Science (PCMB, PCMC) and Commerce (CEBA) streams, CET & NEET coaching, campus infrastructure, and admissions with refined authority.',
    objectives: [
      'Elevate an established academic institution with warm editorial craft and unmistakable typographic hierarchy.',
      'Organize streams, toppers results, mentorship pillars, campus facilities, and admissions into clear chapters.',
      'Ensure prospective students and parents can navigate programmes and admission enquiries effortlessly across devices.',
    ],
    creativeApproach:
      'Pairing warm ivory surfaces with deep burgundy, dark espresso, and antique gold accents, the experience blends Cormorant Garamond serif headings with crisp Manrope UI copy—turning institutional trust, academic outcomes, and campus life into an engaging digital narrative.',
    technicalExecution: [
      'React + TypeScript modular editorial architecture',
      'Framer Motion scroll choreography and interactive carousels',
      'Responsive multi-chapter academic & campus showcase',
      'Structured JSON-LD Institutional SEO & admissions entry points',
    ],
    gallery: [
      {
        src: '/images/regency-hero.png',
        alt: 'The Regency PU College hero composition with full-bleed campus photography and streams card',
        caption: '01 / EDITORIAL HERO & ADMISSIONS ENTRY',
        aspect: 'landscape',
      },
      {
        src: '/images/regency-campus.png',
        alt: 'The Regency PU College institutional heritage, footprint metrics, and streams overview',
        caption: '02 / HERITAGE TIMELINE, INSTITUTIONAL FOOTPRINT & STREAMS',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'sushiman',
    number: '02',
    slug: 'sushiman',
    title: 'SUSHIMAN',
    industry: 'CULINARY & DIGITAL HOSPITALITY',
    category: 'DIGITAL EXPERIENCE',
    secondaryCategories: ['WEBSITE DESIGN', 'CREATIVE DIRECTION'],
    year: '2026',
    isPlaceholder: false,
    shortDescription:
      'Editorial Japanese cuisine web experience blending bold split-screen composition, illustrated culinary art, and smooth scroll-choreographed menu discovery.',
    coverImage: '/images/sushiman-hero.png',
    coverAlt:
      'Screenshot of the Sushiman website hero featuring split crimson and cream layout, illustrated salmon nigiri, and bold serif headline',
    liveUrl: 'https://sushi-website-kappa.vercel.app',
    overview:
      'An atmospheric web experience for Sushiman—bringing the Japanese philosophy of Omotenashi hospitality into a contemporary culinary storefront. Designed around high-contrast editorial typography, split geometric panels, and interactive menu filtering.',
    objectives: [
      'Create an immediate visual signature through asymmetric split framing and expressive serif-sans typography.',
      'Showcase signature dishes, ratings, and trending food and beverage pairings in a scannable layout.',
      'Maintain crisp responsiveness and smooth scroll-reveal pacing across sections.',
    ],
    creativeApproach:
      'Anchored by a deep crimson and warm cream palette, the layout balances bold kanji watermarks and custom culinary illustrations with clean category filters and tactile pill CTAs.',
    technicalExecution: [
      'Split-screen responsive editorial layout',
      'Scroll-triggered section reveal choreography',
      'Category-filtered signature dish showcase',
      'Newsletter & order-flow entry points',
    ],
    gallery: [
      {
        src: '/images/sushiman-hero.png',
        alt: 'Sushiman split-screen hero with Japanese typography and salmon nigiri illustration',
        caption: '01 / SPLIT EDITORIAL HERO & SOCIAL PROOF STRIP',
        aspect: 'landscape',
      },
      {
        src: '/images/sushiman-popular.png',
        alt: 'Sushiman Popular Food section showcasing Chezu Sushi, Original Sushi, and Ramen Legendo cards',
        caption: '02 / POPULAR FOOD MENU & INTERACTIVE CATEGORY FILTERS',
        aspect: 'landscape',
      },
    ],
  },
];

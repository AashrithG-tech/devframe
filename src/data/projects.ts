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
      'Institutional digital flagship for The Regency Pre-University College in Vidyaranyapura, showcasing Science and Commerce streams, admissions, and campus life.',
    coverImage: '/images/regency-campus.png',
    coverAlt:
      'Screenshot of The Regency PU College website showing the campus overview, statistics bar, and Science and Commerce courses offered',
    liveUrl: 'https://regencypucollege.com/',
    overview:
      'A comprehensive institutional web platform for The Regency Pre-University College (AN625) in Vidyaranyapura, Bengaluru. Built to give prospective students and parents immediate clarity on Science (PCMB, PCMC) and Commerce (CEBA, Tally) pathways, integrated CET/NEET coaching, campus facilities, and online admissions.',
    objectives: [
      'Structure complex academic information—streams, subject combinations, coaching programs, and admissions—into an intuitive hierarchy.',
      'Highlight institutional credibility, campus infrastructure, and student academic achievements above the fold.',
      'Provide frictionless pathways to online admissions, announcements, and direct campus enquiries.',
    ],
    creativeApproach:
      'We paired an authoritative institutional palette of deep indigo and warm metallic gold with structured card grids, clear typographic hierarchy, and dynamic announcement and testimonial bands so key academic decisions feel effortless for families.',
    technicalExecution: [
      'Responsive multi-section institutional architecture',
      'Interactive hero & course-stream carousels',
      'Dedicated admissions, coaching & gallery navigation flows',
      'Announcement ticker and campus contact integration',
    ],
    gallery: [
      {
        src: '/images/regency-campus.png',
        alt: 'The Regency PU College about section, key statistics bar, and courses offered cards',
        caption: '01 / INSTITUTIONAL OVERVIEW, METRICS & STREAM ARCHITECTURE',
        aspect: 'landscape',
      },
      {
        src: '/images/regency-hero.png',
        alt: 'The Regency PU College hero banner, navigation bar, and announcement strip',
        caption: '02 / HERO BANNER, TOPPERS SHOWCASE & ADMISSIONS ENTRY',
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

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  previewImage: string;
  previewAlt: string;
}

/**
 * Editable DEVFRAME Capabilities
 * Update or reorder entries here to reflect DEVFRAME's exact service offerings.
 */
export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'WEBSITE DESIGN & DEVELOPMENT',
    description:
      'Creating distinctive, responsive and engaging digital experiences.',
    deliverables: [
      'Custom Brand Flagships',
      'Interactive Web Applications',
      'Motion & Scroll Choreography',
      'Performance-First Front-End Engineering',
    ],
    previewImage: '/images/work-01.jpg',
    previewAlt: 'Minimalist architectural concrete structure representing website design',
  },
  {
    number: '02',
    title: 'UI/UX DESIGN',
    description:
      'Designing intuitive and thoughtful interfaces that balance functionality and aesthetics.',
    deliverables: [
      'Product & Interface Architecture',
      'Design Systems & Component Libraries',
      'User Flows & Interactive Prototyping',
      'Editorial Layout & Typography Systems',
    ],
    previewImage: '/images/work-03.jpg',
    previewAlt: 'Precision hardware instrument representing structured interface design',
  },
  {
    number: '03',
    title: 'BRANDING & VISUAL IDENTITY',
    description:
      'Building visual identities that give businesses a recognisable and consistent presence.',
    deliverables: [
      'Visual Identity Systems',
      'Art Direction & Photography Treatment',
      'Typographic & Grid Guidelines',
      'Digital Brand Guidelines',
    ],
    previewImage: '/images/studio-about.jpg',
    previewAlt: 'Monochrome minimalist studio interior representing brand identity',
  },
  {
    number: '04',
    title: 'DIGITAL EXPERIENCES',
    description:
      'Bringing creative concepts to life through interactive digital solutions.',
    deliverables: [
      'Interactive Storytelling & Launch Microsites',
      'Experimental Editorial Portfolios',
      'Custom Cursor & Micro-Interaction Systems',
      'Spatial & Narrative Web Art Direction',
    ],
    previewImage: '/images/work-02.jpg',
    previewAlt: 'Sculptural dark chrome digital wave installation',
  },
  {
    number: '05',
    title: 'DIGITAL MARKETING & CREATIVE',
    description:
      'Helping brands communicate, connect and grow through digital-first creative execution.',
    deliverables: [
      'Campaign Creative Direction',
      'Launch Visual Assets & Motion Systems',
      'Conversion-Focused Landing Experiences',
      'Consistent Cross-Channel Brand Storytelling',
    ],
    previewImage: '/images/work-04.jpg',
    previewAlt: 'Contemporary exhibition hall light installation',
  },
];

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  isPlaceholder?: boolean;
}

export interface BrandConfig {
  name: string;
  descriptor: string;
  preloaderDescriptor: string;
  tagline: string;
  location: string;
  year: string;
  email: string;
  emailIsPlaceholder: boolean;
  socials: SocialLink[];
  navigation: {
    label: string;
    href: string;
    sectionId: string;
  }[];
  marqueeItems: string[];
}

export const BRAND: BrandConfig = {
  name: 'DEVFRAME',
  descriptor: 'DIGITAL CREATIVE STUDIO',
  preloaderDescriptor: 'INDEPENDENT DIGITAL STUDIO',
  tagline: 'DIGITAL EXPERIENCES. BUILT WITH INTENT.',
  location: 'BASED IN INDIA · WORKING WORLDWIDE',
  year: '2026',
  // Replace with DEVFRAME's official studio contact email
  email: 'hello@devframe.studio',
  emailIsPlaceholder: true,
  socials: [
    {
      label: 'INSTAGRAM',
      handle: '@devframe.studio',
      href: '#contact',
      isPlaceholder: true,
    },
    {
      label: 'LINKEDIN',
      handle: 'DEVFRAME Studio',
      href: '#contact',
      isPlaceholder: true,
    },
    {
      label: 'BEHANCE',
      handle: 'behance.net/devframe',
      href: '#contact',
      isPlaceholder: true,
    },
  ],
  navigation: [
    { label: 'WORK', href: '/#work', sectionId: 'work' },
    { label: 'SERVICES', href: '/#services', sectionId: 'services' },
    { label: 'STUDIO', href: '/#studio', sectionId: 'studio' },
    { label: 'CONTACT', href: '/#contact', sectionId: 'contact' },
  ],
  marqueeItems: [
    'DESIGN',
    'DEVELOP',
    'CREATE',
    'EXPLORE',
    'EVOLVE',
  ],
};

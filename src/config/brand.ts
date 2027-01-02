export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  isPlaceholder?: boolean;
}

export interface PhoneContact {
  label: string;
  number: string;
  href: string;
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
  phones: PhoneContact[];
  socials: SocialLink[];
  navigation: {
    label: string;
    href: string;
    sectionId: string;
  }[];
  marqueeItems: string[];
}

export const BRAND: BrandConfig = {
  name: 'LOREM IPSUM',
  descriptor: 'DIGITAL CREATIVE STUDIO',
  preloaderDescriptor: 'INDEPENDENT DIGITAL STUDIO',
  tagline: 'DIGITAL EXPERIENCES. BUILT WITH INTENT.',
  location: 'BASED IN INDIA · WORKING WORLDWIDE',
  year: '2026',
  email: 'Loremipsumm03@gmail.com',
  emailIsPlaceholder: false,
  phones: [
    {
      label: 'PHONE 01',
      number: '9380745462',
      href: 'tel:9380745462',
    },
    {
      label: 'PHONE 02',
      number: '8310324179',
      href: 'tel:8310324179',
    },
  ],
  socials: [
    {
      label: 'BEHANCE',
      handle: 'behance.net/loremipsum',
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

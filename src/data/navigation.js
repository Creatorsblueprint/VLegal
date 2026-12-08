import {
  VLEGAL_CONTACT_EMAIL,
  getGeneralConsultationMailto,
} from '../utils/contactEmail';

export const VLEGAL_BASE_URL = 'https://vishaltinani.com';

export const navItems = [
  {
    id: 'expertise',
    label: 'Our Expertise',
    href: '/#expertise',
    external: false,
  },
  {
    id: 'about',
    label: 'About VLegal',
    href: '/#impact',
    external: false,
  },
  {
    id: 'highlights',
    label: 'Recognition',
    href: '/#recognition',
    external: false,
  },
];

export const discoverVlegalCta = {
  label: 'Discover VLegal',
  href: '/#impact',
  external: false,
};

export const consultationCta = {
  label: 'Book a Consultation',
  href: getGeneralConsultationMailto(),
  external: false,
};

export const expertiseCta = {
  label: 'Explore Our Expertise',
  href: '/expertise',
  external: false,
};

export const directContact = {
  phoneLabel: '+971 56 337 1855',
  phoneHref: 'tel:+971563371855',
  email: VLEGAL_CONTACT_EMAIL,
  emailHref: `mailto:${VLEGAL_CONTACT_EMAIL}`,
  address: '311, CNPC Building 1, Emaar Business Park, Sheikh Zayed Road, Dubai, UAE',
};

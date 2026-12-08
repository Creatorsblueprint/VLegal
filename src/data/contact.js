import {
  VLEGAL_CONTACT_EMAIL,
  getGeneralConsultationMailto,
} from '../utils/contactEmail';

export const verifiedContact = {
  entityName: 'Vishal Tinani Legal Consultants',
  brandName: 'VLegal',
  phoneDisplay: '+971 56 337 1855',
  phoneHref: 'tel:+971563371855',
  primaryEmail: VLEGAL_CONTACT_EMAIL,
  primaryEmailHref: `mailto:${VLEGAL_CONTACT_EMAIL}`,
  secondaryEmail: 'info@vishaltinani.com',
  secondaryEmailHref: 'mailto:info@vishaltinani.com',
  consultationUrl: getGeneralConsultationMailto(),
  offices: [
    {
      id: 'dubai',
      city: 'Dubai, UAE',
      address: '311, CNPC Building 1, Emaar Business Park, Sheikh Zayed Road, Dubai, UAE',
    },
    {
      id: 'fujairah',
      city: 'Fujairah, UAE',
      address: 'M1 Floor, Twin Towers, Fujairah, UAE, P.O. Box 4422',
    },
  ],
  socialLinks: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Vishal Tinani',
      href: 'https://www.linkedin.com/in/vishal-tinani-34ab54b0/',
      verifiedOn: 'External profile verification (vlegal.ae firm footer used # placeholder)',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@vishtinani',
      href: 'https://www.instagram.com/vishtinani',
      verifiedOn: 'External profile verification (vlegal.ae firm footer used # placeholder)',
    },
  ],
};

export const footerNavigation = {
  explore: [
    { label: 'About VLegal', href: '/#impact', external: false },
    { label: 'Expertise', href: '/#expertise', external: false },
    { label: 'Recognition', href: '/#recognition', external: false },
    { label: 'Contact', href: '/#consultation', external: false },
  ],
  legalLinks: [
    {
      id: 'disclaimer',
      label: 'Legal Disclaimer',
      href: '/disclaimer',
      external: false,
    },
    {
      id: 'privacy-policy',
      label: 'Privacy Policy',
      href: '/privacy-policy',
      external: false,
    },
  ],
};

export const legalNotices = {
  copyright: 'Copyright 2026 Vishal Tinani Legal Consultants (VLegal). All rights reserved.',
  pastOutcomesDisclaimer:
    'Past legal outcomes depend on individual facts and do not guarantee similar results in future matters.',
  privacyAndEngagementNotice: {
    title: 'Privacy & Engagement Notice',
    sourceUrl: 'https://www.vlegal.ae/disclaimer/',
    sections: [
      {
        heading: 'Informational Purpose Only',
        body: 'Content published on this website is shared by Vishal Tinani Legal Consultants (VLegal) for general information only and does not constitute formal legal advice.',
      },
      {
        heading: 'Scope of UAE Legal Consultancy',
        body: 'VLegal is a licensed legal consultancy firm in the United Arab Emirates providing strategic legal counsel, documentation support, and corporate advisory tailored to specific engagements.',
      },
      {
        heading: 'No Automatic Lawyer-Client Relationship',
        body: 'Visiting this website or sending an initial enquiry does not establish a formal client relationship until a written engagement is executed. Please avoid sending sensitive confidential files prior to formal onboarding.',
      },
      {
        heading: 'Data Privacy & Inquiries',
        body: 'Contact details submitted by phone (+971 56 337 1855) or email (legal@vishaltinani.com / info@vishaltinani.com) are used solely to respond to consultation enquiries.',
      },
    ],
  },
};

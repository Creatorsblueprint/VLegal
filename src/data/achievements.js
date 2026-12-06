export const heroContent = {
  label: 'FOUNDER & MANAGING PARTNER',
  headlineLine1: 'VISHAL',
  headlineLine2: 'TINANI',
  subheadline: 'The man behind VLegal.',
  description:
    'Award-winning legal consultant. Founder of VLegal. Leading a team dedicated to navigating complex legal matters across the UAE.',
  // Preserved for subsequent homepage practice-area sections (excluded from hero)
  services: [
    {
      id: 'corporate',
      icon: 'Building2',
      label: 'Corporate & Restructuring',
      note: 'M&A, governance & structuring',
    },
    {
      id: 'litigation',
      icon: 'Scale',
      label: 'Litigation & Disputes',
      note: 'High-stakes Dubai Courts counsel',
    },
    {
      id: 'real-estate',
      icon: 'Landmark',
      label: 'Real Estate Law',
      note: 'Dubai & RAK property advisory',
    },
    {
      id: 'contracts',
      icon: 'FileText',
      label: 'Contracts & Cross-Border',
      note: 'Drafting & international protection',
    },
  ],
  founder: {
    name: 'Vishal Tinani',
    title: 'Founder & Managing Partner, VLegal',
    credential: 'Golden Excellence Award 2026 · Icons of the UAE',
    imageSrc: '/images/founder/vishal-hero-cutout.webp',
    imageAlt: 'Vishal Tinani, Founder and Managing Partner of VLegal',
  },
  // Preserved award photography assets for future professional recognition sections
  recognitionPortrait: {
    fullSrc: '/images/founder/vishal-award-hq.png',
    editorialSrc: '/images/founder/vishal-editorial-chest.webp',
    alt: 'Vishal Tinani holding the Icons of the UAE award',
    requiresLikenessApproval: true,
  },
};

// Verified personal award recognition (kept distinct from firm case outcomes)
export const personalHonoursSection = {
  kicker: 'Personal Honours',
};

export const personalHonours = [
  {
    id: 'golden-excellence-2026',
    title: 'Golden Excellence Award',
    year: '2026',
    attribution: 'Taj Exotica Resort, Dubai',
    sourceUrl:
      'https://www.khaleejtimes.com/business-technology-review/vishal-tinani-honoured-under-patronage-of-sheikh-nahyan-bin-mubarak-al-nahyan-receives-second-dubai-cid-commendation',
  },
  {
    id: 'icons-uae-2024',
    title: 'Icons of the UAE',
    year: '2024',
    attribution: 'India Today Group & NKN Media',
    sourceUrl:
      'https://www.vlegal.ae/news/vishal-tinani-awarded-for-legal-excellence-by-sachin-pilot/',
  },
];

// Restored strong numerical legal case outcomes & Dubai CID commendations hierarchy
export const verifiedAchievements = [
  {
    id: 'diamond-dispute',
    figure: 'AED 55M+',
    featured: true,
    title: 'Commercial Dispute Judgment',
    description: 'High-value diamond and jewellery dispute before Dubai Courts',
    sourceName: 'Khaleej Times & India Today',
    sourceUrl:
      'https://www.khaleejtimes.com/business/dubai-court-orders-firm-to-pay-over-dh55-million-in-diamond-gold-dispute',
    requiresClientApproval: true,
    approvalNote:
      'Confirm exact advisory/counsel role wording for public homepage display (Khaleej Times cites legal commentary; India Today cites legal advisor for claimants).',
  },
  {
    id: 'embezzlement-dismissal',
    figure: 'AED 10.8M',
    featured: false,
    title: 'Embezzlement Claim Dismissed',
    description: 'Civil and commercial defense',
    sourceName: 'Khaleej Times (27 Aug 2026)',
    sourceUrl:
      'https://www.khaleejtimes.com/business-technology-review/vishal-tinani-honoured-under-patronage-of-sheikh-nahyan-bin-mubarak-al-nahyan-receives-second-dubai-cid-commendation',
    requiresClientApproval: false,
  },
  {
    id: 'dubai-cid',
    figure: '2×',
    featured: false,
    title: 'Dubai CID Commendations',
    description: 'Pro bono prisoner legal aid',
    sourceName: 'Khaleej Times (27 Aug 2026)',
    sourceUrl:
      'https://www.khaleejtimes.com/business-technology-review/vishal-tinani-honoured-under-patronage-of-sheikh-nahyan-bin-mubarak-al-nahyan-receives-second-dubai-cid-commendation',
    requiresClientApproval: false,
  },
];

export const verifiedHonours = [
  {
    id: 'golden-excellence-2026',
    year: '2026',
    title: 'Golden Excellence Award',
    detail:
      'Honoured on 25 July 2026 at Taj Exotica Resort, Dubai under the patronage of Sheikh Nahyan bin Mubarak Al Nahyan.',
    sourceUrl:
      'https://www.khaleejtimes.com/business-technology-review/vishal-tinani-honoured-under-patronage-of-sheikh-nahyan-bin-mubarak-al-nahyan-receives-second-dubai-cid-commendation',
  },
  {
    id: 'icons-uae-2024',
    year: '2024',
    title: 'Icons of the UAE',
    detail:
      'Recognised for Legal Excellence at the Icons of the UAE awards hosted by NKN Media in partnership with India Today Group.',
    sourceUrl:
      'https://www.vlegal.ae/news/vishal-tinani-awarded-for-legal-excellence-by-sachin-pilot/',
  },
];

export const pressPublications = [
  {
    id: 'khaleej-times',
    name: 'Khaleej Times',
    styleVariant: 'editorial-serif',
    href: 'https://www.khaleejtimes.com/business-technology-review/vishal-tinani-honoured-under-patronage-of-sheikh-nahyan-bin-mubarak-al-nahyan-receives-second-dubai-cid-commendation',
  },
  {
    id: 'india-today',
    name: 'INDIA TODAY',
    styleVariant: 'condensed-caps',
    href: 'https://www.indiatoday.in/amp/business/story/diamond-gold-dispute-dubai-court-orders-rs-140-crore-payment-2900758-2026-04-24',
  },
  {
    id: 'dna-india',
    name: 'DNA INDIA',
    styleVariant: 'architectural-sans',
    href: 'https://www.dnaindia.com/india/report-vishal-tinani-awarded-for-legal-excellence-by-sachin-pilot-3112717',
  },
  {
    id: 'business-standard',
    name: 'Business Standard',
    styleVariant: 'classic-serif',
    href: 'https://www.business-standard.com/',
  },
];

export const achievementsDisclaimer = 'Past case outcomes do not guarantee future results.';

import { getCaseStudyEnquiryMailto } from '../utils/contactEmail';

export const impactSection = {
  eyebrow: 'OUR IMPACT',
  heading: 'Making a difference.',
  supporting: 'Real matters. Meaningful outcomes.',
  primaryCta: {
    label: 'Discuss Your Case',
    href: getCaseStudyEnquiryMailto(),
    external: false,
  },
  secondaryCta: {
    label: 'Discuss Your Case',
    href: getCaseStudyEnquiryMailto(),
    external: false,
  },
  disclaimer:
    'Past legal outcomes depend on individual facts and circumstances and do not guarantee similar results in future matters.',
};

// Homepage Section 02 & indexable Case Study detail pages (/impact/:slug) with zero public monetary figures
export const featuredImpactStories = [
  {
    id: 'humanitarian-prisoner-aid',
    slug: 'humanitarian-legal-assistance',
    href: '/impact/humanitarian-legal-assistance',
    number: '01',
    featured: true,
    category: 'Humanitarian Legal Assistance',
    headline: 'Justice beyond the courtroom.',
    summary:
      'Alongside commercial practice, Vishal Tinani has personally led pro bono legal assistance and humanitarian efforts to support insolvent prisoners across the UAE, earning two official commendations from Dubai Police CID.',
    ctaLabel: 'Read Story',
    imageSrc: '/images/editorial/impact-humanitarian.webp',
    imageAlt: 'Sunlit stone architectural colonnade casting geometric olive and ivory shadows',
    illustrative: true,
    illustrativeNote: 'Illustrative architectural study',
    relatedPracticeSlugs: ['blue-collar-crime', 'dispute-resolution', 'signature-legal-offerings'],
    detail: {
      overview:
        'A sustained personal humanitarian commitment by Vishal Tinani assisting indigent and insolvent detainees in resolving financial-default detention matters across the UAE.',
      challenge:
        'Insolvent individuals facing civil or commercial enforcement detention frequently lack the legal representation or procedural guidance needed to negotiate settlements or secure lawful release.',
      contribution:
        'Vishal personally coordinated pro bono legal representation, mediated structured resolutions with creditors and authorities, and contributed direct humanitarian assistance toward prisoner release.',
      outcome:
        'Documented humanitarian impact formally recognised with two official Commendations from the Dubai Police Criminal Investigation Department (CID) and featured alongside his 2026 Golden Excellence Award recognition.',
      attribution: 'Personal humanitarian contribution by Vishal Tinani.',
      internalMonetaryReference: null,
      showMonetaryPublicly: false,
      sources: [
        {
          label: 'Khaleej Times (27 Aug 2026)',
          url: 'https://www.khaleejtimes.com/business-technology-review/vishal-tinani-honoured-under-patronage-of-sheikh-nahyan-bin-mubarak-al-nahyan-receives-second-dubai-cid-commendation',
        },
      ],
    },
  },
  {
    id: 'restaurant-investment-dispute',
    slug: 'restaurant-investment-dispute',
    href: '/impact/restaurant-investment-dispute',
    number: '02',
    featured: false,
    category: 'Dispute Resolution',
    headline: 'Protecting rights. Challenging allegations.',
    summary:
      'In a contested UAE restaurant investment dispute involving embezzlement allegations, careful forensic challenge and procedural representation led to dismissal of the criminal claim and protection of the client.',
    ctaLabel: 'Explore Case',
    imageSrc: '/images/editorial/impact-dispute.webp',
    imageAlt: 'Dramatic dark architectural interior geometry with directional rays of light',
    illustrative: true,
    illustrativeNote: 'Illustrative architectural study',
    relatedPracticeSlugs: ['dispute-resolution', 'white-collar-crime', 'corporate-legal-advisory'],
    detail: {
      overview:
        'Defense representation in a published UAE hospitality and restaurant investment dispute where serious criminal embezzlement claims were asserted amid commercial disagreement.',
      challenge:
        'When commercial partnership disputes escalate into criminal complaints, clients face severe personal liberty, reputational, and business continuity risks requiring meticulous evidentiary separation.',
      contribution:
        'Legal preparation and strategic positioning focused on clarifying the underlying contractual and investment structure before authorities and the court.',
      outcome:
        'Published court outcome confirming dismissal of the criminal embezzlement claim against the client.',
      attribution: 'Published matter reported in UAE press.',
      internalMonetaryReference: 'AED 10.8M (withheld from homepage display per client direction)',
      showMonetaryPublicly: false,
      sources: [
        {
          label: 'Khaleej Times (27 Aug 2026)',
          url: 'https://www.khaleejtimes.com/business-technology-review/vishal-tinani-honoured-under-patronage-of-sheikh-nahyan-bin-mubarak-al-nahyan-receives-second-dubai-cid-commendation',
        },
      ],
    },
  },
  {
    id: 'diamond-commercial-dispute',
    slug: 'commercial-dispute-diamond-jewellery',
    href: '/impact/commercial-dispute-diamond-jewellery',
    number: '03',
    featured: false,
    category: 'Commercial Legal Advisory',
    headline: 'Navigating complex commercial disputes.',
    summary:
      'Advised on a high-stakes cross-border diamond and jewellery consignment dispute brought before the Dubai Courts, requiring disciplined evidentiary review and commercial litigation coordination.',
    ctaLabel: 'Explore Case',
    imageSrc: '/images/editorial/impact-commercial.webp',
    imageAlt: 'Dubai commercial district skyline graded in heritage olive and warm ivory',
    illustrative: true,
    illustrativeNote: 'Illustrative architectural study',
    relatedPracticeSlugs: ['corporate-legal-advisory', 'mergers-acquisitions', 'dispute-resolution'],
    detail: {
      overview:
        'Strategic legal advisory in a significant UAE and international bullion, diamond, and gold jewellery consignment dispute heard before the Dubai Courts.',
      challenge:
        'High-value commodity and consignment disputes turn on strict chain-of-custody records, commercial accounting, and enforceable cross-border obligations.',
      contribution:
        'Supported cross-border legal coordination and structured contractual and evidentiary analysis across the dispute lifecycle.',
      outcome:
        'Documented Dubai Courts judgment ordering full repayment and accountability on the disputed consignment obligation.',
      attribution: 'Published commercial court outcome reported in regional and international press.',
      internalMonetaryReference: 'AED 55M+ / Rs 140 crore (withheld from public display per client direction)',
      showMonetaryPublicly: false,
      requiresClientApproval: true,
      sources: [
        {
          label: 'Khaleej Times',
          url: 'https://www.khaleejtimes.com/business/dubai-court-orders-firm-to-pay-over-dh55-million-in-diamond-gold-dispute',
        },
        {
          label: 'India Today (24 Apr 2026)',
          url: 'https://www.indiatoday.in/amp/business/story/diamond-gold-dispute-dubai-court-orders-rs-140-crore-payment-2900758-2026-04-24',
        },
      ],
    },
  },
];

export function getCaseStudyBySlug(slug) {
  return featuredImpactStories.find((story) => story.slug === slug) || null;
}

// Additional published matters preserved internally pending full client copy approval
export const archivedCaseStudies = [
  {
    id: 'hospitality-tort-defense',
    category: 'Real Estate & Construction Law',
    title: 'Hospitality Group Pre-Litigation Defense',
    summary:
      'Defended a luxury hotel operator against a major guest-injury tort claim via coordinated insurer recovery, supplier indemnity enforcement, and structured mediation settlement.',
    sourceUrl: 'https://www.vlegal.ae/',
    showMonetaryPublicly: false,
    requiresClientApproval: true,
  },
  {
    id: 'medical-device-recall',
    category: 'Insurance & Product Liability Law',
    title: 'Cross-Border Product Recall Recovery',
    summary:
      'Represented a multinational client during a global recall of implantable cardiac devices, negotiating insurer recoveries and enforcing upstream supplier indemnities.',
    sourceUrl: 'https://www.vlegal.ae/',
    showMonetaryPublicly: false,
    requiresClientApproval: true,
  },
  {
    id: 'fintech-equity-ip',
    category: 'Intellectual Property & FinTech Advisory',
    title: 'FinTech Platform Fundraising & IP Resolution',
    summary:
      'Structured equity financing documentation for a FinTech platform while resolving a founder intellectual property ownership dispute uncovered during investor diligence.',
    sourceUrl: 'https://www.vlegal.ae/',
    showMonetaryPublicly: false,
    requiresClientApproval: true,
  },
  {
    id: 'ai-analytics-acquisition',
    category: 'Mergers & Acquisitions',
    title: 'UAE Conglomerate Technology Acquisition',
    summary:
      'Advised a UAE conglomerate on acquiring an AI analytics business, conducting algorithmic and data-asset diligence and structuring performance-linked consideration.',
    internalMonetaryReference: 'USD 45M (published on vlegal.ae)',
    sourceUrl: 'https://www.vlegal.ae/',
    showMonetaryPublicly: false,
    requiresClientApproval: true,
  },
  {
    id: 'charter-airline-restructuring',
    category: 'Aviation Law & Compliance',
    title: 'Regional Charter Airline Restructuring',
    summary:
      'Delivered legal restructuring for a regional charter operator covering aircraft lease renegotiation, high-risk route insurer protocols, and vendor standardization.',
    sourceUrl: 'https://www.vlegal.ae/',
    showMonetaryPublicly: false,
    requiresClientApproval: true,
  },
  {
    id: 'healthcare-pharmacy-chain',
    category: 'Corporate & Regulatory M&A',
    title: '24-Pharmacy UAE Healthcare Acquisition',
    summary:
      'Advised investors from origination through closing on acquiring a 24-pharmacy healthcare network, including Ministry of Health and Dubai Health Authority filings.',
    sourceUrl: 'https://www.vlegal.ae/about-us/',
    showMonetaryPublicly: false,
    requiresClientApproval: true,
  },
  {
    id: 'metaverse-ai-ip',
    category: 'Intellectual Property & AI Advisory',
    title: 'Digital Creator AI-Art Licensing Resolution',
    summary:
      'Represented a digital creator in a copyright licensing matter involving AI-generated works, restoring content control and shaping platform attribution standards.',
    sourceUrl: 'https://www.vlegal.ae/about-us/',
    showMonetaryPublicly: false,
    requiresClientApproval: true,
  },
  {
    id: 'pe-fund-structuring',
    category: 'Corporate & Venture Structuring',
    title: 'Regional Private Equity Fund Documentation',
    summary:
      'Drafted core fund and portfolio investment agreements, shareholder agreements, convertible instruments, and governance frameworks for regional tech investments.',
    internalMonetaryReference: 'USD 45M+ AUM (published on vlegal.ae/about-us)',
    sourceUrl: 'https://www.vlegal.ae/about-us/',
    showMonetaryPublicly: false,
    requiresClientApproval: true,
  },
  {
    id: 'construction-acquisition',
    category: 'Mergers & Acquisitions',
    title: 'UAE Construction Business Acquisition',
    summary:
      'Managed buy-side legal execution for a construction firm acquisition, resolving employee liabilities, securing trade license transfers, and drafting post-close governance.',
    internalMonetaryReference: 'USD 3.5M (published on vlegal.ae/about-us)',
    sourceUrl: 'https://www.vlegal.ae/about-us/',
    showMonetaryPublicly: false,
    requiresClientApproval: true,
  },
  {
    id: 'startup-shareholder-mediation',
    category: 'Dispute Resolution',
    title: 'Tech Startup Shareholder Dispute Mediation',
    summary:
      'Mediated a founder and investor dispute over governance and capital dilution, achieving board restructuring and a negotiated buyout without litigation.',
    sourceUrl: 'https://www.vlegal.ae/about-us/',
    showMonetaryPublicly: false,
    requiresClientApproval: true,
  },
];

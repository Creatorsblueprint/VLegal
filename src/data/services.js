export const expertiseSection = {
  eyebrow: 'OUR EXPERTISE',
  heading: 'Protecting what matters.',
  supporting:
    'Legal guidance for individuals and businesses navigating complex matters across the UAE.',
  primaryCta: {
    label: 'Explore Our Expertise',
    href: '/expertise',
    external: false,
  },
  secondaryCta: {
    label: 'Find the Right Legal Support',
    href: '#consultation',
    external: false,
  },
};

export const practiceCategories = [
  {
    id: 'corporate-commercial',
    number: '01',
    title: 'Corporate & Commercial',
    summary:
      'Mainland, free zone, and offshore structuring, shareholder agreements, corporate governance, and end-to-end M&A counsel.',
    imageSrc: '/images/editorial/impact-commercial.webp',
    imageAlt: 'Dubai commercial district towers graded in deep heritage-olive twilight',
    illustrative: true,
    highlights: [
      'Entity formation across UAE mainland, free zones, and offshore jurisdictions',
      'Shareholder agreements, legal due diligence, and board governance',
      'Buy-side and sell-side M&A documentation including SPAs, SHAs, and escrow frameworks',
    ],
    subServices: [
      {
        slug: 'corporate-legal-advisory',
        label: 'Corporate Legal Advisory',
        href: '/expertise/corporate-legal-advisory',
      },
      {
        slug: 'mergers-acquisitions',
        label: 'Mergers & Acquisitions',
        href: '/expertise/mergers-acquisitions',
      },
    ],
  },
  {
    id: 'dispute-resolution',
    number: '02',
    title: 'Dispute Resolution',
    summary:
      'Strategic representation in contractual, shareholder, white-collar risk, and regulatory compliance disputes designed to protect commercial continuity.',
    imageSrc: '/images/editorial/impact-dispute.webp',
    imageAlt: 'Dramatic architectural interior lines with crisp directional light',
    illustrative: true,
    highlights: [
      'Pre-dispute negotiation, mediation, and commercial settlement structuring',
      'Complex contractual, joint venture, and shareholder dispute preparation',
      'White-collar crime risk management and blue-collar compliance advisory',
    ],
    subServices: [
      {
        slug: 'dispute-resolution',
        label: 'Dispute Resolution & Representation',
        href: '/expertise/dispute-resolution',
      },
      {
        slug: 'white-collar-crime-risk-management',
        label: 'White Collar Crime Risk Management',
        href: '/expertise/white-collar-crime-risk-management',
      },
      {
        slug: 'blue-collar-crime-compliance',
        label: 'Blue Collar Crime Compliance',
        href: '/expertise/blue-collar-crime-compliance',
      },
    ],
  },
  {
    id: 'real-estate-construction',
    number: '03',
    title: 'Real Estate & Construction',
    summary:
      'FIDIC contract drafting, RERA compliance, title due diligence, off-plan SPAs, and property dispute resolution for developers and investors.',
    imageSrc: '/images/editorial/expertise-realestate.webp',
    imageAlt: 'Contemporary Dubai architectural facade overlooking urban development',
    illustrative: true,
    highlights: [
      'FIDIC construction contracts and project escrow arrangements',
      'RERA filings, title due diligence, and zoning compliance audits',
      'Off-plan and built property SPAs alongside structured tenancy mediation',
    ],
    subServices: [
      {
        slug: 'real-estate-construction-law',
        label: 'Real Estate & Construction Law',
        href: '/expertise/real-estate-construction-law',
      },
    ],
  },
  {
    id: 'aviation-insurance-liability',
    number: '04',
    title: 'Aviation, Insurance & Liability',
    summary:
      'GCAA aviation compliance, aircraft lease vetting, insurer recovery negotiations, and supplier indemnity structuring across regulated industries.',
    imageSrc: '/images/editorial/expertise-aviation.webp',
    imageAlt: 'Executive jet on tarmac beneath quiet muted sky and architectural terminal lines',
    illustrative: true,
    highlights: [
      'Aircraft leasing contracts, GCAA registration, and commercial UAV compliance',
      'International aviation liability defense and ground-handling agreements',
      'Insurance coverage enforcement, claim recovery, and upstream supplier indemnities',
    ],
    subServices: [
      {
        slug: 'aviation-law-compliance',
        label: 'Aviation Law & Compliance',
        href: '/expertise/aviation-law-compliance',
      },
      {
        slug: 'insurance-product-liability-law',
        label: 'Insurance & Product Liability Law',
        href: '/expertise/insurance-product-liability-law',
      },
    ],
  },
  {
    id: 'technology-fintech-ip',
    number: '05',
    title: 'Technology, FinTech & Intellectual Property',
    summary:
      'VARA, FSRA, and DFSA FinTech licensing, SAFEs and digital asset structuring, AI copyright protection, and global trademark strategy.',
    imageSrc: '/images/editorial/expertise-fintech.webp',
    imageAlt: 'Architectural perspective of Dubai Museum of the Future and Emirates Towers',
    illustrative: true,
    highlights: [
      'Entity structuring and regulatory licensing via VARA, FSRA, and DFSA',
      'SAFEs, ESOPs, digital asset audits, and metaverse licensing frameworks',
      'Copyright protection for algorithms and AI-assisted works alongside trademark portfolios',
    ],
    subServices: [
      {
        slug: 'fintech-law-regulatory-compliance',
        label: 'FinTech Law & Regulatory Compliance',
        href: '/expertise/fintech-law-regulatory-compliance',
      },
      {
        slug: 'intellectual-property-ai-advisory',
        label: 'Intellectual Property & AI Legal Advisory',
        href: '/expertise/intellectual-property-ai-advisory',
      },
    ],
  },
];

// Client segments extracted from https://www.vlegal.ae/who-we-serve/
export const whoWeServeIntro = {
  eyebrow: 'WHO WE SERVE',
  heading: 'Counsel shaped around your goals.',
  philosophy:
    'Every client brings a distinct journey, risk appetite, and long-term vision. We take the time to understand the people behind the business so every legal strategy is technically sound and commercially aligned.',
};

export const clientSegments = [
  {
    id: 'founders-startups',
    number: '01',
    title: 'Founders & Startups',
    summary:
      'Support from idea stage through funding and scale: incorporation, founders agreements, regulatory licensing, IP protection, employee stock options, and exit planning.',
  },
  {
    id: 'established-companies',
    number: '02',
    title: 'Established Companies & Scale-Ups',
    summary:
      'Legal strategy spanning corporate transactions, internal governance, M&A, risk mitigation, regulatory compliance, operational agreements, and cross-border expansion.',
  },
  {
    id: 'uhnw-family-offices',
    number: '03',
    title: 'UHNWIs & Family Offices',
    summary:
      'Discreet, structured counsel for real estate acquisitions, succession planning, asset protection, and cross-border holding and family governance.',
  },
  {
    id: 'ngos-embassies',
    number: '04',
    title: 'NGOs & Embassies',
    summary:
      'Cross-border compliance, policy development, and constructive dispute resolution navigating cultural and jurisdictional nuances with multilingual capability.',
  },
  {
    id: 'digital-creators',
    number: '05',
    title: 'Digital Creators & Platforms',
    summary:
      'Intellectual property enforcement, brand-deal negotiations, monetization frameworks, and protection against unauthorized use of AI-assisted or digital works.',
  },
];

// Complete extracted subpage content for dedicated in-site Practice Area routes (/expertise/:slug)
export const practiceDetails = [
  {
    slug: 'corporate-legal-advisory',
    categoryId: 'corporate-commercial',
    categoryNumber: '01',
    categoryTitle: 'Corporate & Commercial',
    title: 'Corporate Legal Advisory',
    tagline: 'Corporate legal solutions that grow with your business.',
    overview:
      'We help founders, boards, and enterprises across the UAE design resilient, investor-aligned corporate structures that support operational agility, stakeholder clarity, and statutory compliance.',
    capabilities: [
      {
        title: 'Entity Formation Across Jurisdictions',
        description:
          'Formation of UAE mainland, free zone, and offshore entities tailored to commercial operations, ownership preferences, and funding objectives.',
      },
      {
        title: 'Shareholder & Partnership Agreements',
        description:
          'Drafting, vetting, and negotiating shareholder and partnership agreements to balance decision-making power and establish clear exit and governance rights.',
      },
      {
        title: 'Investment & Compliance Due Diligence',
        description:
          'Comprehensive legal due diligence for capital raises, regional expansion, and regulatory audits to preempt exposure and reinforce stakeholder confidence.',
      },
      {
        title: 'Director Duties & Internal Governance',
        description:
          'Structuring director responsibilities and internal corporate governance frameworks aligned with UAE Commercial Companies Law and international best practice.',
      },
    ],
    relatedCaseIds: ['diamond-commercial-dispute'],
    relatedSegments: ['founders-startups', 'established-companies', 'uhnw-family-offices'],
    imageSrc: '/images/editorial/impact-commercial.webp',
    imageAlt: 'Dubai commercial district towers graded in deep heritage-olive twilight',
    sourceUrl: 'https://www.vlegal.ae/corporate-legal-advisory/',
  },
  {
    slug: 'mergers-acquisitions',
    categoryId: 'corporate-commercial',
    categoryNumber: '01',
    categoryTitle: 'Corporate & Commercial',
    title: 'Mergers & Acquisitions',
    tagline: 'Navigate the complexities of M&A with precision and confidence.',
    overview:
      'Complete transaction counsel throughout the buy-side and sell-side lifecycle, engineered around disciplined risk allocation, smooth regulatory clearance, and long-term value preservation.',
    capabilities: [
      {
        title: 'Pre-Deal Structuring & Risk Allocation',
        description:
          'Strategic transaction planning, term sheet negotiation, and risk allocation frameworks prior to binding commitments.',
      },
      {
        title: 'Data Room Management & Diligence',
        description:
          'Building, organizing, and auditing legal data rooms for full-spectrum corporate, licensing, employment, and asset due diligence.',
      },
      {
        title: 'Core Transaction Documentation',
        description:
          'Drafting and negotiating Share Purchase Agreements (SPAs), Shareholders Agreements (SHAs), NDAs, disclosure schedules, and escrow instructions.',
      },
      {
        title: 'Post-Closing Integration',
        description:
          'Post-deal legal execution covering corporate realignment, employee liability transitions, license transfers, and intellectual property assignments.',
      },
    ],
    relatedCaseIds: ['diamond-commercial-dispute'],
    relatedSegments: ['established-companies', 'founders-startups'],
    imageSrc: '/images/editorial/impact-commercial.webp',
    imageAlt: 'Dubai commercial district towers graded in deep heritage-olive twilight',
    sourceUrl: 'https://www.vlegal.ae/mergers-acquisitions/',
  },
  {
    slug: 'dispute-resolution',
    categoryId: 'dispute-resolution',
    categoryNumber: '02',
    categoryTitle: 'Dispute Resolution',
    title: 'Dispute Resolution & Legal Representation',
    tagline: 'Resolving legal conflicts without compromising your business goals.',
    overview:
      'Strategic dispute representation and pre-litigation positioning designed to safeguard client rights, contain commercial fallout, and resolve high-stakes disagreements decisively.',
    capabilities: [
      {
        title: 'Contractual & Shareholder Dispute Strategy',
        description:
          'Early legal assessment, evidentiary preparation, and structured strategy for complex commercial, joint venture, and shareholder conflicts.',
      },
      {
        title: 'Relationship-Preserving Negotiation & Mediation',
        description:
          'Commercial negotiation and structured mediation strategies designed to secure durable resolutions and buyouts while protecting ongoing business interests.',
      },
      {
        title: 'Evidentiary Defense & Claims Positioning',
        description:
          'Coordinated preparation for UAE court and arbitral proceedings alongside local advocates, separating civil commercial issues from unfounded criminal allegations.',
      },
    ],
    relatedCaseIds: ['restaurant-investment-dispute', 'humanitarian-prisoner-aid'],
    relatedSegments: ['established-companies', 'founders-startups', 'uhnw-family-offices'],
    imageSrc: '/images/editorial/impact-dispute.webp',
    imageAlt: 'Dramatic architectural interior lines with crisp directional light',
    sourceUrl: 'https://www.vlegal.ae/dispute-resolution-legal-representation/',
  },
  {
    slug: 'white-collar-crime-risk-management',
    categoryId: 'dispute-resolution',
    categoryNumber: '02',
    categoryTitle: 'Dispute Resolution',
    title: 'White Collar Crime Risk Management',
    tagline: 'Proactive governance, internal investigations, and defense against financial allegations.',
    overview:
      'Focused preventive advisory and strategic defense coordination when commercial disputes, executive conduct questions, or regulatory inquiries escalate into fraud, breach of trust, or embezzlement allegations.',
    capabilities: [
      {
        title: 'Corporate Risk Audits & Preventive Controls',
        description:
          'Reviewing authority matrices, financial controls, and compliance policies to shield directors and organizations against internal misconduct and statutory exposure.',
      },
      {
        title: 'Defense Strategy in Contested Allegations',
        description:
          'Meticulous separation of commercial investment disagreements from unfounded criminal embezzlement or fraud accusations in coordination with UAE litigation counsel.',
      },
      {
        title: 'Regulatory & Enforcement Readiness',
        description:
          'Structured response protocols for internal fact-finding, document preservation, and engagement with authorities across sensitive executive matters.',
      },
    ],
    relatedCaseIds: ['restaurant-investment-dispute'],
    relatedSegments: ['established-companies', 'uhnw-family-offices'],
    imageSrc: '/images/editorial/impact-dispute.webp',
    imageAlt: 'Dramatic architectural interior lines with crisp directional light',
    sourceUrl: 'https://www.vlegal.ae/who-we-serve/#white-Collar-Crime',
  },
  {
    slug: 'blue-collar-crime-compliance',
    categoryId: 'dispute-resolution',
    categoryNumber: '02',
    categoryTitle: 'Dispute Resolution',
    title: 'Blue Collar Crime Compliance & Advisory',
    tagline: 'Protecting workplace integrity, statutory compliance, and human dignity across operations.',
    overview:
      'Practical legal compliance and crisis support helping employers and vulnerable individuals navigate UAE labour-related, workplace, and financial-default enforcement matters responsibly.',
    capabilities: [
      {
        title: 'Operational & Workplace Compliance Advisory',
        description:
          'Guiding labor-intensive businesses on statutory employment obligations, safety accountability, and compliant operational procedures.',
      },
      {
        title: 'Pre-Enforcement Resolution & Debt Workouts',
        description:
          'Structuring practical creditor settlements and lawful resolutions for indigent or financially distressed individuals facing enforcement measures.',
      },
      {
        title: 'Pro Bono & Humanitarian Coordination',
        description:
          'Coordinating legal documentation and humanitarian support alongside authorities where indigent detainees lack access to procedural representation.',
      },
    ],
    relatedCaseIds: ['humanitarian-prisoner-aid'],
    relatedSegments: ['established-companies', 'ngos-embassies'],
    imageSrc: '/images/editorial/impact-humanitarian.webp',
    imageAlt: 'Quiet stone architectural colonnade in muted olive and warm ivory light',
    sourceUrl: 'https://www.vlegal.ae/who-we-serve/#Blue-Collar-Crime',
  },
  {
    slug: 'real-estate-construction-law',
    categoryId: 'real-estate-construction',
    categoryNumber: '03',
    categoryTitle: 'Real Estate & Construction',
    title: 'Real Estate & Construction Law',
    tagline: 'End-to-end legal support for property and development transactions.',
    overview:
      'We advise developers, hospitality operators, brokers, and private investors across Dubai, Ras Al Khaimah, and the wider UAE throughout every stage of the real estate and construction lifecycle.',
    capabilities: [
      {
        title: 'FIDIC Construction & Design Contracts',
        description:
          'Drafting and negotiating FIDIC-based construction, consulting, and design agreements that define risk allocation, milestones, and stakeholder remedies.',
      },
      {
        title: 'RERA Filings & Compliance Audits',
        description:
          'Handling RERA registrations, title transfers, and ongoing regulatory compliance audits for developers, brokerage firms, and institutional investors.',
      },
      {
        title: 'Off-Plan & Built Property SPAs',
        description:
          'Drafting and vetting initial booking agreements and final Sales and Purchase Agreements (SPAs) for residential, commercial, and hospitality assets.',
      },
      {
        title: 'Land Diligence & Project Escrow',
        description:
          'Conducting land and title due diligence, zoning compliance reviews, and escrow arrangements supporting real estate project financing.',
      },
      {
        title: 'Tenancy & Development Dispute Resolution',
        description:
          'Representing landlords, tenants, and project stakeholders in tenancy disputes, delay claims, arbitration, and structured mediation.',
      },
    ],
    relatedCaseIds: [],
    relatedSegments: ['established-companies', 'uhnw-family-offices'],
    imageSrc: '/images/editorial/expertise-realestate.webp',
    imageAlt: 'Contemporary Dubai architectural facade overlooking urban development',
    sourceUrl: 'https://www.vlegal.ae/real-estate-construction-law/',
  },
  {
    slug: 'aviation-law-compliance',
    categoryId: 'aviation-insurance-liability',
    categoryNumber: '04',
    categoryTitle: 'Aviation, Insurance & Liability',
    title: 'Aviation Law & Compliance',
    tagline: 'Focused legal solutions for the aviation industry.',
    overview:
      'Sector-specific regulatory, transactional, and liability counsel for private charter operators, aircraft lessors, airport vendors, and commercial UAV enterprises operating across UAE airspace.',
    capabilities: [
      {
        title: 'Aircraft Leasing & GCAA Registration',
        description:
          'Legal vetting of aircraft lease and financing contracts alongside General Civil Aviation Authority (GCAA) registration and regulatory compliance support.',
      },
      {
        title: 'Ground Handling & Airport Vendor Agreements',
        description:
          'Drafting and reviewing operational vendor agreements for airport services, maintenance support, and high-risk route insurer protocols.',
      },
      {
        title: 'International Aviation Liability Defense',
        description:
          'Representing aviation operators and stakeholders in liability claims and regulatory inquiries under international aviation conventions.',
      },
      {
        title: 'Commercial UAV & Airspace Compliance',
        description:
          'Advising drone operators and technology enterprises on licensing frameworks, operational restrictions, and UAE airspace governance.',
      },
    ],
    relatedCaseIds: [],
    relatedSegments: ['established-companies', 'uhnw-family-offices'],
    imageSrc: '/images/editorial/expertise-aviation.webp',
    imageAlt: 'Executive jet on tarmac beneath quiet muted sky and architectural terminal lines',
    sourceUrl: 'https://www.vlegal.ae/aviation-law-compliance/',
  },
  {
    slug: 'insurance-product-liability-law',
    categoryId: 'aviation-insurance-liability',
    categoryNumber: '04',
    categoryTitle: 'Aviation, Insurance & Liability',
    title: 'Insurance & Product Liability Law',
    tagline: 'Enforcing insurance rights and minimizing product liability exposure.',
    overview:
      'Dedicated coverage analysis, claims recovery strategy, and contractual indemnity structuring for businesses operating in high-liability consumer, healthcare, hospitality, and industrial sectors.',
    capabilities: [
      {
        title: 'Policy Analysis & Coverage Enforcement',
        description:
          'Detailed technical review of commercial liability, property, and specialty insurance policies to verify coverage scope and enforce insurer obligations.',
      },
      {
        title: 'Claim Recovery & Settlement Negotiation',
        description:
          'Structured negotiations with insurers to secure timely claim recoveries, coverage defense, and balanced multi-party settlements.',
      },
      {
        title: 'Supplier Indemnities & Liability Caps',
        description:
          'Drafting and enforcing upstream supplier indemnity clauses, limitation-of-liability frameworks, and recall risk allocation terms.',
      },
    ],
    relatedCaseIds: [],
    relatedSegments: ['established-companies'],
    imageSrc: '/images/editorial/expertise-aviation.webp',
    imageAlt: 'Executive jet on tarmac beneath quiet muted sky and architectural terminal lines',
    sourceUrl: 'https://www.vlegal.ae/insurance-product-liability-law/',
  },
  {
    slug: 'fintech-law-regulatory-compliance',
    categoryId: 'technology-fintech-ip',
    categoryNumber: '05',
    categoryTitle: 'Technology, FinTech & Intellectual Property',
    title: 'FinTech Law & Regulatory Compliance',
    tagline: 'Build your FinTech venture on a strong legal foundation.',
    overview:
      'Practical licensing, venture documentation, and digital-asset compliance guidance enabling FinTech founders and platforms to scale responsibly within UAE financial free zones and virtual-asset regimes.',
    capabilities: [
      {
        title: 'VARA, FSRA & DFSA Licensing Strategy',
        description:
          'Entity structuring and regulatory licensing applications with Dubai VARA, Abu Dhabi FSRA, and DIFC DFSA tailored to payment, custody, or platform models.',
      },
      {
        title: 'Startup Financing & Incentive Instruments',
        description:
          'Drafting SAFEs, convertible instruments, employee stock option plans (ESOPs), and token or equity documentation for founders and institutional investors.',
      },
      {
        title: 'Digital Asset & Platform Compliance Audits',
        description:
          'Conducting regulatory, user-terms, and risk audits for crypto product offerings, Web3 platforms, and digital marketplaces.',
      },
      {
        title: 'Commercial & Investor Negotiations',
        description:
          'Structured negotiation strategies built to resolve diligence issues and preserve long-term alignment between founders, partners, and regulators.',
      },
    ],
    relatedCaseIds: [],
    relatedSegments: ['founders-startups', 'digital-creators', 'established-companies'],
    imageSrc: '/images/editorial/expertise-fintech.webp',
    imageAlt: 'Architectural perspective of Dubai Museum of the Future and Emirates Towers',
    sourceUrl: 'https://www.vlegal.ae/fintech-law-regulatory-compliance/',
  },
  {
    slug: 'intellectual-property-ai-advisory',
    categoryId: 'technology-fintech-ip',
    categoryNumber: '05',
    categoryTitle: 'Technology, FinTech & Intellectual Property',
    title: 'Intellectual Property & AI Legal Advisory',
    tagline: 'Safeguard your creations, algorithms, and digital assets.',
    overview:
      'Forward-looking intellectual property protection, AI authorship strategy, and licensing governance tailored for technology builders, digital creators, and modern media platforms.',
    capabilities: [
      {
        title: 'AI Works & Proprietary Algorithm Protection',
        description:
          'Structuring copyright ownership, licensing protections, and confidentiality safeguards for software code, proprietary algorithms, and AI-assisted creations.',
      },
      {
        title: 'Metaverse & Digital Licensing Architecture',
        description:
          'Advising digital platforms and creators on attribution standards, content usage policies, and commercial licensing frameworks.',
      },
      {
        title: 'Global Trademark & IP Portfolios',
        description:
          'Filing strategy, infringement enforcement, and brand portfolio management across UAE and international jurisdictions.',
      },
      {
        title: 'Platform Terms & Data Privacy Audits',
        description:
          'Drafting end-user agreements, creator terms, data protection policies, and platform IP compliance audits.',
      },
    ],
    relatedCaseIds: [],
    relatedSegments: ['digital-creators', 'founders-startups', 'established-companies'],
    imageSrc: '/images/editorial/expertise-fintech.webp',
    imageAlt: 'Architectural perspective of Dubai Museum of the Future and Emirates Towers',
    sourceUrl: 'https://www.vlegal.ae/intellectual-property-al-legal-advisor/',
  },
];

export function getPracticeBySlug(slug) {
  return practiceDetails.find((item) => item.slug === slug) || null;
}

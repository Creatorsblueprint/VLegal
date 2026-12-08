import { getServiceEnquiryMailto } from '../utils/contactEmail';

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
    href: getServiceEnquiryMailto('Corporate & Commercial'),
    external: false,
  },
};

export const practiceCategories = [
  {
    id: 'corporate-commercial',
    number: '01',
    title: 'Corporate & Commercial',
    summary:
      'Mainland, free zone, and offshore structuring, shareholder agreements, corporate governance, bespoke executive advisory, and M&A counsel.',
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
      {
        slug: 'signature-legal-offerings',
        label: 'Signature Legal Offerings',
        href: '/expertise/signature-legal-offerings',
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
        slug: 'white-collar-crime',
        label: 'White Collar Crime Risk Management',
        href: '/expertise/white-collar-crime',
      },
      {
        slug: 'blue-collar-crime',
        label: 'Blue Collar Crime Compliance',
        href: '/expertise/blue-collar-crime',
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
        slug: 'real-estate-construction',
        label: 'Real Estate & Construction Law',
        href: '/expertise/real-estate-construction',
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
        slug: 'aviation-law',
        label: 'Aviation Law & Compliance',
        href: '/expertise/aviation-law',
      },
      {
        slug: 'insurance-product-liability',
        label: 'Insurance & Product Liability Law',
        href: '/expertise/insurance-product-liability',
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
        slug: 'fintech-regulatory-compliance',
        label: 'FinTech Law & Regulatory Compliance',
        href: '/expertise/fintech-regulatory-compliance',
      },
      {
        slug: 'intellectual-property-ai',
        label: 'Intellectual Property & AI Legal Advisory',
        href: '/expertise/intellectual-property-ai',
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

// All 11 verified practice areas with canonical SEO URLs (/expertise/:slug)
export const practiceDetails = [
  {
    slug: 'corporate-legal-advisory',
    categoryId: 'corporate-commercial',
    categoryNumber: '01',
    categoryTitle: 'Corporate & Commercial',
    title: 'Corporate Legal Advisory',
    seoH1: 'Corporate Legal Advisory in Dubai & the UAE',
    tagline: 'Corporate legal solutions that grow with your business.',
    overview:
      'We help founders, boards, and enterprises across Dubai and the UAE design resilient, investor-aligned corporate structures that support operational agility, stakeholder clarity, and statutory compliance.',
    uaeContext:
      'UAE businesses operate across distinct regulatory jurisdictions, including mainland commercial frameworks under Federal Decree-Law No. 32 of 2021 and specialized free zone authorities such as DIFC, ADGM, DMCC, and Meydan. Choosing the right holding structure early helps protect shareholder rights and streamlines licensing.',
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
        title: 'Commercial Contracts & Restructuring',
        description:
          'Drafting master service agreements, supplier contracts, joint venture documentation, and corporate restructurings aligned with commercial operations.',
      },
      {
        title: 'Investment Diligence & Board Governance',
        description:
          'Comprehensive legal due diligence, director responsibility frameworks, and compliance audits aligned with UAE statutory requirements.',
      },
    ],
    faqs: [
      {
        question: 'Should a UAE venture establish on the mainland or inside a free zone?',
        answer:
          'The optimal jurisdiction depends on where your customers are located, regulatory licensing scope, investor preferences, and banking or real-estate needs. VLegal evaluates these operational factors before structuring entity formation.',
      },
      {
        question: 'Why do founders need a bespoke Shareholders Agreement alongside standard constitutional documents?',
        answer:
          'Standard company memoranda rarely address vesting, deadlock resolution, transfer restrictions, or reserved board matters in sufficient detail. A tailored Shareholders Agreement aligns expectations and reduces future dispute risk.',
      },
    ],
    relatedSlugs: ['mergers-acquisitions', 'signature-legal-offerings', 'dispute-resolution'],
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
    seoH1: 'Mergers & Acquisitions Advisory in Dubai & the UAE',
    tagline: 'Navigate the complexities of M&A with precision and confidence.',
    overview:
      'Complete buy-side and sell-side legal counsel engineered around disciplined risk allocation, smooth regulatory clearance, and long-term value preservation across UAE and cross-border deals.',
    uaeContext:
      'Transactions in the UAE frequently require coordination across Emirate economic departments, free zone registrars, sector regulators, and employment authorities so commercial license transfers, employee liabilities, and asset title pass cleanly at closing.',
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
    faqs: [
      {
        question: 'What is covered during legal due diligence in a UAE business acquisition?',
        answer:
          'Legal due diligence typically reviews corporate constitutional records, trade licenses, material commercial contracts, property leases, employment liabilities, intellectual property ownership, and ongoing disputes.',
      },
      {
        question: 'Can VLegal advise both buyers and sellers on UAE SPAs and SHAs?',
        answer:
          'Yes. VLegal represents investors, buyers, and selling founders on buy-side and sell-side documentation, disclosure letters, conditions precedent, and post-closing integration.',
      },
    ],
    relatedSlugs: ['corporate-legal-advisory', 'real-estate-construction', 'signature-legal-offerings'],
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
    title: 'Dispute Resolution',
    seoH1: 'Dispute Resolution & Legal Strategy in Dubai & the UAE',
    tagline: 'Resolving legal conflicts without compromising your business goals.',
    overview:
      'Strategic dispute representation preparation and pre-litigation positioning designed to safeguard client rights, contain commercial fallout, and resolve high-stakes contractual and shareholder disagreements.',
    uaeContext:
      'VLegal operates as a licensed UAE legal consultancy firm providing strategic dispute positioning, settlement structuring, evidentiary analysis, and commercial negotiation, coordinating with registered local court advocates whenever formal litigation representation is required.',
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
          'Coordinated preparation alongside UAE litigation advocates, separating civil commercial obligations from unfounded criminal complaints.',
      },
    ],
    faqs: [
      {
        question: 'Does VLegal handle commercial disputes before formal litigation begins?',
        answer:
          'Yes. Early pre-dispute strategy, demand positioning, forensic record review, and negotiated mediation often resolve shareholder or contractual disputes efficiently while preserving business value.',
      },
      {
        question: 'How does VLegal coordinate when a dispute requires UAE court advocacy?',
        answer:
          'As a UAE legal consultancy, VLegal prepares comprehensive legal strategy, evidentiary chronologies, and commercial settlement frameworks while coordinating seamlessly with licensed local court advocates where formal court appearance is required.',
      },
    ],
    relatedSlugs: ['white-collar-crime', 'corporate-legal-advisory', 'blue-collar-crime'],
    relatedCaseIds: ['restaurant-investment-dispute', 'diamond-commercial-dispute', 'humanitarian-prisoner-aid'],
    relatedSegments: ['established-companies', 'founders-startups', 'uhnw-family-offices'],
    imageSrc: '/images/editorial/impact-dispute.webp',
    imageAlt: 'Dramatic architectural interior lines with crisp directional light',
    sourceUrl: 'https://www.vlegal.ae/dispute-resolution-legal-representation/',
  },
  {
    slug: 'white-collar-crime',
    categoryId: 'dispute-resolution',
    categoryNumber: '02',
    categoryTitle: 'Dispute Resolution',
    title: 'White Collar Crime Risk Management',
    seoH1: 'White Collar Crime Risk Management in Dubai & the UAE',
    tagline: 'Proactive governance, internal investigations, and defense against financial allegations.',
    overview:
      'Focused preventive advisory and strategic defense coordination when commercial disputes, executive conduct questions, or regulatory inquiries escalate into fraud, breach of trust, or embezzlement allegations.',
    uaeContext:
      'In UAE commercial disputes, contractual disagreements can sometimes escalate into criminal breach-of-trust or embezzlement complaints under federal penal legislation. Rigorous documentary chronology and governance records help demonstrate the true commercial character of contested transactions.',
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
    faqs: [
      {
        question: 'How can businesses reduce white-collar exposure in partner or management relationships?',
        answer:
          'Clear board resolutions, dual-signatory accounting controls, written shareholder investment documentation, and periodic compliance reviews establish objective audit trails.',
      },
      {
        question: 'What should a client do if a commercial dispute leads to criminal allegations?',
        answer:
          'Preserve all financial and contractual correspondence immediately and engage qualified UAE legal counsel to coordinate a structured evidentiary response before making informal statements.',
      },
    ],
    relatedSlugs: ['dispute-resolution', 'corporate-legal-advisory', 'blue-collar-crime'],
    relatedCaseIds: ['restaurant-investment-dispute'],
    relatedSegments: ['established-companies', 'uhnw-family-offices'],
    imageSrc: '/images/editorial/impact-dispute.webp',
    imageAlt: 'Dramatic architectural interior lines with crisp directional light',
    sourceUrl: 'https://www.vlegal.ae/who-we-serve/#white-Collar-Crime',
  },
  {
    slug: 'blue-collar-crime',
    categoryId: 'dispute-resolution',
    categoryNumber: '02',
    categoryTitle: 'Dispute Resolution',
    title: 'Blue Collar Crime Compliance',
    seoH1: 'Blue Collar Crime Compliance & Advisory in the UAE',
    tagline: 'Protecting workplace integrity, statutory compliance, and human dignity across operations.',
    overview:
      'Practical legal compliance and crisis support helping employers and vulnerable individuals navigate UAE labour-related, workplace, and financial-default enforcement matters responsibly.',
    uaeContext:
      'Organizations operating workforce-intensive operations across construction, logistics, and hospitality benefit from clear labour compliance protocols and humane resolution pathways when financial default or workplace disputes arise.',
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
    faqs: [
      {
        question: 'Who does VLegal assist in financial-default or enforcement matters?',
        answer:
          'Beyond advising corporate employers on compliant workplace governance, Vishal Tinani has personally led humanitarian and pro bono coordination supporting insolvent detainees across the UAE.',
      },
      {
        question: 'Can structured settlements resolve civil enforcement detention in the UAE?',
        answer:
          'Where creditors and authorities engage constructively, mediated settlement plans, verified documentation, and humanitarian assistance can support lawful resolution.',
      },
    ],
    relatedSlugs: ['dispute-resolution', 'white-collar-crime', 'real-estate-construction'],
    relatedCaseIds: ['humanitarian-prisoner-aid'],
    relatedSegments: ['established-companies', 'ngos-embassies'],
    imageSrc: '/images/editorial/impact-humanitarian.webp',
    imageAlt: 'Quiet stone architectural colonnade in muted olive and warm ivory light',
    sourceUrl: 'https://www.vlegal.ae/who-we-serve/#Blue-Collar-Crime',
  },
  {
    slug: 'real-estate-construction',
    categoryId: 'real-estate-construction',
    categoryNumber: '03',
    categoryTitle: 'Real Estate & Construction',
    title: 'Real Estate & Construction Law',
    seoH1: 'Real Estate & Construction Legal Advisory in Dubai & the UAE',
    tagline: 'End-to-end legal support for property and development transactions.',
    overview:
      'We advise developers, hospitality operators, brokers, and private investors across Dubai, Ras Al Khaimah, Fujairah, and the wider UAE throughout every stage of the real estate and construction lifecycle.',
    uaeContext:
      'UAE property developments are governed by Emirate land departments, RERA escrow and off-plan rules in Dubai, freehold designation regulations, and standard FIDIC construction contracts allocating delay, variation, and defect risk.',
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
          'Advising landlords, tenants, and project stakeholders in tenancy disputes, delay claims, arbitration preparation, and structured mediation.',
      },
    ],
    faqs: [
      {
        question: 'What should buyers verify before signing a UAE off-plan or secondary SPA?',
        answer:
          'Buyers should confirm project RERA and escrow registration, completion milestones, termination and delay remedies, service-charge obligations, and title transfer conditions before executing binding commitments.',
      },
      {
        question: 'Why are tailored FIDIC amendments important for UAE construction projects?',
        answer:
          'Standard FIDIC templates require careful Particular Conditions addressing payment certification, force majeure, variation approvals, liquidated damages, and local dispute forums.',
      },
    ],
    relatedSlugs: ['corporate-legal-advisory', 'mergers-acquisitions', 'insurance-product-liability'],
    relatedCaseIds: [],
    relatedSegments: ['established-companies', 'uhnw-family-offices'],
    imageSrc: '/images/editorial/expertise-realestate.webp',
    imageAlt: 'Contemporary Dubai architectural facade overlooking urban development',
    sourceUrl: 'https://www.vlegal.ae/real-estate-construction-law/',
  },
  {
    slug: 'aviation-law',
    categoryId: 'aviation-insurance-liability',
    categoryNumber: '04',
    categoryTitle: 'Aviation, Insurance & Liability',
    title: 'Aviation Law & Compliance',
    seoH1: 'Aviation Law & GCAA Compliance Advisory in the UAE',
    tagline: 'Focused legal solutions for the aviation industry.',
    overview:
      'Sector-specific regulatory, transactional, and liability counsel for private charter operators, aircraft lessors, airport vendors, and commercial UAV enterprises operating across UAE airspace.',
    uaeContext:
      'Commercial and private aviation in the United Arab Emirates operates under General Civil Aviation Authority (GCAA) safety, airworthiness, and registry rules alongside applicable international aviation conventions.',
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
        title: 'International Aviation Liability Strategy',
        description:
          'Advising aviation operators and stakeholders on liability defense positioning and regulatory inquiries under international conventions.',
      },
      {
        title: 'Commercial UAV & Airspace Compliance',
        description:
          'Advising drone operators and technology enterprises on licensing frameworks, operational restrictions, and UAE airspace governance.',
      },
    ],
    faqs: [
      {
        question: 'Does VLegal assist with commercial and private aircraft lease agreements?',
        answer:
          'Yes. VLegal reviews dry and wet leases, maintenance reserve terms, redelivery obligations, insurance requirements, and GCAA regulatory documentation.',
      },
      {
        question: 'What legal compliance considerations apply to commercial UAV operators in the UAE?',
        answer:
          'Commercial drone operators must adhere to federal and Emirate airspace approvals, operator registration, privacy restrictions, and liability insurance mandates.',
      },
    ],
    relatedSlugs: ['insurance-product-liability', 'corporate-legal-advisory', 'dispute-resolution'],
    relatedCaseIds: [],
    relatedSegments: ['established-companies', 'uhnw-family-offices'],
    imageSrc: '/images/editorial/expertise-aviation.webp',
    imageAlt: 'Executive jet on tarmac beneath quiet muted sky and architectural terminal lines',
    sourceUrl: 'https://www.vlegal.ae/aviation-law-compliance/',
  },
  {
    slug: 'insurance-product-liability',
    categoryId: 'aviation-insurance-liability',
    categoryNumber: '04',
    categoryTitle: 'Aviation, Insurance & Liability',
    title: 'Insurance & Product Liability Law',
    seoH1: 'Insurance & Product Liability Advisory in Dubai & the UAE',
    tagline: 'Enforcing insurance rights and minimizing product liability exposure.',
    overview:
      'Dedicated coverage analysis, claims recovery strategy, and contractual indemnity structuring for businesses operating in high-liability consumer, healthcare, hospitality, and industrial sectors.',
    uaeContext:
      'Commercial operators in the UAE depend on watertight alignment between underlying operational risks, insurance policy exclusions, notification deadlines, and upstream supplier indemnities under UAE civil and commercial law.',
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
    faqs: [
      {
        question: 'How does VLegal assist when a commercial insurer disputes policy coverage?',
        answer:
          'We examine policy wording, endorsements, exclusions, and claim notice records to build a structured contractual and factual position supporting coverage recovery.',
      },
      {
        question: 'Why review supplier indemnities alongside insurance policies?',
        answer:
          'Gaps between manufacturer indemnities and policy deductibles or exclusions can leave local distributors exposed during product recalls or tort claims.',
      },
    ],
    relatedSlugs: ['aviation-law', 'real-estate-construction', 'dispute-resolution'],
    relatedCaseIds: [],
    relatedSegments: ['established-companies'],
    imageSrc: '/images/editorial/expertise-aviation.webp',
    imageAlt: 'Executive jet on tarmac beneath quiet muted sky and architectural terminal lines',
    sourceUrl: 'https://www.vlegal.ae/insurance-product-liability-law/',
  },
  {
    slug: 'fintech-regulatory-compliance',
    categoryId: 'technology-fintech-ip',
    categoryNumber: '05',
    categoryTitle: 'Technology, FinTech & Intellectual Property',
    title: 'FinTech & Regulatory Compliance',
    seoH1: 'FinTech Law & Regulatory Compliance in Dubai & the UAE',
    tagline: 'Build your FinTech venture on a strong legal foundation.',
    overview:
      'Practical licensing, venture documentation, and digital-asset compliance guidance enabling FinTech founders and platforms to scale responsibly within UAE financial free zones and virtual-asset regimes.',
    uaeContext:
      'UAE FinTech ventures navigate overlapping frameworks across the Central Bank of the UAE (CBUAE), Dubai VARA for virtual assets, DIFC DFSA, and ADGM FSRA, making early jurisdictional scoping essential.',
    capabilities: [
      {
        title: 'VARA, FSRA & DFSA Licensing Strategy',
        description:
          'Entity structuring and regulatory licensing applications with Dubai VARA, Abu Dhabi FSRA, and DIFC DFSA tailored to payment, custody, or platform models.',
      },
      {
        title: 'Startup Financing & Incentive Instruments',
        description:
          'Drafting SAFEs, convertible instruments, employee stock option plans (ESOPs), and equity documentation for founders and institutional investors.',
      },
      {
        title: 'Digital Asset & Platform Compliance Audits',
        description:
          'Conducting regulatory, user-terms, AML governance, and risk audits for crypto product offerings, Web3 platforms, and digital marketplaces.',
      },
      {
        title: 'Commercial & Investor Negotiations',
        description:
          'Structured negotiation strategies built to resolve diligence issues and preserve long-term alignment between founders, partners, and regulators.',
      },
    ],
    faqs: [
      {
        question: 'Which UAE regulators oversee FinTech and virtual-asset activities?',
        answer:
          'Depending on business activity and location, oversight falls under Dubai VARA, DIFC DFSA, ADGM FSRA, the UAE Central Bank, or the Securities and Commodities Authority.',
      },
      {
        question: 'Can VLegal assist with SAFEs, convertible notes, and UAE ESOP structures?',
        answer:
          'Yes. We structure early-stage and growth venture instruments adapted for UAE holding companies and free zone entities.',
      },
    ],
    relatedSlugs: ['intellectual-property-ai', 'corporate-legal-advisory', 'mergers-acquisitions'],
    relatedCaseIds: [],
    relatedSegments: ['founders-startups', 'digital-creators', 'established-companies'],
    imageSrc: '/images/editorial/expertise-fintech.webp',
    imageAlt: 'Architectural perspective of Dubai Museum of the Future and Emirates Towers',
    sourceUrl: 'https://www.vlegal.ae/fintech-law-regulatory-compliance/',
  },
  {
    slug: 'intellectual-property-ai',
    categoryId: 'technology-fintech-ip',
    categoryNumber: '05',
    categoryTitle: 'Technology, FinTech & Intellectual Property',
    title: 'Intellectual Property & AI',
    seoH1: 'Intellectual Property & AI Legal Advisory in Dubai & the UAE',
    tagline: 'Safeguard your creations, algorithms, and digital assets.',
    overview:
      'Forward-looking intellectual property protection, AI authorship strategy, and licensing governance tailored for technology builders, digital creators, and modern media platforms.',
    uaeContext:
      'Operating under UAE Federal Decree-Law No. 38 of 2021 on Copyrights and Neighbouring Rights, federal trademark law, and the UAE PDPL, modern technology businesses require clear IP assignment and AI licensing boundaries.',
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
    faqs: [
      {
        question: 'How can companies protect software code and AI-assisted digital works in the UAE?',
        answer:
          'Effective protection combines unambiguous IP assignment clauses in employment and contractor contracts, strict trade-secret confidentiality, platform licensing terms, and copyright/trademark registrations.',
      },
      {
        question: 'Does VLegal advise digital creators and media brands on licensing disputes?',
        answer:
          'Yes. VLegal supports digital creators, agencies, and technology platforms on brand contracts, unauthorized usage challenges, and commercial licensing frameworks.',
      },
    ],
    relatedSlugs: ['fintech-regulatory-compliance', 'corporate-legal-advisory', 'signature-legal-offerings'],
    relatedCaseIds: [],
    relatedSegments: ['digital-creators', 'founders-startups', 'established-companies'],
    imageSrc: '/images/editorial/expertise-fintech.webp',
    imageAlt: 'Architectural perspective of Dubai Museum of the Future and Emirates Towers',
    sourceUrl: 'https://www.vlegal.ae/intellectual-property-al-legal-advisor/',
  },
  {
    slug: 'signature-legal-offerings',
    categoryId: 'corporate-commercial',
    categoryNumber: '01',
    categoryTitle: 'Corporate & Commercial',
    title: 'Signature Legal Offerings',
    seoH1: 'Signature Legal Offerings & Bespoke Retainers in the UAE',
    tagline: 'Tailored outside general counsel and cross-disciplinary strategic mandates.',
    overview:
      'Designed for founders, family offices, diplomatic stakeholders, and scaling enterprises that require responsive senior legal partnership across corporate governance, commercial negotiation, and multi-jurisdictional strategy.',
    uaeContext:
      'Extracted from VLegal Signature Legal Offerings in Dubai and Fujairah, this mandate brings Vishal Tinani Legal Consultants alongside your leadership team without rigid, siloed legal templates.',
    capabilities: [
      {
        title: 'Fractional & Outside General Counsel',
        description:
          'Ongoing strategic board counsel, executive contract vetting, and proactive regulatory planning tailored to your operational cadence.',
      },
      {
        title: 'Cross-Border & Diplomatic Advisory',
        description:
          'Structured cross-border coordination for NGOs, embassies, family offices, and international founders operating between the UAE, India, and Europe.',
      },
      {
        title: 'High-Stakes Commercial Negotiations',
        description:
          'Senior negotiation leadership across strategic joint ventures, brand partnerships, supplier turnarounds, and confidential settlements.',
      },
      {
        title: 'Bespoke Founder & Family Office Mandates',
        description:
          'Confidential asset holding reviews, stakeholder alignment, and long-horizon risk mitigation across diversified ventures.',
      },
    ],
    faqs: [
      {
        question: 'Who is Signature Legal Offerings designed for?',
        answer:
          'Founders, growing enterprises, UHNWIs, family offices, NGOs, and embassies requiring dedicated, cross-practice legal advisory integrated around commercial decision-making.',
      },
      {
        question: 'How does an engagement begin with VLegal?',
        answer:
          'Every engagement starts with a confidential conflict check and introductory consultation by email or telephone to define scope and written engagement terms.',
      },
    ],
    relatedSlugs: ['corporate-legal-advisory', 'dispute-resolution', 'mergers-acquisitions'],
    relatedCaseIds: ['humanitarian-prisoner-aid', 'diamond-commercial-dispute'],
    relatedSegments: ['founders-startups', 'uhnw-family-offices', 'ngos-embassies'],
    imageSrc: '/images/editorial/impact-commercial.webp',
    imageAlt: 'Dubai commercial district towers graded in deep heritage-olive twilight',
    sourceUrl: 'https://www.vlegal.ae/who-we-serve/#signatureLegalOffering',
  },
];

export function getPracticeBySlug(slug) {
  return practiceDetails.find((item) => item.slug === slug) || null;
}

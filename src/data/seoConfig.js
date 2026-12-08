import { verifiedContact } from './contact';
import { teamProfiles } from './team';
import { practiceDetails } from './services';
import { featuredImpactStories } from './caseStudies';

export const PRODUCTION_ORIGIN = 'https://vishaltinani.com';
export const SITE_LASTMOD = '2026-12-08';
export const OG_IMAGE_URL = `${PRODUCTION_ORIGIN}/images/og/vlegal-og.jpg`;

const ORG_ID = `${PRODUCTION_ORIGIN}/#organization`;
const LEGAL_SERVICE_ID = `${PRODUCTION_ORIGIN}/#legalservice`;
const WEBSITE_ID = `${PRODUCTION_ORIGIN}/#website`;
const FOUNDER_ID = `${PRODUCTION_ORIGIN}/about-vlegal/vishal-tinani#person`;

const SOCIAL_URLS = verifiedContact.socialLinks.map((s) => s.href);
const VISHAL_PROFILE = teamProfiles.find((t) => t.id === 'vishal-tinani');

const ORGANIZATION_SCHEMA = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: verifiedContact.entityName,
  alternateName: 'VLegal',
  url: `${PRODUCTION_ORIGIN}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${PRODUCTION_ORIGIN}/favicon-512x512.png`,
    width: 512,
    height: 512,
  },
  image: OG_IMAGE_URL,
  email: verifiedContact.primaryEmail,
  telephone: verifiedContact.phoneDisplay,
  founder: { '@id': FOUNDER_ID },
  sameAs: SOCIAL_URLS,
  address: verifiedContact.offices.map((office) => ({
    '@type': 'PostalAddress',
    streetAddress: office.address,
    addressLocality: office.id === 'dubai' ? 'Dubai' : 'Fujairah',
    addressCountry: 'AE',
  })),
};

const LEGAL_SERVICE_SCHEMA = {
  '@type': 'LegalService',
  '@id': LEGAL_SERVICE_ID,
  name: `${verifiedContact.brandName} | ${verifiedContact.entityName}`,
  url: `${PRODUCTION_ORIGIN}/`,
  image: OG_IMAGE_URL,
  telephone: verifiedContact.phoneDisplay,
  email: verifiedContact.primaryEmail,
  areaServed: {
    '@type': 'Country',
    name: 'United Arab Emirates',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: verifiedContact.offices[0].address,
    addressLocality: 'Dubai',
    addressCountry: 'AE',
  },
  parentOrganization: { '@id': ORG_ID },
  founder: { '@id': FOUNDER_ID },
  sameAs: SOCIAL_URLS,
};

const WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'VLegal',
  alternateName: verifiedContact.entityName,
  url: `${PRODUCTION_ORIGIN}/`,
  publisher: { '@id': ORG_ID },
};

const PERSON_SCHEMA = {
  '@type': 'Person',
  '@id': FOUNDER_ID,
  name: VISHAL_PROFILE?.name || 'Vishal Tinani',
  jobTitle: VISHAL_PROFILE?.role || 'Founder & Managing Partner',
  description: VISHAL_PROFILE?.summary || '',
  image: `${PRODUCTION_ORIGIN}/images/founder/vishal-hero-cutout.webp`,
  url: `${PRODUCTION_ORIGIN}/about-vlegal/vishal-tinani`,
  worksFor: { '@id': ORG_ID },
  memberOf: [
    { '@type': 'Organization', name: 'Dubai Legal Affairs Department' },
    { '@type': 'Organization', name: 'Bar Council of Gujarat' },
  ],
  award: VISHAL_PROFILE?.recognitions || [],
  sameAs: SOCIAL_URLS,
};

function makeBreadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? `${PRODUCTION_ORIGIN}/` : `${PRODUCTION_ORIGIN}${item.path}`,
    })),
  };
}

const PRACTICE_META_DESCRIPTIONS = {
  'corporate-legal-advisory':
    'Strategic corporate legal advisory in Dubai and the UAE covering company formation, shareholder agreements, governance, and commercial structuring.',
  'mergers-acquisitions':
    'Legal counsel for mergers, acquisitions, joint ventures, due diligence, and share purchase transactions across Dubai and the UAE.',
  'dispute-resolution':
    'Commercial litigation, DIFC and UAE court strategy, arbitration support, and cross-border dispute resolution in Dubai and the UAE.',
  'white-collar-crime':
    'Discrete representation for financial crime allegations, regulatory investigations, embezzlement defence, and crisis strategy in Dubai and the UAE.',
  'blue-collar-crime':
    'Defense representation and procedural advocacy for individuals facing criminal accusations, detention, or workplace allegations in the UAE.',
  'real-estate-construction':
    'Real estate, off-plan property dispute resolution, construction contracts, development advisory, and tenancy guidance across Dubai and the UAE.',
  'aviation-law':
    'Aviation law consultancy covering aircraft financing, leasing, regulatory compliance, liability, and operational disputes in the UAE.',
  'insurance-product-liability':
    'Legal counsel on complex insurance claims, coverage disputes, commercial liability policies, and product liability matters across the UAE.',
  'fintech-regulatory-compliance':
    'Regulatory advisory for UAE FinTech ventures, ADGM and DIFC licensing, payment frameworks, and digital financial compliance.',
  'intellectual-property-ai':
    'Legal counsel for trademarks, copyrights, IP protection, AI governance, data compliance, and technology contracts across the UAE.',
  'signature-legal-offerings':
    'Bespoke legal mandates, retained board counsel, and private commercial representation from Vishal Tinani Legal Consultants in Dubai and UAE.',
};

const CASE_STUDY_META_DESCRIPTIONS = {
  'humanitarian-legal-assistance':
    'Humanitarian pro bono legal assistance by Vishal Tinani for insolvent detainees in the UAE, recognised with two Dubai Police CID commendations.',
  'restaurant-investment-dispute':
    'Case overview of a UAE restaurant investment dispute where forensic legal challenge secured dismissal of criminal embezzlement allegations.',
  'commercial-dispute-diamond-jewellery':
    'Case overview of cross-border commercial litigation before the Dubai Courts concerning a diamond and jewellery consignment dispute.',
};

export const INDEXABLE_ROUTES = [
  '/',
  '/about-vlegal/vishal-tinani',
  '/expertise',
  ...practiceDetails.map((p) => `/expertise/${p.slug}`),
  '/impact',
  ...featuredImpactStories.map((c) => `/impact/${c.slug}`),
  '/disclaimer',
  '/privacy-policy',
];

export function normalizePathname(pathname = '/') {
  if (!pathname) return '/';
  const [clean] = String(pathname).split(/[?#]/);
  const trimmed = clean.replace(/\/+$/, '');
  return trimmed || '/';
}

export function getRouteSeo(rawPathname = '/') {
  const path = normalizePathname(rawPathname);

  if (path === '/') {
    return {
      path: '/',
      indexable: true,
      lastmod: SITE_LASTMOD,
      priority: '1.0',
      changefreq: 'weekly',
      title: 'VLegal | Legal Consultants in Dubai & UAE',
      description:
        'VLegal, founded by Vishal Tinani, provides strategic legal advisory, corporate legal services and dispute resolution support across the UAE.',
      canonical: `${PRODUCTION_ORIGIN}/`,
      robots: 'index, follow',
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION_SCHEMA,
          LEGAL_SERVICE_SCHEMA,
          WEBSITE_SCHEMA,
          {
            '@type': 'Person',
            '@id': FOUNDER_ID,
            name: VISHAL_PROFILE?.name || 'Vishal Tinani',
            jobTitle: 'Founder & Managing Partner',
            url: `${PRODUCTION_ORIGIN}/about-vlegal/vishal-tinani`,
            worksFor: { '@id': ORG_ID },
            sameAs: SOCIAL_URLS,
          },
        ],
      },
    };
  }

  if (path === '/about-vlegal/vishal-tinani') {
    return {
      path,
      indexable: true,
      lastmod: SITE_LASTMOD,
      priority: '0.9',
      changefreq: 'monthly',
      title: 'Vishal Tinani | Founder & Managing Partner of VLegal',
      description:
        'Profile of Vishal Tinani, Founder & Managing Partner of VLegal in Dubai, recognised for corporate advisory, commercial disputes and humanitarian counsel.',
      canonical: `${PRODUCTION_ORIGIN}${path}`,
      robots: 'index, follow',
      ogType: 'profile',
      ogImage: OG_IMAGE_URL,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION_SCHEMA,
          PERSON_SCHEMA,
          makeBreadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Vishal Tinani', path },
          ]),
        ],
      },
    };
  }

  if (path === '/expertise') {
    return {
      path,
      indexable: true,
      lastmod: SITE_LASTMOD,
      priority: '0.9',
      changefreq: 'monthly',
      title: 'Our Expertise | UAE Legal Advisory Practice Areas | VLegal',
      description:
        'Explore VLegal practice areas across Dubai and the UAE, including corporate advisory, M&A, dispute resolution, real estate, aviation, insurance, FinTech and AI.',
      canonical: `${PRODUCTION_ORIGIN}${path}`,
      robots: 'index, follow',
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION_SCHEMA,
          {
            '@type': 'CollectionPage',
            name: 'VLegal Practice Areas',
            url: `${PRODUCTION_ORIGIN}${path}`,
            isPartOf: { '@id': WEBSITE_ID },
            about: { '@id': ORG_ID },
          },
          makeBreadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Our Expertise', path },
          ]),
        ],
      },
    };
  }

  if (path.startsWith('/expertise/')) {
    const slug = path.slice('/expertise/'.length);
    const practice = practiceDetails.find((p) => p.slug === slug);
    if (practice) {
      const graph = [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'Service',
          name: practice.seoH1 || `${practice.title} in Dubai & the UAE`,
          serviceType: practice.title,
          description: practice.overview,
          url: `${PRODUCTION_ORIGIN}${path}`,
          provider: { '@id': ORG_ID },
          areaServed: {
            '@type': 'Country',
            name: 'United Arab Emirates',
          },
        },
        makeBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Our Expertise', path: '/expertise' },
          { name: practice.title, path },
        ]),
      ];

      if (practice.faqs && practice.faqs.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: practice.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        });
      }

      return {
        path,
        indexable: true,
        lastmod: SITE_LASTMOD,
        priority: '0.85',
        changefreq: 'monthly',
        title: `${practice.title} in Dubai & UAE | VLegal`,
        description:
          PRACTICE_META_DESCRIPTIONS[practice.slug] ||
          `${practice.title} advisory in Dubai and the United Arab Emirates by VLegal.`,
        canonical: `${PRODUCTION_ORIGIN}${path}`,
        robots: 'index, follow',
        ogType: 'website',
        ogImage: OG_IMAGE_URL,
        schema: {
          '@context': 'https://schema.org',
          '@graph': graph,
        },
      };
    }
  }

  if (path === '/impact') {
    return {
      path,
      indexable: true,
      lastmod: SITE_LASTMOD,
      priority: '0.85',
      changefreq: 'monthly',
      title: 'Our Impact | Legal Outcomes & Humanitarian Counsel | VLegal',
      description:
        'Published legal outcomes, dispute resolution matters and pro bono humanitarian legal assistance led by Vishal Tinani Legal Consultants across the UAE.',
      canonical: `${PRODUCTION_ORIGIN}${path}`,
      robots: 'index, follow',
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION_SCHEMA,
          {
            '@type': 'CollectionPage',
            name: 'VLegal Impact & Legal Outcomes',
            url: `${PRODUCTION_ORIGIN}${path}`,
            isPartOf: { '@id': WEBSITE_ID },
            publisher: { '@id': ORG_ID },
          },
          makeBreadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Our Impact', path },
          ]),
        ],
      },
    };
  }

  if (path.startsWith('/impact/')) {
    const slug = path.slice('/impact/'.length);
    const story = featuredImpactStories.find((s) => s.slug === slug);
    if (story) {
      return {
        path,
        indexable: true,
        lastmod: SITE_LASTMOD,
        priority: '0.8',
        changefreq: 'monthly',
        title: `${story.headline.replace(/\.$/, '')} | VLegal Case Study`,
        description:
          CASE_STUDY_META_DESCRIPTIONS[story.slug] ||
          'Published legal matter overview by Vishal Tinani Legal Consultants in the UAE.',
        canonical: `${PRODUCTION_ORIGIN}${path}`,
        robots: 'index, follow',
        ogType: 'article',
        ogImage: OG_IMAGE_URL,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            ORGANIZATION_SCHEMA,
            {
              '@type': 'Article',
              headline: story.headline,
              description: story.summary,
              articleSection: story.category,
              mainEntityOfPage: `${PRODUCTION_ORIGIN}${path}`,
              author: { '@id': FOUNDER_ID },
              publisher: { '@id': ORG_ID },
              image: OG_IMAGE_URL,
            },
            makeBreadcrumb([
              { name: 'Home', path: '/' },
              { name: 'Our Impact', path: '/impact' },
              { name: story.headline, path },
            ]),
          ],
        },
      };
    }
  }

  if (path === '/disclaimer') {
    return {
      path,
      indexable: true,
      lastmod: SITE_LASTMOD,
      priority: '0.4',
      changefreq: 'yearly',
      title: 'Legal Disclaimer | VLegal by Vishal Tinani',
      description:
        'Regulatory notice and terms governing use of Vishal Tinani Legal Consultants website materials across Dubai and the United Arab Emirates.',
      canonical: `${PRODUCTION_ORIGIN}${path}`,
      robots: 'index, follow',
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION_SCHEMA,
          {
            '@type': 'WebPage',
            name: 'Legal Disclaimer',
            url: `${PRODUCTION_ORIGIN}${path}`,
            isPartOf: { '@id': WEBSITE_ID },
          },
          makeBreadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Legal Disclaimer', path },
          ]),
        ],
      },
    };
  }

  if (path === '/privacy-policy') {
    return {
      path,
      indexable: true,
      lastmod: SITE_LASTMOD,
      priority: '0.4',
      changefreq: 'yearly',
      title: 'Privacy Policy | VLegal by Vishal Tinani',
      description:
        'Privacy notice detailing how Vishal Tinani Legal Consultants handles enquiry details and data protection across its Dubai and Fujairah offices.',
      canonical: `${PRODUCTION_ORIGIN}${path}`,
      robots: 'index, follow',
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION_SCHEMA,
          {
            '@type': 'WebPage',
            name: 'Privacy Policy',
            url: `${PRODUCTION_ORIGIN}${path}`,
            isPartOf: { '@id': WEBSITE_ID },
          },
          makeBreadcrumb([
            { name: 'Home', path: '/' },
            { name: 'Privacy Policy', path },
          ]),
        ],
      },
    };
  }

  if (path === '/design-proposal') {
    return {
      path,
      indexable: false,
      title: 'Daydream x VLegal Website Redesign Proposal',
      description: 'Internal website redesign proposal presentation for VLegal.',
      canonical: null,
      robots: 'noindex, nofollow',
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      schema: null,
    };
  }

  if (path === '/seo-plan') {
    return {
      path,
      indexable: false,
      title: 'Daydream x VLegal | SEO Plan',
      description: 'Three-page SEO appearance and launch overview prepared by Daydream.',
      canonical: null,
      robots: 'noindex, nofollow',
      ogType: 'website',
      ogImage: OG_IMAGE_URL,
      schema: null,
    };
  }

  return {
    path,
    indexable: false,
    title: 'Page Not Found | VLegal by Vishal Tinani',
    description: 'The requested page could not be found on VLegal.',
    canonical: null,
    robots: 'noindex, nofollow',
    ogType: 'website',
    ogImage: OG_IMAGE_URL,
    schema: null,
  };
}

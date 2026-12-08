import { getGeneralConsultationMailto } from '../utils/contactEmail';

export const testimonialsSection = {
  eyebrow: 'CLIENT EXPERIENCES',
  heading: 'In their own words.',
  cta: {
    label: 'Speak to Our Team',
    href: getGeneralConsultationMailto(),
    external: false,
  },
  atmosphericPhoto: {
    src: '/images/editorial/impact-humanitarian.webp',
    alt: 'Quiet stone architectural colonnade in muted olive and warm ivory light',
  },
};

// Extracted verbatim from https://www.vlegal.ae/ (jkit_testimonials slider).
// Preserved in dataset with client confirmation & attribution notes tracked internally.
export const extractedTestimonials = [
  {
    id: 'testimonial-sarah-smith',
    quote:
      "V Legal's team is exceptional, offering unparalleled support and guidance. Trust them for all legal matters.",
    author: 'Sarah Smith',
    attribution: 'Client',
    sourceUrl: 'https://www.vlegal.ae/',
    sourcePhotoUrl:
      'https://www.vlegal.ae/wp-content/uploads/2025/04/asian-lawyer-woman-working-with-a-laptop-computer-KQ9PYZQ.jpeg',
    photoSrc: '/images/testimonials/sarah-smith-cutout.webp',
    photoAlt: 'Sarah Smith, VLegal client',
    verificationStatus: 'pending-client-confirmation',
    inconsistencyNote: null,
    approvedForPublicDisplay: false,
    photoApproved: true,
  },
  {
    id: 'testimonial-david-lee',
    quote:
      "I'm impressed by V Legal's dedication to achieving results. They are a valuable partner in navigating legal complexities.",
    author: 'David Lee',
    attribution: 'Client',
    sourceUrl: 'https://www.vlegal.ae/',
    sourcePhotoUrl:
      'https://www.vlegal.ae/wp-content/uploads/2025/04/bearded-businessman-standing-with-crossed-arms-and-ZK5V8XY.jpeg',
    photoSrc: '/images/testimonials/david-lee-cutout.webp',
    photoAlt: 'David Lee, VLegal client',
    verificationStatus: 'pending-client-confirmation',
    inconsistencyNote: null,
    approvedForPublicDisplay: false,
    photoApproved: true,
  },
  {
    id: 'testimonial-emma-brown',
    quote:
      "V Legal's commitment to excellence and innovation sets them apart in the legal industry. A truly exceptional firm.",
    author: 'Emma Brown',
    attribution: 'Client',
    sourceUrl: 'https://www.vlegal.ae/',
    sourcePhotoUrl:
      'https://www.vlegal.ae/wp-content/uploads/2025/04/successful-business-woman-H5C9F3S.jpeg',
    photoSrc: '/images/testimonials/emma-brown-cutout.webp',
    photoAlt: 'Emma Brown, VLegal client',
    verificationStatus: 'pending-client-confirmation',
    inconsistencyNote: null,
    approvedForPublicDisplay: false,
    photoApproved: true,
  },
  {
    id: 'testimonial-sophia-patel',
    quote:
      "V Legal's client-centric approach and forward-thinking strategies make them the ideal legal partner for any business.",
    author: 'Sophia Patel',
    attribution: 'Client',
    sourceAuthorInDom: 'Emma Brown',
    sourceRoleInDom: 'Sophia Patel',
    sourceUrl: 'https://www.vlegal.ae/',
    sourcePhotoUrl:
      'https://www.vlegal.ae/wp-content/uploads/2025/04/business-woman-standing-outside-the-office-buildin-8DSNDV8.jpeg',
    photoSrc: '/images/testimonials/sophia-patel-cutout.webp',
    photoAlt: 'Sophia Patel, VLegal client',
    verificationStatus: 'inconsistent-attribution-pending-confirmation',
    inconsistencyNote:
      'Original vlegal.ae slider lists "Emma Brown" with subtitle "Sophia Patel" on slide 4. Confirm exact attribution before final production launch.',
    approvedForPublicDisplay: false,
    photoApproved: true,
  },
];

// Google Business profile review investigation (7 December 2026)
export const googleReviewsAudit = {
  checkedDate: '2026-12-07',
  foundStandaloneProfile: false,
  notes:
    'Web search for "Vishal Tinani Legal Consultants" and "V Legal" Dubai Google reviews found no standalone public Google Business Profile with verified client reviews. Request official Google Maps Place link or written client-approved quotes directly from Vishal.',
};

export const approvedTestimonials = extractedTestimonials.filter(
  (item) => item.approvedForPublicDisplay === true
);

// Displays explicitly approved testimonials once signed off; uses extracted vlegal.ae testimonials during staging review
export const displayTestimonials =
  approvedTestimonials.length > 0 ? approvedTestimonials : extractedTestimonials;

export const VLEGAL_CONTACT_EMAIL = 'legal@vishaltinani.com';

export function isMailtoHref(href) {
  return typeof href === 'string' && href.startsWith('mailto:');
}

export function buildMailtoHref({ subject, body, email = VLEGAL_CONTACT_EMAIL }) {
  const normalizedBody = String(body || '')
    .replace(/\r?\n/g, '\r\n')
    .trimEnd();
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    normalizedBody
  )}`;
}

export function getGeneralConsultationMailto() {
  return buildMailtoHref({
    subject: 'Legal Consultation Enquiry | VLegal',
    body: [
      'Dear VLegal Team,',
      '',
      'I would like to arrange a consultation to discuss my legal requirements and learn how your team can assist me.',
      '',
      'Please let me know your availability.',
      '',
      'Kind regards,',
    ].join('\n'),
  });
}

export function getServiceEnquiryMailto(practiceArea) {
  const area = typeof practiceArea === 'string' ? practiceArea.trim() : '';
  if (!area) {
    return getGeneralConsultationMailto();
  }

  return buildMailtoHref({
    subject: `Legal Enquiry | ${area}`,
    body: [
      'Dear VLegal Team,',
      '',
      `I am interested in your ${area} services and would appreciate the opportunity to discuss my requirements with your team.`,
      '',
      'Please let me know the next steps.',
      '',
      'Kind regards,',
    ].join('\n'),
  });
}

export function getCaseStudyEnquiryMailto() {
  return buildMailtoHref({
    subject: 'Case Enquiry | VLegal',
    body: [
      'Dear VLegal Team,',
      '',
      'After exploring your work, I would like to discuss a legal matter and understand how your team may be able to assist me.',
      '',
      'Kind regards,',
    ].join('\n'),
  });
}

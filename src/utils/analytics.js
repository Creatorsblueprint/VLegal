// Privacy-safe GA4 analytics helper (captures route & CTA context only; never sensitive legal/email content).

const DEFAULT_GA4_ID = 'G-8W3LN7WJPB';

const GA4_ID =
  (typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env.VITE_GA4_MEASUREMENT_ID
    : '') || DEFAULT_GA4_ID;

let initialized = false;

export function initAnalytics() {
  if (typeof window === 'undefined' || !GA4_ID || initialized) return;
  initialized = true;

  if (typeof window.gtag === 'function') return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA4_ID, { anonymize_ip: true, send_page_view: false });
}

function sendEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function' && GA4_ID) {
    window.gtag('event', eventName, params);
  }
}

export function trackPageView(pathname) {
  initAnalytics();
  const pagePath = pathname || '/';
  sendEvent('page_view', { page_path: pagePath });

  if (pagePath === '/about-vlegal/vishal-tinani') {
    sendEvent('founder_profile_view', { page_path: pagePath });
  } else if (pagePath.startsWith('/expertise/')) {
    sendEvent('service_page_view', {
      page_path: pagePath,
      practice_slug: pagePath.slice('/expertise/'.length),
    });
  } else if (pagePath.startsWith('/impact/')) {
    sendEvent('case_study_view', {
      page_path: pagePath,
      case_slug: pagePath.slice('/impact/'.length),
    });
  }
}

export function trackEmailCtaClick(arg, placementArg = '', practiceAreaArg = '') {
  const isObj = typeof arg === 'object' && arg !== null;
  const placement = isObj ? arg.placement : placementArg || arg;
  const label = isObj ? arg.label || '' : arg;
  const practiceArea = isObj ? arg.practiceArea || '' : practiceAreaArg;

  sendEvent('consultation_email_click', {
    page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
    cta_placement: placement || 'unknown',
    ...(label ? { cta_label: label } : {}),
    ...(practiceArea ? { practice_area: practiceArea } : {}),
  });
}

export function trackPhoneClick(placement) {
  sendEvent('telephone_click', {
    page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
    cta_placement: placement,
  });
}

export function trackExpertiseNavigation(destination, source = '') {
  sendEvent('expertise_navigation', {
    page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
    destination,
    ...(source ? { source } : {}),
  });
}

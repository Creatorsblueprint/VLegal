import React, { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Home from './pages/Home';
import ExpertisePage from './pages/ExpertisePage';
import FounderPage from './pages/FounderPage';
import ImpactPage from './pages/ImpactPage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';
import DesignProposal from './pages/DesignProposal';
import SeoPlan from './pages/SeoPlan';
import { getPracticeBySlug } from './data/services';
import { getCaseStudyBySlug } from './data/caseStudies';
import { normalizePathname } from './data/seoConfig';
import { applyRouteSeo } from './utils/seoHead';
import { trackPageView } from './utils/analytics';
import { usePathname } from './utils/router';

export default function App({ staticPathname = null }) {
  const clientPathname = usePathname();
  const pathname = normalizePathname(staticPathname ?? clientPathname);

  const params =
    !staticPathname && typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search)
      : null;

  const isProposalRoute =
    pathname === '/design-proposal' || params?.get('route') === 'design-proposal';
  const isSeoPlanRoute =
    pathname === '/seo-plan' || params?.get('route') === 'seo-plan';
  const isExport = params?.get('export') === 'true';

  const isHomeRoute = pathname === '/';
  const isFounderRoute = pathname === '/about-vlegal/vishal-tinani';
  const isImpactIndex = pathname === '/impact';
  const impactMatch = pathname.match(/^\/impact\/([^/]+)$/);
  const impactSlug = impactMatch ? impactMatch[1] : null;
  const matchedCase = impactSlug ? getCaseStudyBySlug(impactSlug) : null;

  const isExpertiseIndex = pathname === '/expertise';
  const expertiseMatch = pathname.match(/^\/expertise\/([^/]+)$/);
  const expertiseSlug = expertiseMatch ? expertiseMatch[1] : null;
  const matchedPractice = expertiseSlug ? getPracticeBySlug(expertiseSlug) : null;

  const isDisclaimerRoute = pathname === '/disclaimer';
  const isPrivacyRoute = pathname === '/privacy-policy';

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (isExport) {
      document.body.classList.add('is-export');
    } else {
      document.body.classList.remove('is-export');
    }
  }, [isExport]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const seoRoute = isProposalRoute
      ? '/design-proposal'
      : isSeoPlanRoute
        ? '/seo-plan'
        : pathname;
    applyRouteSeo(seoRoute);
    if (!isProposalRoute && !isSeoPlanRoute) {
      trackPageView(pathname);
    }
  }, [pathname, isProposalRoute, isSeoPlanRoute]);

  let content = <NotFoundPage />;
  if (isProposalRoute) {
    content = <DesignProposal />;
  } else if (isSeoPlanRoute) {
    content = <SeoPlan />;
  } else if (isHomeRoute) {
    content = <Home />;
  } else if (isFounderRoute) {
    content = <FounderPage />;
  } else if (isImpactIndex) {
    content = <ImpactPage />;
  } else if (matchedCase) {
    content = <ImpactPage activeSlug={matchedCase.slug} />;
  } else if (isExpertiseIndex) {
    content = <ExpertisePage />;
  } else if (matchedPractice) {
    content = <ExpertisePage activeSlug={matchedPractice.slug} />;
  } else if (isDisclaimerRoute) {
    content = <LegalPage type="disclaimer" />;
  } else if (isPrivacyRoute) {
    content = <LegalPage type="privacy" />;
  }

  return (
    <MotionConfig reducedMotion={isExport ? 'always' : 'user'}>
      {content}
    </MotionConfig>
  );
}

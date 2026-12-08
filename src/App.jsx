import React, { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Home from './pages/Home';
import ExpertisePage from './pages/ExpertisePage';
import LegalPage from './pages/LegalPage';
import DesignProposal from './pages/DesignProposal';
import { getPracticeBySlug } from './data/services';
import { usePathname } from './utils/router';

export default function App() {
  const pathname = usePathname();
  const params =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const isProposalRoute =
    pathname === '/design-proposal' || params?.get('route') === 'design-proposal';
  const isExport = params?.get('export') === 'true';

  const isDisclaimerRoute = pathname === '/disclaimer';
  const isPrivacyRoute = pathname === '/privacy-policy';
  const isExpertiseIndex = pathname === '/expertise';
  const expertiseMatch = pathname.match(/^\/expertise\/([^/]+)$/);
  const expertiseSlug = expertiseMatch ? expertiseMatch[1] : null;
  const matchedPractice = expertiseSlug ? getPracticeBySlug(expertiseSlug) : null;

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
    if (isProposalRoute) return;
    if (isDisclaimerRoute) {
      document.title = 'Legal Disclaimer | VLegal by Vishal Tinani';
    } else if (isPrivacyRoute) {
      document.title = 'Privacy Policy | VLegal by Vishal Tinani';
    } else if (matchedPractice) {
      document.title = `${matchedPractice.title} | Our Expertise | VLegal by Vishal Tinani`;
    } else if (isExpertiseIndex || expertiseSlug) {
      document.title = 'Our Expertise | VLegal by Vishal Tinani';
    } else {
      document.title = 'VLegal by Vishal Tinani | UAE Legal Consultants';
    }
  }, [
    isProposalRoute,
    isDisclaimerRoute,
    isPrivacyRoute,
    isExpertiseIndex,
    expertiseSlug,
    matchedPractice,
  ]);

  let content = <Home />;
  if (isProposalRoute) {
    content = <DesignProposal />;
  } else if (isDisclaimerRoute) {
    content = <LegalPage type="disclaimer" />;
  } else if (isPrivacyRoute) {
    content = <LegalPage type="privacy" />;
  } else if (isExpertiseIndex || expertiseSlug) {
    content = <ExpertisePage activeSlug={matchedPractice ? matchedPractice.slug : null} />;
  }

  return (
    <MotionConfig reducedMotion={isExport ? 'always' : 'user'}>
      {content}
    </MotionConfig>
  );
}

import React, { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Home from './pages/Home';
import DesignProposal from './pages/DesignProposal';

export default function App() {
  const pathname =
    typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') : '';
  const params =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const isProposalRoute =
    pathname === '/design-proposal' || params?.get('route') === 'design-proposal';
  const isExport = params?.get('export') === 'true';

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (isExport) {
      document.body.classList.add('is-export');
    } else {
      document.body.classList.remove('is-export');
    }
  }, [isExport]);

  return (
    <MotionConfig reducedMotion={isExport ? 'always' : 'user'}>
      {isProposalRoute ? <DesignProposal /> : <Home />}
    </MotionConfig>
  );
}

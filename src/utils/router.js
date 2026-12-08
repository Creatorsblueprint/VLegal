import { useEffect, useState } from 'react';

const NAV_EVENT = 'vlegal:navigate';
export const ANCHOR_ARRIVE_EVENT = 'vlegal:anchor-arrive';

function emitAnchorArrive(id) {
  if (typeof window === 'undefined' || !id) return;
  window.dispatchEvent(new CustomEvent(ANCHOR_ARRIVE_EVENT, { detail: { id } }));
}

export function notifyAnchorArrival(id) {
  if (typeof document === 'undefined' || !id) return;
  const target = document.getElementById(id);
  if (!target) return;

  let fired = false;
  let observer = null;
  let fallbackTimer = null;

  const trigger = () => {
    if (fired) return;
    fired = true;
    if (observer) observer.disconnect();
    if (fallbackTimer) clearTimeout(fallbackTimer);
    emitAnchorArrive(id);
  };

  // Immediate trigger if target is already well within the viewport
  const rect = target.getBoundingClientRect();
  const vh = window.innerHeight || 900;
  if (rect.top >= -40 && rect.top <= vh * 0.78) {
    setTimeout(trigger, 90);
    return;
  }

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          // Small settle beat after entering viewport so eye registers the sweep cleanly
          setTimeout(trigger, 140);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(target);
  }

  fallbackTimer = setTimeout(trigger, 680);
}

function scrollToElement(id) {
  if (!id || typeof document === 'undefined') return;
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
    notifyAnchorArrival(id);
  }
}

export function navigate(to, event) {
  if (typeof window === 'undefined' || !to) return;

  // Allow modified clicks (Ctrl/Cmd/Shift/Middle click) to open in new tab cleanly
  if (
    event &&
    (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button === 1)
  ) {
    return;
  }

  if (to.startsWith('#')) {
    if (event) event.preventDefault();
    const id = to.slice(1);
    if (!id || id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const existingEl = typeof document !== 'undefined' ? document.getElementById(id) : null;
    if (existingEl) {
      existingEl.scrollIntoView({ behavior: 'smooth' });
      notifyAnchorArrival(id);
      return;
    }
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (currentPath !== '/') {
      window.history.pushState({}, '', `/#${id}`);
      window.dispatchEvent(new CustomEvent(NAV_EVENT));
      setTimeout(() => scrollToElement(id), 90);
    }
    return;
  }

  if (to.startsWith('/')) {
    if (event) event.preventDefault();
    const [rawPath, hashPart] = to.split('#');
    const cleanTarget = (rawPath || '/').replace(/\/+$/, '') || '/';
    const fullTarget = hashPart ? `${cleanTarget === '/' ? '' : cleanTarget}/#${hashPart}` : cleanTarget;
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';

    if (currentPath !== cleanTarget || hashPart) {
      window.history.pushState({}, '', fullTarget || '/');
      window.dispatchEvent(new CustomEvent(NAV_EVENT));
    }

    if (hashPart) {
      setTimeout(() => scrollToElement(hashPart), currentPath === cleanTarget ? 20 : 110);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }
}

export function usePathname() {
  const getPath = () =>
    typeof window !== 'undefined'
      ? window.location.pathname.replace(/\/+$/, '') || '/'
      : '/';

  const [pathname, setPathname] = useState(getPath);

  useEffect(() => {
    const sync = () => setPathname(getPath());
    window.addEventListener('popstate', sync);
    window.addEventListener(NAV_EVENT, sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener(NAV_EVENT, sync);
    };
  }, []);

  return pathname;
}

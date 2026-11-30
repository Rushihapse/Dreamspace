import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return undefined;
    }

    const targetId = decodeURIComponent(hash.slice(1));
    const scrollToTarget = () => {
      const target = document.getElementById(targetId);
      if (!target) return false;
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
      return true;
    };

    const observer = new MutationObserver(() => {
      scrollToTarget();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    const animationFrame = window.requestAnimationFrame(() => window.requestAnimationFrame(scrollToTarget));
    const retries = [0, 120, 400, 900, 1600].map((delay) => window.setTimeout(scrollToTarget, delay));
    const observerTimeout = window.setTimeout(() => observer.disconnect(), 2000);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(animationFrame);
      retries.forEach((timeout) => window.clearTimeout(timeout));
      window.clearTimeout(observerTimeout);
    };
  }, [pathname, hash]);

  return null;
}

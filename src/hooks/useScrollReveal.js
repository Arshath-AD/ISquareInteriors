import { useEffect } from 'react';

/**
 * Lightweight scroll-reveal hook.
 * Adds `.revealed` class to elements with `.reveal` when they enter the viewport.
 */
export function useScrollReveal(refreshKey = '') {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    if (typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    els.forEach((el) => {
      if (!el.classList.contains('revealed')) {
        observer.observe(el);
      }
    });
    return () => observer.disconnect();
  }, [refreshKey]);
}

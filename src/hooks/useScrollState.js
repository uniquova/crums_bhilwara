import { useEffect, useState } from 'react';

const SPY_IDS = ['home', 'story', 'menu', 'gallery', 'visit', 'contact'];

export function useScrollState() {
  const [scrollState, setScrollState] = useState({
    progress: 0,
    scrolled: false,
    showToTop: false,
    heroOffset: 0,
  });
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ticking = false;

    const updateScroll = () => {
      const docEl = document.documentElement;
      const y = window.scrollY || 0;
      const max = docEl.scrollHeight - docEl.clientHeight;
      const progress = max > 0 ? Number((y / max).toFixed(4)) : 0;
      const heroOffset = !reduced ? Number(Math.min(y * 0.09, 90).toFixed(1)) : 0;

      setScrollState({
        progress,
        scrolled: y > 10,
        showToTop: y > 700,
        heroOffset,
      });
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    SPY_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });

    return () => spy.disconnect();
  }, []);

  return { ...scrollState, activeId };
}

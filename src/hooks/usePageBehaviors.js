import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Behaviours every page shares (ported from the old js/main.js):
 * scroll-to-top / hash scrolling on navigation, scroll-reveal animations,
 * FAQ accordions, and smooth in-page anchor links.
 */
export function usePageBehaviors() {
  const { pathname, hash } = useLocation();

  // Scroll to top on page change, or to the #hash target if there is one
  useEffect(() => {
    if (hash) {
      let active = true;
      document.fonts.ready.then(() => {
        if (!active) return;
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        target?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
      });
      return () => { active = false; };
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  // Scroll-reveal animations for .scroll-animate elements (honours data-delay)
  useEffect(() => {
    const timers = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = parseInt(entry.target.dataset.delay || 0, 10);
          timers.push(setTimeout(() => entry.target.classList.add('visible'), delay));
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '0px' },
    );
    document.querySelectorAll('.scroll-animate:not(.visible)').forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [pathname]);

  // FAQ accordion + smooth scrolling for same-page "#id" links (event delegation)
  useEffect(() => {
    const onClick = (e) => {
      const question = e.target.closest('.faq-question');
      if (question) {
        const item = question.closest('.faq-item');
        const wasOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach((f) => f.classList.remove('open'));
        if (!wasOpen) item.classList.add('open');
        return;
      }
      const anchor = e.target.closest('a[href^="#"]');
      if (anchor) {
        const id = anchor.getAttribute('href');
        if (id === '#') return;
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
        }
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}

import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Page-scoped scroll reveals, FAQ accordions and same-document anchor links.
 * The router restores scroll after the destination content mounts.
 */
export function usePageBehaviors() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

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
      if (!anchor || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey ||
          anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
      const hash = anchor.hash;
      if (hash && document.getElementById(anchor.hash.slice(1))) {
        e.preventDefault();
        navigate({ pathname, search: window.location.search, hash }, { replace: hash === window.location.hash });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [pathname, navigate]);
}

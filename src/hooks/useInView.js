import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook to detect when an element enters the viewport (one-shot).
 * @param {Object} options - IntersectionObserver options
 * @returns {[React.RefObject, boolean]} - Ref to attach and boolean isVisible
 */
export function useInView(options = {}) {
  const { threshold = 0.15, rootMargin = '0px 0px -40px 0px', root } = options;
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(
    () =>
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );

  useEffect(() => {
    if (isInView) return;

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(node);
        }
      },
      { threshold, rootMargin, root }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [isInView, threshold, rootMargin, root]);

  return [ref, isInView];
}

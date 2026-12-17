import React from 'react';
import { useInView } from '../hooks/useInView';

/**
 * Reveal wrapper component for scroll-triggered fade-in and slide-up.
 * Animates only opacity and transform (translateY 32px), duration ~700ms.
 */
export default function Reveal({
  children,
  delay = 0,
  className = '',
  as: Component = 'div',
  threshold = 0.15,
  ...props
}) {
  const [ref, isInView] = useInView({ threshold });

  return (
    <Component
      ref={ref}
      style={{
        transitionProperty: 'opacity, transform',
        transitionDuration: '700ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: `${delay}ms`,
      }}
      className={`${className} ${
        isInView
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8 motion-reduce:opacity-100 motion-reduce:translate-y-0'
      }`}
      {...props}
    >
      {children}
    </Component>
  );
}

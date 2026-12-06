import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { prefersReducedMotion } from '../hooks/useReducedMotion';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  variant?: 'up' | 'fade' | 'scale' | 'left' | 'right';
  className?: string;
}

export default function Reveal({ children, delay = 0, variant = 'up', className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const variantClass = variant === 'up' ? '' : ` reveal--${variant}`;
  const visibleClass = visible ? ' reveal--in' : '';
  const extraClass = className ? ` ${className}` : '';
  const style = { '--reveal-delay': `${delay}ms` } as CSSProperties;

  return (
    <div ref={ref} className={`reveal${variantClass}${visibleClass}${extraClass}`} style={style}>
      {children}
    </div>
  );
}

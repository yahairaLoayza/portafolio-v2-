import { useEffect } from 'react';
import type { RefObject } from 'react';
import { prefersReducedMotion } from './useReducedMotion';

export function useScrollFill(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const viewport = window.innerHeight;
      const start = viewport * 0.7;
      const total = rect.height;
      const progress = prefersReducedMotion() ? 1 : Math.min(Math.max((start - rect.top) / total, 0), 1);
      node.style.setProperty('--fill', progress.toFixed(4));
    };

    const onScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, [ref]);
}

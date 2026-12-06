import { useRef } from 'react';
import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import { prefersReducedMotion } from '../hooks/useReducedMotion';

interface TiltProps {
  children: ReactNode;
  className?: string;
  max?: number;
  style?: CSSProperties;
}

export default function Tilt({ children, className = '', max = 6, style }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node || event.pointerType === 'touch') return;

    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    node.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
    node.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);

    if (prefersReducedMotion()) return;

    node.style.setProperty('--rx', `${((0.5 - y) * max).toFixed(2)}deg`);
    node.style.setProperty('--ry', `${((x - 0.5) * max).toFixed(2)}deg`);
  };

  const handleLeave = () => {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty('--rx', '0deg');
    node.style.setProperty('--ry', '0deg');
  };

  return (
    <div
      ref={ref}
      className={`tilt spot ${className}`.trim()}
      style={style}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </div>
  );
}

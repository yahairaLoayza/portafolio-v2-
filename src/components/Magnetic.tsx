import { useRef } from 'react';
import type { PointerEvent, ReactNode } from 'react';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import './Effects.css';

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export default function Magnetic({ children, strength = 0.22, className = '' }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node || event.pointerType === 'touch' || prefersReducedMotion()) return;

    const rect = node.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    node.style.transform = `translate3d(${(dx * strength).toFixed(1)}px, ${(dy * strength).toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    const node = ref.current;
    if (node) node.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <div
      ref={ref}
      className={`magnetic ${className}`.trim()}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </div>
  );
}

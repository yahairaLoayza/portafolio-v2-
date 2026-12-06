import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { useLocation } from 'react-router-dom';
import { navItems } from '../data/portfolio';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import './PageTransition.css';

const extraTitles: Record<string, string> = {
  '/proyectos/caso-estudio': 'Ruta de aprendizaje',
};

function titleFor(path: string): string {
  return extraTitles[path] ?? navItems.find((item) => item.path === path)?.label ?? '';
}

const bars = [0, 1, 2, 3];

export default function PageTransition() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);
  const [run, setRun] = useState<{ id: number; title: string } | null>(null);

  useLayoutEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (prefersReducedMotion()) return;

    setRun({ id: Date.now(), title: titleFor(pathname) });
    const timer = window.setTimeout(() => setRun(null), 1250);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  if (!run) return null;

  return (
    <div className="ptrans" key={run.id} aria-hidden="true">
      {bars.map((index) => (
        <span className="ptrans__bar" key={index} style={{ '--i': index } as CSSProperties} />
      ))}
      <p className="ptrans__title">
        <span>{run.title}</span>
      </p>
    </div>
  );
}
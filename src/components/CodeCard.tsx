import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './CodeCard.css';

type Segment = [string, string];

const lines: Segment[][] = [
  [['const', 'kw'], [' yahaira ', 'id'], ['= {', 'pn']],
  [['  rol', 'pr'], [': ', 'pn'], ['"Ingeniera de Sistemas"', 'st'], [',', 'pn']],
  [['  servicios', 'pr'], [': [', 'pn']],
  [['    "UX/UI"', 'st'], [',', 'pn']],
  [['    "Desarrollo web"', 'st'], [',', 'pn']],
  [['    "Odoo y sistemas ERP"', 'st'], [',', 'pn']],
  [['    "Automatización e IA"', 'st'], [',', 'pn']],
  [['    "QA testing"', 'st'], [',', 'pn']],
  [['  ],', 'pn']],
  [['  siempre', 'pr'], [': [', 'pn'], ['"entender"', 'st'], [', ', 'pn'], ['"probar"', 'st'], [', ', 'pn'], ['"validar"', 'st'], [', ', 'pn'], ['"entregar"', 'st'], ['],', 'pn']],
  [['  disponible', 'pr'], [': ', 'pn'], ['true', 'kw'], [',', 'pn']],
  [['};', 'pn']],
];

const totalChars = lines.reduce((sum, line) => sum + line.reduce((inner, segment) => inner + segment[0].length, 0), 0);

export default function CodeCard() {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(reduced ? totalChars : 0);

  useEffect(() => {
    if (reduced) {
      setShown(totalChars);
      return;
    }
    const timer = window.setInterval(() => {
      setShown((current) => {
        if (current >= totalChars) {
          window.clearInterval(timer);
          return current;
        }
        return current + 2;
      });
    }, 28);
    return () => window.clearInterval(timer);
  }, [reduced]);

  let remaining = shown;

  return (
    <div className="code" role="img" aria-label="Fragmento de código que resume mis servicios: UX/UI, desarrollo web, Odoo y ERP, automatización e IA, y QA testing">
      <div className="code__bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <p>yahaira.ts</p>
      </div>
      <pre className="code__body" aria-hidden="true">
        {lines.map((line, lineIndex) => {
          const lineLength = line.reduce((sum, segment) => sum + segment[0].length, 0);
          const visible = Math.max(0, Math.min(lineLength, remaining));
          remaining -= lineLength;
          let used = 0;
          return (
            <span className="code__line" key={lineIndex}>
              <b>{lineIndex + 1}</b>
              {line.map((segment, segmentIndex) => {
                const take = Math.max(0, Math.min(segment[0].length, visible - used));
                used += segment[0].length;
                return (
                  <span key={segmentIndex} className={`tok-${segment[1]}`}>
                    {segment[0].slice(0, take)}
                  </span>
                );
              })}
              {visible > 0 && visible < lineLength && <em className="code__caret" />}
            </span>
          );
        })}
      </pre>
    </div>
  );
}

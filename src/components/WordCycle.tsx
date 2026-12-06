import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './WordCycle.css';

const words = ['Entiendo', 'Pruebo', 'Valido', 'Entrego'];

export default function WordCycle() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % words.length), 1900);
    return () => window.clearInterval(timer);
  }, [reduced]);

  if (reduced) {
    return <p className="wordcycle wordcycle--static">{words.join(' · ')}</p>;
  }

  return (
    <div className="wordcycle" role="img" aria-label={words.join(', ')}>
      <span className="wordcycle__word" key={words[index]} aria-hidden="true">
        {words[index]}
      </span>
      <span className="wordcycle__steps" aria-hidden="true">
        {words.map((word, position) => (
          <i key={word} className={position === index ? 'is-on' : undefined} />
        ))}
      </span>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Bug, RotateCcw } from 'lucide-react';
import './BugHunt.css';

interface BugItem {
  id: number;
  x: number;
  y: number;
}

type Phase = 'idle' | 'playing' | 'done';

const DURATION = 20;
const LIFETIME = 1500;

function verdict(score: number, escaped: number): string {
  if (score >= 18 && escaped <= 3) return 'Nivel QA experta: casi ningún bug llega a producción.';
  if (score >= 10) return 'Buen ojo. Así reviso cada entrega antes de dársela al usuario.';
  return 'Cada bug cuenta. En la próxima ronda atrapas más.';
}

export default function BugHunt() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [bugs, setBugs] = useState<BugItem[]>([]);
  const [score, setScore] = useState(0);
  const [escaped, setEscaped] = useState(0);
  const [left, setLeft] = useState(DURATION);
  const [best, setBest] = useState(0);
  const alive = useRef<Set<number>>(new Set());
  const counter = useRef(0);

  useEffect(() => {
    try {
      const stored = Number(window.localStorage.getItem('bughunt-best'));
      if (stored > 0) setBest(stored);
    } catch {
      setBest(0);
    }
  }, []);

  useEffect(() => {
    if (phase !== 'playing') return;

    const start = Date.now();
    const end = start + DURATION * 1000;
    let nextSpawn = start + 300;

    const spawn = () => {
      counter.current += 1;
      const id = counter.current;
      alive.current.add(id);
      setBugs((current) => [...current, { id, x: 7 + Math.random() * 84, y: 10 + Math.random() * 74 }]);
      window.setTimeout(() => {
        if (alive.current.has(id)) {
          alive.current.delete(id);
          setEscaped((value) => value + 1);
          setBugs((current) => current.filter((item) => item.id !== id));
        }
      }, LIFETIME);
    };

    const tick = window.setInterval(() => {
      const now = Date.now();
      setLeft(Math.max(0, Math.ceil((end - now) / 1000)));
      if (now >= end) {
        window.clearInterval(tick);
        alive.current.clear();
        setBugs([]);
        setPhase('done');
        return;
      }
      if (now >= nextSpawn) {
        spawn();
        const elapsed = (now - start) / 1000;
        nextSpawn = now + Math.max(380, 820 - elapsed * 20);
      }
    }, 100);

    return () => window.clearInterval(tick);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'done') return;
    setBest((previous) => {
      const next = Math.max(previous, score);
      try {
        window.localStorage.setItem('bughunt-best', String(next));
      } catch {
        return next;
      }
      return next;
    });
  }, [phase, score]);

  const begin = () => {
    alive.current.clear();
    setBugs([]);
    setScore(0);
    setEscaped(0);
    setLeft(DURATION);
    setPhase('playing');
  };

  const squash = (id: number) => {
    if (!alive.current.has(id)) return;
    alive.current.delete(id);
    setScore((value) => value + 1);
    setBugs((current) => current.filter((item) => item.id !== id));
  };

  return (
    <div className="bughunt">
      <div className="bughunt__hud" aria-live="polite">
        <p>
          <strong>{score}</strong> atrapados
        </p>
        <p>
          <strong>{escaped}</strong> escaparon
        </p>
        <p>
          <strong>{left}</strong> s
        </p>
        <p>
          Récord <strong>{best}</strong>
        </p>
      </div>

      <div className={`bughunt__arena${phase === 'playing' ? ' is-playing' : ''}`}>
        {phase === 'playing' &&
          bugs.map((item) => (
            <button
              key={item.id}
              type="button"
              className="bughunt__bug"
              style={{ left: `${item.x}%`, top: `${item.y}%` } as CSSProperties}
              onClick={() => squash(item.id)}
              aria-label="Atrapar bug"
            >
              <Bug size={26} strokeWidth={2} />
            </button>
          ))}

        {phase !== 'playing' && (
          <div className="bughunt__panel">
            {phase === 'idle' ? (
              <>
                <h3>Caza de bugs</h3>
                <p>
                  Un minuto de QA en formato juego: atrapa los bugs antes de que lleguen a producción. Tienes {DURATION}{' '}
                  segundos.
                </p>
              </>
            ) : (
              <>
                <h3>
                  {score} {score === 1 ? 'bug atrapado' : 'bugs atrapados'}
                </h3>
                <p>{verdict(score, escaped)}</p>
              </>
            )}
            <button type="button" className="btn btn--primary" onClick={begin}>
              {phase === 'idle' ? 'Empezar' : 'Jugar otra vez'}
              {phase === 'idle' ? null : <RotateCcw size={18} />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

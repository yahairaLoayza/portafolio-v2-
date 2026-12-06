import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import './RouteMap.css';

const stops = ['Diseño UX/UI', 'Desarrollo web', 'Calidad (QA)', 'Implementaciones Odoo', 'Automatización e IA', 'Odoo a medida'];
const shortStops = ['UX/UI', 'Web', 'QA', 'Implementación', 'Automatización', 'Odoo a medida'];

interface Point {
  x: number;
  y: number;
}

export default function RouteMap() {
  const pathRef = useRef<SVGPathElement>(null);
  const [points, setPoints] = useState<Point[]>([]);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    const next = stops.map((_, index) => {
      const point = path.getPointAtLength((length * (index + 0.5)) / stops.length);
      return { x: point.x, y: point.y };
    });
    setPoints(next);
  }, []);

  return (
    <div className="routemap">
      <svg viewBox="0 0 640 300" role="img" aria-label="Mapa de mi ruta: diseño UX/UI, desarrollo web, calidad, implementaciones Odoo, automatización e IA, y Odoo a medida">
        <path
          ref={pathRef}
          className="routemap__path"
          pathLength={1}
          d="M24 250 C 90 270, 120 110, 200 150 S 300 270, 360 180 S 470 30, 530 110 S 600 200, 620 60"
        />
        {points.map((point, index) => {
          const above = index % 2 === 0;
          return (
            <g
              key={stops[index]}
              className="routemap__stop"
              style={{ '--i': index } as CSSProperties}
              transform={`translate(${point.x} ${point.y})`}
            >
              <circle className="routemap__halo" r="16" />
              <circle className="routemap__dot" r="9" />
              <text className="routemap__num" y="4" textAnchor="middle">
                {index + 1}
              </text>
              <text className="routemap__label" y={above ? -28 : 42} textAnchor="middle">
                {shortStops[index]}
              </text>
            </g>
          );
        })}
      </svg>

      <ol className="routemap__legend">
        {stops.map((stop) => (
          <li key={stop}>{stop}</li>
        ))}
      </ol>
    </div>
  );
}

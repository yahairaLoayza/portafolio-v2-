import type { CSSProperties } from 'react';
import './FlowIllustration.css';

const steps = ['Documento', 'Lectura automática', 'Registro en ERP', 'Revisión del usuario'];

export default function FlowIllustration() {
  return (
    <div className="flow" data-tone="dark">
      <svg
        viewBox="0 0 880 230"
        role="img"
        aria-label="Diagrama ilustrativo con datos ficticios: documento, lectura automática, registro en ERP y revisión del usuario"
      >
        <rect className="flow-node" x="20" y="24" width="160" height="140" rx="22" />
        <rect className="flow-node" x="250" y="24" width="160" height="140" rx="22" />
        <rect className="flow-node" x="480" y="24" width="160" height="140" rx="22" />
        <rect className="flow-node" x="710" y="24" width="160" height="140" rx="22" />

        <rect className="flow-sheet" x="60" y="42" width="80" height="104" rx="8" />
        <rect className="flow-sheet-head" x="72" y="56" width="38" height="8" rx="4" />
        <rect className="flow-line-dark" x="72" y="76" width="56" height="6" rx="3" />
        <rect className="flow-line-dark" x="72" y="90" width="46" height="6" rx="3" />
        <rect className="flow-line-dark" x="72" y="104" width="56" height="6" rx="3" />
        <rect className="flow-line-dark" x="72" y="118" width="34" height="6" rx="3" />

        <rect className="flow-frame" x="268" y="44" width="124" height="100" rx="10" />
        <rect className="flow-line-soft" x="284" y="62" width="92" height="7" rx="3.5" />
        <rect className="flow-line-soft" x="284" y="80" width="72" height="7" rx="3.5" />
        <rect className="flow-line-soft" x="284" y="98" width="92" height="7" rx="3.5" />
        <rect className="flow-line-soft" x="284" y="116" width="58" height="7" rx="3.5" />
        <rect className="flow-scan" x="272" y="50" width="116" height="12" rx="6" />

        <rect className="flow-head" x="506" y="46" width="108" height="16" rx="5" />
        <rect className="flow-row" style={{ '--i': 0 } as CSSProperties} x="506" y="70" width="108" height="14" rx="5" />
        <rect className="flow-row" style={{ '--i': 1 } as CSSProperties} x="506" y="90" width="108" height="14" rx="5" />
        <rect className="flow-row" style={{ '--i': 2 } as CSSProperties} x="506" y="110" width="108" height="14" rx="5" />
        <rect className="flow-row" style={{ '--i': 3 } as CSSProperties} x="506" y="130" width="108" height="14" rx="5" />

        <circle className="flow-ok" cx="790" cy="80" r="28" />
        <path className="flow-check" d="M776 80 l10 10 l18 -20" />
        <rect className="flow-badge" x="748" y="122" width="84" height="24" rx="12" />
        <text className="flow-badge-text" x="790" y="139" textAnchor="middle">
          Borrador
        </text>

        <path className="flow-link" d="M188 94 H238" />
        <polygon className="flow-arrow" points="236,88 246,94 236,100" />
        <path className="flow-link" d="M418 94 H468" />
        <polygon className="flow-arrow" points="466,88 476,94 466,100" />
        <path className="flow-link" d="M648 94 H698" />
        <polygon className="flow-arrow" points="696,88 706,94 696,100" />

        <circle className="flow-dot flow-dot--1" cx="188" cy="94" r="5" />
        <circle className="flow-dot flow-dot--2" cx="418" cy="94" r="5" />
        <circle className="flow-dot flow-dot--3" cx="648" cy="94" r="5" />

        <text className="flow-label" x="100" y="198" textAnchor="middle">
          {steps[0]}
        </text>
        <text className="flow-label" x="330" y="198" textAnchor="middle">
          {steps[1]}
        </text>
        <text className="flow-label" x="560" y="198" textAnchor="middle">
          {steps[2]}
        </text>
        <text className="flow-label" x="790" y="198" textAnchor="middle">
          {steps[3]}
        </text>
      </svg>

      <ol className="flow__steps">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}

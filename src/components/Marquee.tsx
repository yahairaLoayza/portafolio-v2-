import './Effects.css';

interface MarqueeProps {
  items: string[];
  variant?: 'serif' | 'outline';
}

export default function Marquee({ items, variant = 'serif' }: MarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div className={`marquee marquee--${variant}`} aria-hidden="true">
      <div className="marquee__track">
        {doubled.map((item, index) => (
          <span className="marquee__item" key={`${item}-${index}`}>
            {item}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}

import './Stage.css';

export function LiveBadge({ label = 'En curso' }: { label?: string }) {
  return (
    <span className="live-badge">
      <i aria-hidden="true" />
      {label}
    </span>
  );
}
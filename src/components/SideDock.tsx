import { NavLink } from 'react-router-dom';
import { navItems } from '../data/portfolio';
import './SideDock.css';

export default function SideDock() {
  return (
    <aside className="side-dock" data-tone="dark" aria-label="Navegación rápida">
      <span className="side-dock__progress" aria-hidden="true" />

      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className="side-dock__item"
            aria-label={item.label}
          >
            <Icon size={20} strokeWidth={1.7} />
            <span className="side-dock__label" aria-hidden="true">
              {item.label}
            </span>
          </NavLink>
        );
      })}
    </aside>
  );
}

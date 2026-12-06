import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { links, navItems, personalInfo } from '../data/portfolio';
import './Header.css';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="site-header__progress" aria-hidden="true" />

      <div className="site-header__bar" data-tone="dark">
        <Link to="/" className="brand" aria-label={`${personalInfo.fullName}, ir al inicio`}>
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__name">{personalInfo.fullName}</span>
        </Link>

        <nav className="site-nav" aria-label="Principal">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <a
          className="btn btn--primary site-header__cv"
          href={links.cv}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver CV
          <ArrowUpRight size={18} />
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div id="menu-movil" className={`mobile-menu${open ? ' is-open' : ''}`} data-tone="dark">
        <nav aria-label="Menú móvil">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                style={{ '--i': index } as CSSProperties}
              >
                <span>{item.label}</span>
                <Icon size={22} strokeWidth={1.6} />
              </NavLink>
            );
          })}
        </nav>

        <div className="mobile-menu__foot">
          <a href={links.email}>{personalInfo.email}</a>
          <a href={links.cv} target="_blank" rel="noopener noreferrer">
            Ver CV
          </a>
        </div>
      </div>
    </header>
  );
}

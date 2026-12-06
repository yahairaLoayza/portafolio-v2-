import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import ContactBar from './ContactBar';
import CursorGlow from './CursorGlow';
import PageTransition from './PageTransition';
import { usePageProgress } from '../hooks/usePageProgress';
import './Layout.css';

export default function Layout() {
  const { pathname } = useLocation();
  usePageProgress();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="layout">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <CursorGlow />
      <PageTransition />
      <Header />
      <main id="contenido" className="layout__main" key={pathname}>
        <Outlet />
      </main>
      <ContactBar />
    </div>
  );
}

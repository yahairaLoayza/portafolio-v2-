import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import Reveal from './Reveal';
import Magnetic from './Magnetic';
import Marquee from './Marquee';
import ContactOrbit from './ContactOrbit';
import { links, personalInfo, whatsappLink } from '../data/portfolio';
import './ContactBar.css';

const tickerWords = ['Hablemos', 'Conectemos', 'Creemos juntos'];

export default function ContactBar() {
  const { pathname } = useLocation();
  const compact = pathname === '/contacto';

  return (
    <footer className="contact-bar section--lift" data-tone="dark">
      {!compact && (
        <>
          <div className="contact-bar__ticker">
            <Marquee variant="outline" items={tickerWords} />
          </div>

          <div className="container contact-bar__hero">
            <div className="contact-bar__copy">
              <Reveal>
                <h2>¿Tienes una idea, un proceso o un sistema por mejorar?</h2>
              </Reveal>
              <Reveal delay={100}>
                <p>Cuéntamelo y lo convertimos en algo que funcione, que se vea bien y que se pruebe antes de entregarse.</p>
              </Reveal>
              <Reveal delay={200}>
                <Magnetic>
                  <Link className="btn btn--primary contact-bar__btn" to="/contacto">
                    Hablemos
                    <ArrowUpRight size={20} />
                  </Link>
                </Magnetic>
              </Reveal>
            </div>

            <Reveal variant="scale">
              <ContactOrbit />
            </Reveal>
          </div>
        </>
      )}

      <div className="container">
        <div className="contact-bar__grid">
          <div className="contact-bar__id">
            <p className="contact-bar__name">{personalInfo.fullName}</p>
            <p>{personalInfo.role}</p>
            <p>{personalInfo.location}</p>
          </div>

          <ul className="contact-bar__links">
            <li>
              <a href={links.email}>
                <span className="contact-bar__icon">
                  <Mail size={17} />
                </span>
                {personalInfo.email}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <span className="contact-bar__icon">
                  <img src="/logos/whatsapp.webp" alt="" />
                </span>
                WhatsApp
              </a>
            </li>
            <li>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
                <span className="contact-bar__icon">
                  <img src="/logos/link.webp" alt="" />
                </span>
                LinkedIn
              </a>
            </li>
            <li>
              <a href={links.github} target="_blank" rel="noopener noreferrer">
                <span className="contact-bar__icon">
                  <img src="/logos/github.webp" alt="" />
                </span>
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <p className="contact-bar__legal">
          © {new Date().getFullYear()} {personalInfo.fullName}
        </p>
      </div>
    </footer>
  );
}

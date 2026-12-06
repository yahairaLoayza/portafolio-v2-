import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, MapPin, Quote } from 'lucide-react';
import Reveal from '../../components/Reveal';
import Tilt from '../../components/Tilt';
import { useScrollFill } from '../../hooks/useScrollFill';
import { useSeo } from '../../hooks/useSeo';
import { currentJob, personalInfo, strengths, timeline, workPrinciples } from '../../data/portfolio';
import './Perfil.css';

function Hero() {
  return (
    <section className="about-hero" data-tone="dark" aria-labelledby="titulo-perfil">
      <div className="about-hero__glow" aria-hidden="true" />
      <div className="container about-hero__grid">
        <div className="about-hero__copy">
          <h1 id="titulo-perfil">
            <span className="about-hero__line">
              <span>Sobre mí</span>
            </span>
          </h1>
          <p className="about-hero__lead">
            Soy Yahaira Aimet Loayza Villalobos, ingeniera de sistemas y analista de procesos. Antes de escribir una línea de código, me gusta entender
            cómo trabaja un área y qué le quita tiempo.
          </p>
          <p className="about-hero__text">
            Mi formación es en Ingeniería de Sistemas e Informática, complementada con un curso de QA testing. Sigo
            profundizando en Python, arquitectura de Odoo, bases de datos y automatización.
          </p>
          <blockquote className="about-hero__quote">
            <Quote size={28} fill="currentColor" strokeWidth={0} />
            <p>No solo escribo código, creo soluciones que conectan con las personas.</p>
          </blockquote>
        </div>

        <div className="about-hero__portrait">
          <span className="about-hero__ring about-hero__ring--one" aria-hidden="true" />
          <span className="about-hero__ring about-hero__ring--two" aria-hidden="true" />
          <div className="about-hero__circle">
            <img src="/yahi.jpeg" alt="Retrato de Yahaira Loayza" width={900} height={1200} />
          </div>
          <p className="about-hero__place">
            <MapPin size={16} fill="currentColor" />
            {personalInfo.location}
          </p>
        </div>
      </div>
    </section>
  );
}

function Principles() {
  return (
    <section className="principles section section--lift" data-tone="light" aria-labelledby="titulo-forma">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <h2 id="titulo-forma">Cómo trabajo</h2>
          </Reveal>
          <Reveal delay={100}>
            <p>Las reglas que sigo en cada proyecto para entregar soluciones que se puedan usar con confianza.</p>
          </Reveal>
        </div>

        <div className="principles__grid">
          {workPrinciples.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <Tilt className="principle" max={4}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Strengths() {
  return (
    <section className="strengths section section--lift" data-tone="latte" aria-labelledby="titulo-fortalezas">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <h2 id="titulo-fortalezas">Lo que me define como profesional</h2>
          </Reveal>
        </div>

        <ul className="strengths__grid">
          {strengths.map((item, index) => {
            const Icon = item.icon;
            return (
              <li key={item.title} className={`strengths__cell strengths__cell--${index + 1}`}>
                <Reveal delay={index * 80}>
                  <Tilt className="strength" max={4}>
                    <span className="strength__icon">
                      <Icon size={26} strokeWidth={1.6} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </Tilt>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Trajectory() {
  const lineRef = useRef<HTMLOListElement>(null);
  const [expanded, setExpanded] = useState(false);
  useScrollFill(lineRef);

  return (
    <section className="trajectory section section--lift" data-tone="dark" aria-labelledby="titulo-trayectoria">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <h2 id="titulo-trayectoria">Mi trayectoria</h2>
          </Reveal>
        </div>

        <ol className="timeline" ref={lineRef}>
          {timeline.map((item, index) => (
            <li className={`timeline__item${item.current ? ' is-current' : ''}`} key={item.id}>
              <span className="timeline__dot" aria-hidden="true" />
              <Reveal delay={index * 60}>
                <div className="timeline__body">
                  <p className="timeline__period">{item.period}</p>
                  <h3>{item.title}</h3>
                  {item.org && <p className="timeline__org">{item.org}</p>}
                  <p className="timeline__text">{item.text}</p>

                  {item.current && (
                    <>
                      <button
                        type="button"
                        className="timeline__toggle"
                        aria-expanded={expanded}
                        aria-controls="detalle-pgm"
                        onClick={() => setExpanded((value) => !value)}
                      >
                        {expanded ? 'Ocultar responsabilidades' : 'Ver responsabilidades'}
                        <ChevronDown size={18} />
                      </button>

                      <div id="detalle-pgm" className={`timeline__more${expanded ? ' is-open' : ''}`}>
                        <div className="timeline__more-inner">
                          <ul className="duties">
                            {currentJob.activities.map((activity) => (
                              <li key={activity.title}>
                                <strong>{activity.title}</strong>
                                <span>{activity.text}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="timeline__clients">{currentJob.clients}</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal>
          <div className="trajectory__cta">
            <p>Mi ruta de aprendizaje cuenta cómo pasé del diseño a los sistemas y la automatización.</p>
            <Link className="btn btn--primary" to="/proyectos/caso-estudio">
              Ver mi ruta
              <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Perfil() {
  useSeo(
    'Sobre mí | Yahaira Loayza, Ingeniera de Sistemas e Informática',
    'Conoce a Yahaira Aimet Loayza Villalobos (Yahaira Loayza): Ingeniera de Sistemas e Informática con experiencia en Odoo ERP, automatización de procesos, desarrollo web, diseño UX/UI y QA testing.',
    '/perfil',
  );

  return (
    <>
      <Hero />
      <Principles />
      <Strengths />
      <Trajectory />
    </>
  );
}

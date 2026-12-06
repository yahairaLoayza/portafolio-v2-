import { useRef } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Reveal from '../../components/Reveal';
import Tilt from '../../components/Tilt';
import Magnetic from '../../components/Magnetic';
import Marquee from '../../components/Marquee';
import WordCycle from '../../components/WordCycle';
import FlowIllustration from '../../components/FlowIllustration';
import { LiveBadge } from '../../components/Stage';
import { prefersReducedMotion } from '../../hooks/useReducedMotion';
import { useSeo } from '../../hooks/useSeo';
import { currentJob, focusAreas, links, marqueeTools, personalInfo } from '../../data/portfolio';
import { getProject, heroProjectIds } from '../../data/projects';
import type { Project } from '../../data/projects';
import './Inicio.css';

function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tiles = heroProjectIds
    .map((id) => getProject(id))
    .filter((project): project is Project => Boolean(project && project.image));

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = stageRef.current;
    if (!node || event.pointerType === 'touch' || prefersReducedMotion()) return;
    const rect = node.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    node.style.setProperty('--px', x.toFixed(3));
    node.style.setProperty('--py', y.toFixed(3));
  };

  const handleLeave = () => {
    const node = stageRef.current;
    if (!node) return;
    node.style.setProperty('--px', '0');
    node.style.setProperty('--py', '0');
  };

  return (
    <section className="hero" data-tone="dark" aria-labelledby="titulo-inicio">
      <div className="hero__glow hero__glow--a" aria-hidden="true" />
      <div className="hero__glow hero__glow--b" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__status">
            <span className="hero__pulse" aria-hidden="true" />
            {personalInfo.status}
          </p>

          <h1 id="titulo-inicio" className="hero__title">
            <span className="hero__line">
              <span>{personalInfo.firstName}</span>
            </span>
            <span className="hero__line">
              <span>{personalInfo.lastName}</span>
            </span>
          </h1>

          <p className="hero__role">{personalInfo.role}</p>
          <p className="hero__headline">{personalInfo.headline}</p>
          <p className="hero__intro">{personalInfo.intro}</p>

          <div className="hero__actions">
            <Magnetic>
              <Link className="btn btn--primary" to="/proyectos">
                Ver proyectos
                <ArrowRight size={18} />
              </Link>
            </Magnetic>
            <a className="btn btn--ghost" href={links.cv} target="_blank" rel="noopener noreferrer">
              Ver CV
              <ArrowUpRight size={18} />
            </a>
          </div>

          <ul className="hero__chips">
            {focusAreas.map((area) => (
              <li key={area} className="chip">
                {area}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__stage" ref={stageRef} onPointerMove={handleMove} onPointerLeave={handleLeave}>
          <span className="hero__ring hero__ring--one" aria-hidden="true" />
          <span className="hero__ring hero__ring--two" aria-hidden="true" />

          <div className="hero__frame">
            <img
              src="/yahaira.webp"
              alt="Yahaira Loayza, Ingeniera de Sistemas e Informática"
              width={900}
              height={1200}
              fetchPriority="high"
            />
          </div>

          {tiles.map((project, index) => (
            <Link
              key={project.id}
              to={`/proyectos?p=${project.id}`}
              className={`tile tile--${index + 1}`}
              style={{ '--delay': `${0.55 + index * 0.13}s` } as CSSProperties}
            >
              <img src={project.image} alt="" loading="lazy" />
              <span className="tile__label">{project.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Now() {
  return (
    <section className="now section section--lift" data-tone="light" aria-labelledby="titulo-ahora">
      <div className="container">
        <div className="now__head">
          <div className="section-head">
            <Reveal>
              <h2 id="titulo-ahora">Mi trabajo actual en {currentJob.company}</h2>
            </Reveal>
            <Reveal delay={100}>
              <p>{currentJob.summary}</p>
            </Reveal>
          </div>

          <Reveal variant="scale">
            <div className="now__cycle">
              <WordCycle />
              <p>Así trabajo, en cualquier proyecto.</p>
            </div>
          </Reveal>
        </div>

        <div className="now__grid">
          {currentJob.activities.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <Reveal key={activity.title} delay={index * 70}>
                <Tilt className="now__card" max={5}>
                  <span className="now__icon">
                    <Icon size={22} strokeWidth={1.7} />
                  </span>
                  <h3>{activity.title}</h3>
                  <p>{activity.text}</p>
                </Tilt>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="now__foot">
            <p>{currentJob.closing}</p>
            <Link className="btn btn--primary" to="/perfil">
              Mi trayectoria
              <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Spotlight() {
  const featured = getProject('automatizacion-odoo');
  if (!featured) return null;

  return (
    <section className="spotlight section section--lift" data-tone="dark" aria-labelledby="titulo-destacado">
      <div className="container spotlight__grid">
        <div className="spotlight__copy">
          <Reveal>
            <LiveBadge label="Trabajo actual" />
          </Reveal>
          <Reveal delay={80}>
            <h2 id="titulo-destacado">Transformación digital para varias áreas de una empresa</h2>
          </Reveal>
          <Reveal delay={160}>
            <p>
              En PGM Consultoría ayudo a que equipos de finanzas, contabilidad, legal y recursos humanos trabajen con menos
              tareas manuales y menos errores.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <Link className="btn btn--primary" to={`/proyectos?p=${featured.id}`}>
              Ver el proyecto
              <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>

        <Reveal variant="scale" className="spotlight__visual">
          <div className="glass spotlight__panel">
            <FlowIllustration />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Inicio() {
    useSeo(
    'Yahaira Loayza | Portafolio, Ingeniera de Sistemas, Odoo y UX/UI',
    'Yahaira Aimet Loayza Villalobos, Ingeniera de Sistemas e Informática en Lima, Perú. Odoo ERP, automatización, desarrollo web, diseño UX/UI y QA testing.',
    '/',
  );

  return (
    <>
      <Hero />
      <div className="tools-band" data-tone="dark">
        <Marquee items={marqueeTools} />
      </div>
      <Now />
      <Spotlight />
    </>
  );
}

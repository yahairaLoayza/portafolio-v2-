import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Bug, Check, Code2, Database, PenTool } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Reveal from '../../components/Reveal';
import Tilt from '../../components/Tilt';
import Magnetic from '../../components/Magnetic';
import Marquee from '../../components/Marquee';
import CodeCard from '../../components/CodeCard';
import { useSeo } from '../../hooks/useSeo';
import { services, toolGroups } from '../../data/portfolio';
import './Servicios.css';

const icons: Record<string, LucideIcon> = {
  database: Database,
  pen: PenTool,
  code: Code2,
  bot: Bot,
  bug: Bug,
};

const steps = [
  { title: 'Conversamos', text: 'Me cuentas la idea, el proceso o el problema y definimos qué necesitas.' },
  { title: 'Analizo y propongo', text: 'Reviso cómo funciona hoy y propongo una solución clara, con alcance definido.' },
  { title: 'Construyo y pruebo', text: 'Desarrollo la solución y la pruebo a fondo antes de mostrártela.' },
  { title: 'Entrego y acompaño', text: 'Valido contigo, documento y sigo disponible para mejoras.' },
];

export default function Servicios() {
  useSeo(
    'Servicios | Yahaira Loayza',
    'Servicios de Yahaira Loayza: Odoo y automatización de procesos, diseño UX/UI, sistemas web, IA aplicada a procesos y pruebas de calidad (QA).',
    '/servicios',
  );

  return (
    <>
      <section className="svc-hero" data-tone="dark" aria-labelledby="titulo-servicios">
        <div className="svc-hero__glow" aria-hidden="true" />
        <div className="container svc-hero__grid">
          <div className="svc-hero__copy">
            <h1 id="titulo-servicios">
              <span className="svc-hero__line">
                <span>Servicios</span>
              </span>
            </h1>
            <p>
              Trabajo donde se cruzan el proceso, el código y la interfaz, y cada entrega pasa por pruebas antes de llegar a
              ti.
            </p>
            <Magnetic>
              <Link className="btn btn--primary" to="/contacto">
                Cuéntame tu caso
                <ArrowRight size={18} />
              </Link>
            </Magnetic>
          </div>

          <Reveal variant="scale">
            <CodeCard />
          </Reveal>
        </div>
      </section>

      <div className="svc-ticker" data-tone="dark">
        <Marquee variant="outline" items={['UX/UI', 'Desarrollo web', 'Odoo', 'Automatización', 'IA', 'QA testing']} />
      </div>

      <section className="svc-list section section--lift" data-tone="light" aria-label="Servicios que ofrezco">
        <div className="container">
          <ul className="svc-list__items">
            {services.map((service, index) => {
              const Icon = icons[service.icon];
              return (
                <li key={service.title}>
                  <Reveal delay={index * 60}>
                    <Tilt className="svc" max={3}>
                      <div className="svc__head">
                        <span className="svc__icon">
                          <Icon size={26} strokeWidth={1.6} />
                        </span>
                        <h2>{service.title}</h2>
                        <p>{service.description}</p>
                      </div>
                      <ul className="svc__bullets">
                        {service.bullets.map((bullet) => (
                          <li key={bullet}>
                            <Check size={16} strokeWidth={2.4} />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </Tilt>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="steps section section--lift" data-tone="latte" aria-labelledby="titulo-pasos">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <h2 id="titulo-pasos">Cómo trabajamos juntos</h2>
            </Reveal>
          </div>
          <ol className="steps__list">
            {steps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 90}>
                  <div className="step-card">
                    <span className="step-card__num">{index + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="tools section section--lift" data-tone="dark" aria-labelledby="titulo-herramientas">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <h2 id="titulo-herramientas">Herramientas con las que construyo</h2>
            </Reveal>
            <Reveal delay={100}>
              <p>Agrupadas por lo que hago con ellas.</p>
            </Reveal>
          </div>

          <div className="tools__grid">
            {toolGroups.map((group, index) => (
              <Reveal key={group.title} delay={index * 70}>
                <Tilt className="tool-group glass" max={3}>
                  <h3>{group.title}</h3>
                  <p>{group.note}</p>
                  <ul className="tool-group__items">
                    {group.items.map((tool) => (
                      <li className="tool" key={tool.name}>
                        {tool.logo ? (
                          <span className="tool__logo">
                            <img src={tool.logo} alt="" loading="lazy" />
                          </span>
                        ) : (
                          <span className="tool__dot" aria-hidden="true" />
                        )}
                        {tool.name}
                      </li>
                    ))}
                  </ul>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

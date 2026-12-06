import { useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bot, Briefcase, Bug, Check, Code2, Database, PenTool, Quote } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Reveal from '../../components/Reveal';
import RouteMap from '../../components/RouteMap';
import BugHunt from '../../components/BugHunt';
import { useScrollFill } from '../../hooks/useScrollFill';
import { useSeo } from '../../hooks/useSeo';
import './CasoEstudio.css';

interface LearningArea {
  id: string;
  title: string;
  icon: LucideIcon;
  text: string;
  points: string[];
  tools: string[];
  image?: string;
}

const areas: LearningArea[] = [
  {
    id: 'ux',
    title: 'Diseño UX/UI',
    icon: PenTool,
    text: 'Aprendí a investigar necesidades, ordenar información, crear flujos, wireframes y prototipos visuales centrados en el usuario.',
    points: [
      'Diseñar interfaces más intuitivas y visualmente ordenadas.',
      'Validar pantallas pensando en la experiencia real del usuario.',
      'Crear prototipos navegables en Figma y llevarlos a sistemas funcionales.',
      'Cuidar jerarquía visual, responsive design, contraste y consistencia.',
    ],
    tools: ['Figma', 'Miro', 'Wireframes', 'Prototipos', 'Pruebas de usabilidad'],
    image: '/aprendizaje/prototipos1.webp',
  },
  {
    id: 'web',
    title: 'Desarrollo web y móvil',
    icon: Code2,
    text: 'Fortalecí el uso de React, TypeScript, JavaScript, Tailwind, Vite y la estructura de componentes reutilizables. Participé en un PMV de aplicación móvil de citas con React Native y TypeScript para validar flujos, pantallas y experiencia móvil.',
    points: [
      'React, TypeScript, JavaScript, Tailwind CSS y Vite.',
      'React Native y TypeScript para prototipos móviles funcionales.',
      'Supabase como base de datos y autenticación.',
      'Despliegues en Vercel y configuración de cronjobs para mantener sistemas activos.',
      'Consumo de datos, dashboards, formularios, filtros y flujos dinámicos.',
    ],
    tools: ['React', 'TypeScript', 'React Native', 'Tailwind CSS', 'Vite', 'Supabase'],
  },
  {
    id: 'qa',
    title: 'Calidad y pruebas (QA)',
    icon: Bug,
    text: 'Me formé en QA testing: aprendí a diseñar casos de prueba, buscar fallas, reportarlas con claridad y validar que cada cambio funcione antes de llegar al usuario.',
    points: [
      'Diseño de casos de prueba y escenarios de uso.',
      'Pruebas funcionales de sistemas y aplicaciones.',
      'Reporte claro de errores y seguimiento hasta su corrección.',
      'Validación con las personas que usarán el sistema antes de entregar.',
    ],
    tools: ['QA testing', 'Casos de prueba', 'Pruebas funcionales', 'Validación con usuarios'],
  },
  {
    id: 'implementacion',
    title: 'Implementaciones Odoo',
    icon: Briefcase,
    text: 'Comprendí procesos empresariales reales: CRM, ventas, compras, inventario, facturación, tickets, e-commerce y dashboards.',
    points: [
      'Levantamiento de procesos reales con clientes.',
      'Configuración de módulos en Odoo SaaS.',
      'Capacitaciones, documentación y acompañamiento post-implementación.',
      'Digitalización de procesos contables, comerciales, operativos y administrativos.',
    ],
    tools: ['Odoo SaaS', 'CRM', 'Ventas y compras', 'Inventario', 'Facturación', 'E-commerce'],
  },
  {
    id: 'automatizacion',
    title: 'Automatización e IA',
    icon: Bot,
    text: 'Integré soluciones con Google Sheets, Apps Script, Python, la API de OpenAI, Meta y WhatsApp Business para optimizar la atención comercial.',
    points: [
      'Cotizaciones web automatizadas con Google Sheets y Apps Script.',
      'Generación y descarga de PDF desde una interfaz web.',
      'Chatbot comercial con Python, OpenAI API, Meta y WhatsApp Business.',
      'Bases de datos simples con Google Sheets para seguimiento y atención.',
    ],
    tools: ['Python', 'Apps Script', 'OpenAI', 'WhatsApp Business', 'Google Sheets'],
  },
  {
    id: 'odoo-medida',
    title: 'Odoo a medida',
    icon: Database,
    text: 'En PGM Consultoría paso de configurar módulos a desarrollarlos: analizo incidencias de Odoo 17 revisando Python, SQL, modelos y flujos, y las llevo a producción con pruebas y validación.',
    points: [
      'Análisis funcional y técnico de módulos personalizados.',
      'Diagnóstico de incidencias con código Python y consultas SQL.',
      'Entornos de pruebas y producción: validación y despliegue seguro.',
      'Integración de IA con Claude para complementar los procesos.',
    ],
    tools: ['Odoo 17', 'Python', 'SQL', 'PostgreSQL', 'Odoo.sh', 'Claude'],
  },
];

const steps = [
  { title: 'Investigar', text: 'Entender al usuario, el negocio y el problema antes de diseñar o desarrollar.' },
  { title: 'Diseñar', text: 'Crear prototipos claros, modernos y funcionales con enfoque UX/UI.' },
  { title: 'Implementar', text: 'Construir sistemas, páginas y prototipos conectados a datos reales.' },
  { title: 'Automatizar', text: 'Reducir tareas manuales usando APIs, bases de datos, scripts y flujos digitales.' },
];

const takeaways = [
  { title: 'UX/UI', text: 'Más criterio visual para crear interfaces claras, modernas y fáciles de usar.' },
  { title: 'Full stack', text: 'Más capacidad para conectar diseño, frontend, datos y despliegue.' },
  { title: 'Odoo', text: 'Mejor comprensión de los procesos empresariales y la transformación digital.' },
  { title: 'IA y automatización', text: 'Menos tareas repetitivas y mejor atención comercial.' },
];

function Learning() {
  const [active, setActive] = useState(areas[0].id);
  const tabsRef = useRef<HTMLDivElement>(null);
  const current = areas.find((area) => area.id === active) ?? areas[0];
  const CurrentIcon = current.icon;

  const handleKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const forward = event.key === 'ArrowDown' || event.key === 'ArrowRight';
    const backward = event.key === 'ArrowUp' || event.key === 'ArrowLeft';
    if (!forward && !backward) return;
    event.preventDefault();
    const next = (index + (forward ? 1 : -1) + areas.length) % areas.length;
    setActive(areas[next].id);
    const buttons = tabsRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    buttons?.[next]?.focus();
  };

  return (
    <section className="learn section section--lift" data-tone="light" aria-labelledby="titulo-aprendi">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <h2 id="titulo-aprendi">Lo que aprendí en cada etapa</h2>
          </Reveal>
          <Reveal delay={100}>
            <p>Cada proyecto fortaleció una parte distinta del proceso, desde entender al usuario hasta operar sistemas reales.</p>
          </Reveal>
        </div>

        <div className="learn__layout">
          <div className="learn__tabs" role="tablist" aria-label="Áreas de aprendizaje" ref={tabsRef}>
            {areas.map((area, index) => {
              const Icon = area.icon;
              const selected = area.id === active;
              return (
                <button
                  key={area.id}
                  id={`tab-${area.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="panel-aprendizaje"
                  tabIndex={selected ? 0 : -1}
                  className="learn__tab"
                  onClick={() => setActive(area.id)}
                  onKeyDown={(event) => handleKey(event, index)}
                >
                  <Icon size={20} strokeWidth={1.7} />
                  {area.title}
                </button>
              );
            })}
          </div>

          <div
            key={current.id}
            id="panel-aprendizaje"
            role="tabpanel"
            aria-labelledby={`tab-${current.id}`}
            className="learn__panel"
          >
            <div className="learn__panel-copy">
              <span className="learn__panel-icon">
                <CurrentIcon size={26} strokeWidth={1.6} />
              </span>
              <h3>{current.title}</h3>
              <p>{current.text}</p>
              <ul>
                {current.points.map((point) => (
                  <li key={point}>
                    <Check size={16} strokeWidth={2.4} />
                    {point}
                  </li>
                ))}
              </ul>
              <ul className="learn__tools">
                {current.tools.map((tool) => (
                  <li key={tool} className="chip">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
            <CurrentIcon className="learn__decor" size={160} strokeWidth={0.8} aria-hidden="true" />
            {current.image && (
              <img className="learn__panel-image" src={current.image} alt="Vista de prototipos UX/UI" loading="lazy" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const ref = useRef<HTMLOListElement>(null);
  useScrollFill(ref);

  return (
    <section className="process section section--lift" data-tone="dark" aria-labelledby="titulo-proceso">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <h2 id="titulo-proceso">Mi proceso</h2>
          </Reveal>
          <Reveal delay={100}>
            <p>Un buen proyecto no solo se ve bien: entiende el problema, ordena el flujo y funciona en un entorno real.</p>
          </Reveal>
        </div>

        <ol className="process__steps" ref={ref}>
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 90}>
                <div className="step">
                  <span className="step__num">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Takeaways() {
  return (
    <section className="take section section--lift" data-tone="latte" aria-labelledby="titulo-llevo">
      <div className="container take__grid">
        <Reveal>
          <div className="take__intro">
            <h2 id="titulo-llevo">Lo que me llevo</h2>
            <blockquote>
              <Quote size={26} fill="currentColor" strokeWidth={0} />
              <p>
                Mi mayor aprendizaje ha sido unir pensamiento analítico, experiencia de usuario y criterio técnico para
                construir productos más claros, escalables y útiles.
              </p>
            </blockquote>
          </div>
        </Reveal>

        <ul className="take__list">
          {takeaways.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={index * 80} variant="right">
                <div className="take__item">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Game() {
  return (
    <section className="game section section--lift" data-tone="dark" aria-labelledby="titulo-juego">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <h2 id="titulo-juego">Un descanso: caza bugs</h2>
          </Reveal>
          <Reveal delay={100}>
            <p>Una forma divertida de ver cómo pienso cuando pruebo un sistema: atento a cada falla, antes de que llegue al usuario.</p>
          </Reveal>
        </div>
        <Reveal variant="scale">
          <BugHunt />
        </Reveal>
      </div>
    </section>
  );
}

export default function CasoEstudio() {
  useSeo(
    'Ruta de aprendizaje | Yahaira Loayza',
    'La ruta de aprendizaje de Yahaira Loayza: diseño UX/UI, desarrollo web, QA testing, implementaciones Odoo, automatización e inteligencia artificial.',
    '/proyectos/caso-estudio',
  );

  return (
    <>
      <section className="route-hero" data-tone="dark" aria-labelledby="titulo-ruta-aprendizaje">
        <div className="route-hero__glow" aria-hidden="true" />
        <div className="container route-hero__grid">
          <div className="route-hero__copy">
            <Link to="/proyectos" className="route-hero__back">
              <ArrowLeft size={16} />
              Volver a proyectos
            </Link>
            <h1 id="titulo-ruta-aprendizaje">
              <span className="route-hero__line">
                <span>Ruta de</span>
              </span>
              <span className="route-hero__line">
                <span>aprendizaje</span>
              </span>
            </h1>
            <p>
              Desde 2024 recorro un camino que va del diseño de interfaces al desarrollo, la implementación de sistemas, la
              calidad, la automatización y la inteligencia artificial aplicada a procesos reales.
            </p>
            <Link className="btn btn--primary" to="/proyectos">
              Ver los proyectos
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="route-hero__side">
            <RouteMap />
            <aside className="route-hero__goal glass">
              <h2>Objetivo profesional</h2>
              <p>
                Seguir creciendo como profesional capaz de diseñar, desarrollar e implementar soluciones web y móviles,
                integrando tecnología, procesos, automatización e inteligencia artificial.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <Learning />
      <Process />
      <Takeaways />
      <Game />
    </>
  );
}

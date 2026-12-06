import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Mail, PhoneCall } from 'lucide-react';
import Reveal from '../../components/Reveal';
import Tilt from '../../components/Tilt';
import Magnetic from '../../components/Magnetic';
import Marquee from '../../components/Marquee';
import { useSeo } from '../../hooks/useSeo';
import { contactTopics, links, personalInfo, whatsappLink } from '../../data/portfolio';
import './Contacto.css';

const facts = [
  { label: 'Disponible para', value: 'Freelance, colaboraciones y nuevas oportunidades' },
  { label: 'Modalidad', value: 'Remota, híbrida o presencial' },
  { label: 'Alcance', value: 'Proyectos nacionales e internacionales' },
];

const faqs = [
  {
    question: '¿Qué tipo de proyectos tomas?',
    answer:
      'Diseño UX/UI, sistemas web, automatización de procesos, implementaciones y mejoras en Odoo, IA aplicada a procesos y pruebas de calidad (QA).',
  },
  {
    question: '¿Trabajas de forma remota?',
    answer: 'Sí. Trabajo de forma remota, híbrida o presencial, y en proyectos nacionales o internacionales.',
  },
  {
    question: '¿Cómo empezamos?',
    answer:
      'Me escribes por WhatsApp o correo, me cuentas la idea o el proceso y definimos juntos el alcance antes de empezar.',
  },
  {
    question: '¿Puedo contactarte por una oportunidad laboral?',
    answer: 'Claro. Puedes escribirme por LinkedIn, correo o WhatsApp, y mi CV está disponible en la web.',
  },
];

const floaters = ['UX/UI', 'Automatización', 'QA', 'Odoo'];

export default function Contacto() {
  useSeo(
    'Contacto | Yahaira Loayza',
    'Contacta a Yahaira Loayza por WhatsApp, correo o LinkedIn para proyectos de Odoo, automatización, desarrollo web, diseño UX/UI o QA testing.',
    '/contacto',
  );

  const [topic, setTopic] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const href = whatsappLink(topic ?? undefined);

  return (
    <>
      <section className="contact-hero" data-tone="dark" aria-labelledby="titulo-contacto">
        <div className="contact-hero__glow" aria-hidden="true" />
        <div className="container contact-hero__grid">
          <div className="contact-hero__copy">
            <h1 id="titulo-contacto">
              <span className="contact-hero__line">
                <span>Hablemos</span>
              </span>
            </h1>
            <p>
              Cuéntame qué proceso te quita tiempo, qué sistema necesita una mejora o qué idea quieres convertir en
              interfaz. Te respondo directamente.
            </p>

            <ul className="contact-hero__links">
              <li>
                <a href={links.email}>
                  <span className="icon-circle">
                    <Mail size={20} />
                  </span>
                  <span>
                    <small>Correo</small>
                    {personalInfo.email}
                  </span>
                </a>
              </li>
              <li>
                <a href={personalInfo.phoneHref}>
                  <span className="icon-circle">
                    <PhoneCall size={20} />
                  </span>
                  <span>
                    <small>Teléfono</small>
                    {personalInfo.phone}
                  </span>
                </a>
              </li>
              <li>
                <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
                  <span className="icon-circle">
                    <img src="/logos/link.webp" alt="" />
                  </span>
                  <span>
                    <small>LinkedIn</small>
                    Yahaira Loayza
                  </span>
                </a>
              </li>
              <li>
                <a href={links.github} target="_blank" rel="noopener noreferrer">
                  <span className="icon-circle">
                    <img src="/logos/github.webp" alt="" />
                  </span>
                  <span>
                    <small>GitHub</small>
                    yahairaLoayza
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <Reveal variant="scale">
            <div className="wa-wrap">
              {floaters.map((word, index) => (
                <span key={word} className={`floater floater--${index + 1}`} aria-hidden="true">
                  {word}
                </span>
              ))}
            <Tilt className="wa glass" max={3}>
              <h2>Escríbeme por WhatsApp</h2>
              <p className="wa__lead">Elige de qué quieres hablar y el mensaje sale listo.</p>

              <div className="wa__topics" role="group" aria-label="Tema de conversación">
                {contactTopics.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="wa__topic"
                    aria-pressed={topic === item}
                    onClick={() => setTopic((current) => (current === item ? null : item))}
                  >
                    {topic === item && <Check size={15} strokeWidth={2.6} />}
                    {item}
                  </button>
                ))}
              </div>

              <p className="wa__preview" aria-live="polite">
                {topic
                  ? `Hola Yahaira, vi tu portafolio y me gustaría conversar contigo sobre ${topic}.`
                  : personalInfo.whatsappMessage}
              </p>

              <Magnetic>
                <a className="btn btn--primary" href={href} target="_blank" rel="noopener noreferrer">
                  Abrir WhatsApp
                  <ArrowRight size={18} />
                </a>
              </Magnetic>
            </Tilt>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="contact-ticker" data-tone="dark">
        <Marquee variant="outline" items={['Escríbeme', 'Cuéntame tu idea', 'Hablemos']} />
      </div>

      <section className="faq section section--lift" data-tone="light" aria-labelledby="titulo-faq">
        <div className="container faq__grid">
          <div className="faq__intro">
            <Reveal>
              <h2 id="titulo-faq">Antes de escribirme</h2>
            </Reveal>
            <ul className="faq__facts">
              {facts.map((fact, index) => (
                <li key={fact.label}>
                  <Reveal delay={index * 90}>
                    <div className="fact">
                      <p>{fact.label}</p>
                      <strong>{fact.value}</strong>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <ul className="faq__list">
            {faqs.map((item, index) => {
              const open = openFaq === index;
              return (
                <li key={item.question}>
                  <Reveal delay={index * 80}>
                    <div className={`faq__item${open ? ' is-open' : ''}`}>
                      <button
                        type="button"
                        className="faq__q"
                        aria-expanded={open}
                        aria-controls={`faq-${index}`}
                        onClick={() => setOpenFaq(open ? null : index)}
                      >
                        {item.question}
                        <ChevronDown size={20} />
                      </button>
                      <div id={`faq-${index}`} className="faq__a">
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}

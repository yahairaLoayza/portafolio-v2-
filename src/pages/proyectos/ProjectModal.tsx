import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import FlowIllustration from '../../components/FlowIllustration';
import { LiveBadge } from '../../components/Stage';
import { getProjectGallery } from '../../data/projects';
import type { Project } from '../../data/projects';
import './ProjectModal.css';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

function AutomationBody({ project }: { project: Project }) {
  const automation = project.automation;
  if (!automation) return null;

  return (
    <div className="pmodal__auto">
      <header className="pauto__head">
        <div className="pauto__intro">
          <LiveBadge />
          <h2 id="titulo-modal">{project.title}</h2>
          <p>{project.description}</p>
          <ul className="pmodal__tools">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
        <div className="pauto__visual glass">
          <FlowIllustration />
        </div>
      </header>

      <section className="pauto__block" aria-labelledby="auto-desarrollo">
        <h3 id="auto-desarrollo">Lo que desarrollo</h3>
        <ul className="pauto__cards">
          {automation.highlights.map((item, index) => (
            <li className="pauto__card" key={item.title} style={{ '--i': index } as CSSProperties}>
              <strong>{item.title}</strong>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="pauto__learn" aria-labelledby="auto-aprendizaje">
        <div className="pauto__learn-copy">
          <h3 id="auto-aprendizaje">Lo que he aprendido</h3>
          <p>{automation.learning}</p>
        </div>
        <ul className="pauto__learn-grid">
          {automation.learnings.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="pauto__cols">
        <section className="pauto__block" aria-labelledby="auto-rol">
          <h3 id="auto-rol">Mi rol</h3>
          <p>{automation.role}</p>
        </section>

        <section className="pauto__block" aria-labelledby="auto-metodo">
          <h3 id="auto-metodo">Cómo entrego cada solución</h3>
          <ul className="pauto__method">
            {automation.methodology.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="pauto__block" aria-labelledby="auto-tec">
        <h3 id="auto-tec">Tecnologías</h3>
        <ul className="pmodal__tools">
          {automation.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </section>

      {automation.impact && (
        <section className="pauto__block" aria-labelledby="auto-impacto">
          <h3 id="auto-impacto">Impacto</h3>
          <p>{automation.impact}</p>
        </section>
      )}
    </div>
  );
}

function GalleryBody({ project }: { project: Project }) {
  const gallery = getProjectGallery(project);
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const total = gallery.length;
  const details = project.details;

  const go = (step: number) => {
    if (total < 2) return;
    setIndex((current) => (current + step + total) % total);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') setIndex((current) => (total < 2 ? current : (current + 1) % total));
      if (event.key === 'ArrowLeft') setIndex((current) => (total < 2 ? current : (current - 1 + total) % total));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [total]);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const active = strip.querySelector<HTMLElement>('.is-active');
    if (!active) return;
    strip.scrollTo({ left: active.offsetLeft - strip.clientWidth / 2 + active.clientWidth / 2, behavior: 'smooth' });
  }, [index]);

  useEffect(() => {
    if (total < 2) return;
    const preload = new Image();
    preload.src = gallery[(index + 1) % total];
  }, [index, gallery, total]);

  const handleDown = (event: PointerEvent<HTMLDivElement>) => {
    startX.current = event.clientX;
  };

  const handleUp = (event: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const delta = event.clientX - startX.current;
    startX.current = null;
    if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1);
  };

  return (
    <div className="pmodal__layout">
      <div className="pmodal__gallery">
        <div className="pmodal__stage" onPointerDown={handleDown} onPointerUp={handleUp}>
          {total > 1 && (
            <button type="button" className="pmodal__arrow pmodal__arrow--left" onClick={() => go(-1)} aria-label="Imagen anterior">
              <ChevronLeft size={26} />
            </button>
          )}

          <img
            key={gallery[index]}
            className="pmodal__img"
            src={gallery[index]}
            alt={`Pantalla ${index + 1} de ${project.title}`}
            draggable={false}
          />

          {total > 1 && (
            <button type="button" className="pmodal__arrow pmodal__arrow--right" onClick={() => go(1)} aria-label="Imagen siguiente">
              <ChevronRight size={26} />
            </button>
          )}

          {total > 1 && (
            <p className="pmodal__count" aria-live="polite">
              {index + 1} / {total}
            </p>
          )}
        </div>

        {total > 1 && (
          <div className="pmodal__strip" ref={stripRef}>
            {gallery.map((image, position) => (
              <button
                key={`${image}-${position}`}
                type="button"
                className={`pmodal__thumb${position === index ? ' is-active' : ''}`}
                onClick={() => setIndex(position)}
                aria-label={`Ver pantalla ${position + 1}`}
                aria-current={position === index}
              >
                <img src={image} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="pmodal__info">
        <span className="chip">{project.category}</span>
        <h2 id="titulo-modal">{project.title}</h2>
        <p className="pmodal__desc">{project.description}</p>

        <ul className="pmodal__tools">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        {details?.objective && (
          <section className="pmodal__section">
            <h3>Objetivo</h3>
            <p>{details.objective}</p>
          </section>
        )}

        {details?.work && (
          <section className="pmodal__section">
            <h3>Qué se hizo</h3>
            <p>{details.work}</p>
          </section>
        )}

        {details?.tools && (
          <section className="pmodal__section">
            <h3>Herramientas</h3>
            <ul className="pmodal__tools">
              {details.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </section>
        )}

        {details?.role && (
          <section className="pmodal__section">
            <h3>Mi rol</h3>
            <p>{details.role}</p>
          </section>
        )}

        {details?.results && (
          <section className="pmodal__section">
            <h3>Resultado</h3>
            <p>{details.results}</p>
          </section>
        )}

        {details && (details.client || details.type || details.duration) && (
          <dl className="pmodal__meta">
            {details.client && (
              <div>
                <dt>Cliente</dt>
                <dd>{details.client}</dd>
              </div>
            )}
            {details.type && (
              <div>
                <dt>Tipo</dt>
                <dd>{details.type}</dd>
              </div>
            )}
            {details.duration && (
              <div>
                <dt>Duración</dt>
                <dd>{details.duration}</dd>
              </div>
            )}
          </dl>
        )}

        {project.link && project.link !== '#' && (
          <a className="btn btn--primary" href={project.link} target="_blank" rel="noopener noreferrer">
            Abrir proyecto
            <ArrowUpRight size={18} />
          </a>
        )}
      </div>
    </div>
  );
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = `${scrollbar}px`;
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      previous?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const root = dialogRef.current;
      if (!root) return;

      const focusable = root.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div className="pmodal" onClick={onClose}>
      <div
        ref={dialogRef}
        className="pmodal__dialog"
        data-tone="dark"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="pmodal__close" onClick={onClose} aria-label="Cerrar proyecto">
          <X size={22} />
        </button>

        <div className="pmodal__scroll">
          {project.automation ? <AutomationBody project={project} /> : <GalleryBody project={project} />}
        </div>
      </div>
    </div>,
    document.body,
  );
}

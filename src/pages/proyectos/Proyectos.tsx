import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Reveal from '../../components/Reveal';
import Tilt from '../../components/Tilt';
import FlowIllustration from '../../components/FlowIllustration';
import { LiveBadge } from '../../components/Stage';
import { useSeo } from '../../hooks/useSeo';
import { categories, getProject, projects } from '../../data/projects';
import type { Category, Project } from '../../data/projects';
import ProjectModal from './ProjectModal';
import './Proyectos.css';

type Filter = 'Todos' | Category;

const wallIds = [
  'importsmart-ml',
  'zendaj-smart-trace',
  'beepoliniza',
  'agroganado-360',
  'vive-saludable',
  'fst-negocios',
  'app-de-citas',
  'cafeteria-ecommerce',
  'chatbot-whatsapp',
  'tienda-ropa-ui',
  'cafeteria-rediseno',
  'colegio-ingles',
];

function ThumbWall() {
  const items = wallIds
    .map((id) => getProject(id))
    .filter((project): project is Project => Boolean(project && project.image));
  const first = items.slice(0, 6);
  const second = items.slice(6, 12);

  return (
    <div className="wall" aria-hidden="true">
      {[first, second].map((column, columnIndex) => (
        <div className={`wall__col wall__col--${columnIndex + 1}`} key={columnIndex}>
          {[...column, ...column].map((project, index) => (
            <img className="wall__item" key={`${project.id}-${index}`} src={project.image} alt="" loading="lazy" />
          ))}
        </div>
      ))}
    </div>
  );
}

function FeaturedCard({ project, onOpen }: { project: Project; onOpen: (id: string) => void }) {
  if (!project.automation) return null;

  return (
    <Reveal variant="scale">
      <article className="featured glass">
        <div className="featured__copy">
          <LiveBadge />
          <h2>{project.title}</h2>
          <p>{project.description}</p>
          <ul className="featured__points">
            {project.automation.highlights.map((item) => (
              <li key={item.title}>{item.title}</li>
            ))}
          </ul>
          <ul className="featured__tags">
            {project.tags.map((tag) => (
              <li key={tag} className="chip">
                {tag}
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn--primary" onClick={() => onOpen(project.id)}>
            Ver el detalle
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="featured__visual">
          <FlowIllustration />
        </div>
      </article>
    </Reveal>
  );
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (id: string) => void }) {
  return (
    <li className="pitem" style={{ '--i': index } as CSSProperties}>
      <Tilt className="pcard" max={5}>
        <div className="pcard__media">
          {project.image && <img src={project.image} alt="" loading="lazy" />}
          <span className="pcard__category">{project.category}</span>
        </div>
        <div className="pcard__body">
          <h3>
            <button type="button" className="pcard__open" onClick={() => onOpen(project.id)}>
              {project.title}
            </button>
          </h3>
          <p>{project.description}</p>
          <ul className="pcard__tags">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
        <span className="pcard__go" aria-hidden="true">
          <ArrowUpRight size={20} />
        </span>
      </Tilt>
    </li>
  );
}

export default function Proyectos() {
  useSeo(
    'Proyectos | Yahaira Loayza',
    'Proyectos de Yahaira Loayza: automatizaciones en Odoo ERP, sistemas web con React, chatbots con IA, prototipos móviles y diseño UX/UI.',
    '/proyectos',
  );
  const [filter, setFilter] = useState<Filter>('Todos');
  const [params, setParams] = useSearchParams();

  const openId = params.get('p');
  const openProject = openId ? getProject(openId) : undefined;

  const featured = projects.find((project) => project.featured);
  const showFeatured = Boolean(featured) && (filter === 'Todos' || filter === featured?.category);

  const visible = useMemo(
    () =>
      projects.filter((project) => {
        if (project.featured) return false;
        return filter === 'Todos' || project.category === filter;
      }),
    [filter],
  );

  const countFor = (category: Filter) =>
    category === 'Todos' ? projects.length : projects.filter((project) => project.category === category).length;

  const handleOpen = (id: string) => setParams({ p: id }, { preventScrollReset: true });
  const handleClose = () => setParams({}, { preventScrollReset: true });

  return (
    <>
      <section className="work-hero" data-tone="dark" aria-labelledby="titulo-proyectos">
        <div className="work-hero__glow" aria-hidden="true" />
        <div className="container">
          <div className="work-hero__top">
            <div className="work-hero__main">
              <div className="work-hero__head">
                <h1 id="titulo-proyectos">
                  <span className="work-hero__line">
                    <span>Proyectos</span>
                  </span>
                </h1>
                <p>Sistemas, automatizaciones e interfaces que diseño y construyo, desde prototipos hasta procesos en producción.</p>
              </div>

              <div className="filters" role="group" aria-label="Filtrar proyectos por categoría">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className="filters__btn"
                    aria-pressed={filter === category}
                    onClick={() => setFilter(category)}
                  >
                    {category}
                    <span>{countFor(category)}</span>
                  </button>
                ))}
              </div>
            </div>

            <ThumbWall />
          </div>

          {showFeatured && featured && <FeaturedCard project={featured} onOpen={handleOpen} />}
        </div>
      </section>

      <section className="work-grid section section--lift" data-tone="light" aria-label="Lista de proyectos">
        <div className="container">
          {visible.length > 0 ? (
            <ul className="work-grid__list" key={filter}>
              {visible.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} onOpen={handleOpen} />
              ))}
            </ul>
          ) : (
            <p className="work-grid__empty">
              En esta categoría el proyecto aparece arriba, en el bloque destacado.
            </p>
          )}
        </div>
      </section>

      <section className="route section section--lift" data-tone="latte" aria-labelledby="titulo-ruta">
        <div className="container route__grid">
          <Reveal>
            <h2 id="titulo-ruta">Cómo llegué hasta aquí</h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="route__copy">
              <p>
                Mi ruta de aprendizaje recorre el diseño UX/UI, el desarrollo web, las implementaciones en Odoo y la
                automatización con IA, con lo que aprendí en cada paso.
              </p>
              <Link className="btn btn--primary" to="/proyectos/caso-estudio">
                Ver mi ruta
                <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {openProject && <ProjectModal project={openProject} onClose={handleClose} />}
    </>
  );
}

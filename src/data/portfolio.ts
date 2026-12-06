import { Bot, Briefcase, Bug, Code2, Database, Home, Mail, PenTool, Rocket, Search, ShieldCheck, Target, User } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const personalInfo = {
  firstName: 'Yahaira',
  lastName: 'Loayza',
  fullName: 'Yahaira Loayza',
  role: 'Ingeniera de Sistemas e Informática',
  currentRole: 'Analista de Transformación Digital',
  company: 'PGM Consultoría',
  headline: 'Diseño, desarrollo y automatizo soluciones digitales que se prueban antes de entregarse.',
  intro:
    'Combino diseño UX/UI, desarrollo web, sistemas ERP como Odoo, automatización con IA y pruebas de calidad (QA) para que cada solución sea clara de usar, confiable y útil para el negocio.',
  status: 'Disponible para proyectos y oportunidades',
  location: 'Lima, Perú',
  phone: '963 026 232',
  phoneHref: 'tel:+51963026232',
  email: 'yaimet04@outlook.com',
  whatsappNumber: '51963026232',
  whatsappMessage: 'Hola Yahaira, vi tu portafolio y me gustaría conversar contigo sobre un proyecto.',
};

export const links = {
  linkedin: 'https://www.linkedin.com/in/yahaira-aimet-loayza-villalobos-00b06335b/',
  github: 'https://github.com/yahairaLoayza',
  cv: 'https://drive.google.com/file/d/11ntp3bk27_PMtfOGt9IdRHD-s1PGcAG8/view?usp=sharing',
  email: `mailto:${personalInfo.email}`,
};

export function whatsappLink(topic?: string) {
  const message = topic
    ? `Hola Yahaira, vi tu portafolio y me gustaría conversar contigo sobre ${topic}.`
    : personalInfo.whatsappMessage;
  return `https://wa.me/${personalInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { label: 'Inicio', path: '/', icon: Home },
  { label: 'Sobre mí', path: '/perfil', icon: User },
  { label: 'Proyectos', path: '/proyectos', icon: Briefcase },
  { label: 'Servicios', path: '/servicios', icon: Code2 },
  { label: 'Contacto', path: '/contacto', icon: Mail },
];

export interface Activity {
  title: string;
  text: string;
  icon: LucideIcon;
}

export const currentJob = {
  company: 'PGM Consultoría',
  role: 'Analista de Transformación Digital',
  area: 'Consultores en Transformación Digital',
  period: 'Setiembre 2026 – Actualidad',
  summary:
    'Identifico oportunidades de mejora, analizo procesos empresariales y desarrollo soluciones tecnológicas que optimizan y automatizan la operación de las distintas áreas de la empresa.',
  activities: [
    {
      title: 'Sistemas empresariales',
      text: 'Analizo, corrijo y mejoro módulos de ERP (Odoo) para que cada área trabaje sin fricción.',
      icon: Database,
    },
    {
      title: 'Automatización de procesos',
      text: 'Identifico tareas repetitivas y las convierto en flujos automáticos que reducen tiempos y errores.',
      icon: Rocket,
    },
    {
      title: 'Incidencias en producción',
      text: 'Investigo problemas en sistemas en uso hasta encontrar la causa y dejar una solución estable.',
      icon: Search,
    },
    {
      title: 'Pruebas y validación',
      text: 'Pruebo cada cambio y lo valido con las personas que lo usan antes de publicarlo.',
      icon: ShieldCheck,
    },
    {
      title: 'Análisis de procesos',
      text: 'Levanto requerimientos con los usuarios y evalúo sus procesos para proponer mejoras.',
      icon: Target,
    },
    {
      title: 'IA aplicada',
      text: 'Exploro soluciones con IA, como Claude, para complementar procesos y sistemas empresariales.',
      icon: Bot,
    },
  ] as Activity[],
  clients:
    'Participo en mejoras y correcciones sobre Odoo 17 enterprise para empresas, con incidencias de contabilidad, tipos de cambio, importaciones (DUA), inventarios y otros procesos del ERP.',
  closing:
    'Busco que las soluciones no solo resuelvan una incidencia puntual, sino que sean sostenibles, seguras y estén alineadas con las necesidades reales del negocio.',
  stack: ['Odoo enterprise', 'Odoo.sh', 'Python', 'PostgreSQL', 'SQL', 'Git', 'Claude'],
};

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  org?: string;
  text: string;
  current?: boolean;
}

export const timeline: TimelineItem[] = [
  {
    id: 'pgm',
    period: 'Set. 2026 – Actualidad',
    title: 'Analista de Transformación Digital',
    org: 'PGM Consultoría',
    text: currentJob.summary,
    current: true,
  },
  {
    id: 'fst',
    period: '2026 – Ago. 2026',
    title: 'Implementadora tecnológica',
    org: 'Fst Negocios',
    text: 'Desarrollo e implementación de soluciones digitales, incluyendo prototipos web, aplicaciones, chatbots, páginas corporativas y sistemas internos orientados a optimizar procesos empresariales.',
  },
  {
    id: 'proyectos-reales',
    period: '2025',
    title: 'Proyectos reales',
    text: 'Desarrollo de soluciones digitales para empresas y emprendimientos, aplicando tecnología e innovación.',
  },
  {
    id: 'formacion-continua',
    period: '2025',
    title: 'Formación continua',
    org: 'Tecsup / Idat / Scrum',
    text: 'Cursos y certificaciones en desarrollo web - Full stack, UX/UI y metodologías ágiles.',
  },
  {
    id: 'universidad',
    period: '2020 – 2025',
    title: 'Formación académica universitaria',
    org: 'Universidad Tecnológica del Perú',
    text: 'Inicio y culminación de estudios en Ingeniería de Sistemas e Informática.',
  },
];

export const workPrinciples = [
  {
    title: 'Entiendo antes de construir',
    text: 'Hablo con las personas que usan el sistema y reviso el proceso completo antes de proponer una solución.',
  },
  {
    title: 'Pruebo todo',
    text: 'Reviso cada cambio con casos de prueba, con la mirada de una QA, para encontrar fallas antes de que las encuentre el usuario.',
  },
  {
    title: 'Valido con quien lo usa',
    text: 'Nada se publica sin que el área usuaria lo haya visto funcionando y haya dado su aprobación.',
  },
  {
    title: 'Cambios seguros',
    text: 'Las mejoras se entregan de forma controlada, sin afectar lo que ya funciona.',
  },
  {
    title: 'Lo automático se revisa',
    text: 'La automatización ayuda, pero no reemplaza el criterio: los resultados quedan listos para que una persona los confirme.',
  },
  {
    title: 'Todo documentado',
    text: 'Cada entrega queda con documentación clara para que cualquiera pueda entenderla y mantenerla.',
  },
];

export const strengths = [
  {
    title: 'Pensamiento analítico',
    text: 'Descompongo problemas complejos hasta encontrar la causa y una solución que se pueda mantener.',
    icon: Target,
  },
  {
    title: 'Procesos y sistemas',
    text: 'Entiendo cómo opera un área antes de automatizarla y lo traduzco en soluciones claras y seguras.',
    icon: Briefcase,
  },
  {
    title: 'Diseño UX/UI',
    text: 'Diseño interfaces intuitivas que la gente entiende a la primera.',
    icon: PenTool,
  },
  {
    title: 'Desarrollo web',
    text: 'Construyo aplicaciones responsivas con React y TypeScript, con código ordenado.',
    icon: Code2,
  },
  {
    title: 'Calidad (QA)',
    text: 'Me formé en QA testing: diseño pruebas, busco fallas y valido que todo funcione antes de llegar al usuario.',
    icon: Bug,
  },
];

export interface Tool {
  name: string;
  logo?: string;
}

export interface ToolGroup {
  title: string;
  note: string;
  items: Tool[];
}

export const toolGroups: ToolGroup[] = [
  {
    title: 'Lenguajes',
    note: 'Con lo que escribo código',
    items: [
      { name: 'Python', logo: '/logos/python.webp' },
      { name: 'JavaScript', logo: '/logos/javascript.webp' },
      { name: 'TypeScript', logo: '/logos/typescript.webp' },
      { name: 'Java' },
      { name: 'SQL', logo: '/logos/sql.webp' },
      { name: 'HTML', logo: '/logos/html.webp' },
      { name: 'CSS', logo: '/logos/css.webp' },
    ],
  },
  {
    title: 'Bases de datos',
    note: 'Donde viven los datos',
    items: [
      { name: 'PostgreSQL', logo: '/logos/postgres.webp' },
      { name: 'MongoDB', logo: '/logos/mongo.webp' },
      { name: 'MySQL' },
      { name: 'SQL Server' },
      { name: 'Supabase' },
    ],
  },
  {
    title: 'Odoo y sistemas empresariales',
    note: 'Procesos de negocio en software',
    items: [
      { name: 'Odoo ERP' },
      { name: 'Odoo.sh' },
      { name: 'XML / QWeb' },
      { name: 'GitHub', logo: '/logos/github.webp' },
    ],
  },
  {
    title: 'Automatización e IA',
    note: 'Menos tareas manuales',
    items: [
      { name: 'APIs e integraciones' },
      { name: 'Node.js' },
      { name: 'Apps Script' },
      { name: 'OCR' },
      { name: 'WhatsApp Business', logo: '/logos/whatsapp.webp' },
      { name: 'OpenAI' },
      { name: 'Claude' },
    ],
  },
  {
    title: 'Web y móvil',
    note: 'Interfaces y sistemas a medida',
    items: [
      { name: 'React', logo: '/logos/react.webp' },
      { name: 'React Native' },
      { name: 'Tailwind CSS' },
      { name: 'Vite' },
      { name: 'VS Code', logo: '/logos/vs.webp' },
      { name: 'IntelliJ', logo: '/logos/intellij.webp' },
    ],
  },
  {
    title: 'Diseño y producto',
    note: 'Del problema al prototipo',
    items: [
      { name: 'UX / UI', logo: '/logos/uiux.jpg' },
      { name: 'Figma', logo: '/logos/figma.webp' },
      { name: 'Miro', logo: '/logos/miro.webp' },
      { name: 'Notion', logo: '/logos/notion.webp' },
      { name: 'Trello', logo: '/logos/trello.webp' },
    ],
  },
  {
    title: 'Calidad (QA)',
    note: 'Que todo funcione antes de entregar',
    items: [
      { name: 'QA testing' },
      { name: 'Casos de prueba' },
      { name: 'Pruebas funcionales' },
      { name: 'Validación con usuarios' },
    ],
  },
];

export const marqueeTools = [
  'Python',
  'JavaScript',
  'TypeScript',
  'Java',
  'SQL',
  'React',
  'React Native',
  'Node.js',
  'Odoo',
  'PostgreSQL',
  'MongoDB',
  'Figma',
  'Git',
  'APIs e integraciones',
  'IA',
  'QA testing',
];

export const focusAreas = ['UX/UI', 'Desarrollo web', 'Odoo y ERP', 'Automatización e IA', 'QA testing'];

export const services = [
  {
    title: 'Odoo y automatización',
    description: 'Módulos a medida, importadores y reportes que reemplazan tareas manuales por flujos validados.',
    bullets: [
      'Módulos a medida que no alteran el sistema base',
      'Cargas masivas e importadores desde Excel',
      'Integraciones entre sistemas y APIs',
      'Diagnóstico de incidencias y soporte',
    ],
    icon: 'database',
  },
  {
    title: 'Diseño UX/UI y prototipos',
    description: 'Interfaces claras, probadas y listas para pasar a desarrollo.',
    bullets: [
      'Investigación de usuarios y arquitectura de información',
      'Wireframes y prototipos de alta fidelidad en Figma',
      'Flujos de usuario y pruebas de usabilidad',
      'Diseño visual de interfaces',
    ],
    icon: 'pen',
  },
  {
    title: 'Sistemas web',
    description: 'Aplicaciones a medida con paneles por rol y datos conectados.',
    bullets: [
      'Aplicaciones web a medida',
      'Dashboards y sistemas administrativos',
      'Integraciones y APIs',
      'Mantenimiento y soporte',
    ],
    icon: 'code',
  },
  {
    title: 'IA aplicada a procesos',
    description: 'Chatbots y asistentes conectados a los datos del negocio.',
    bullets: [
      'Chatbot comercial para WhatsApp Business',
      'Lectura automática de documentos con OCR',
      'Seguimiento de clientes con hojas de cálculo',
      'Exploración de Claude para complementar sistemas',
    ],
    icon: 'bot',
  },
  {
    title: 'Pruebas y calidad (QA)',
    description: 'Pruebas que encuentran las fallas antes de que lleguen al usuario.',
    bullets: [
      'Casos de prueba y pruebas funcionales',
      'Reporte claro de errores y seguimiento',
      'Validación con las personas que usan el sistema',
      'Revisión antes de cada entrega',
    ],
    icon: 'bug',
  },
] as const;

export const contactTopics = [
  'automatizaciones en Odoo',
  'diseño UX/UI',
  'un sistema web',
  'pruebas y calidad (QA)',
  'una oportunidad laboral',
];

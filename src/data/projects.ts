export type Category = 'UX/UI' | 'Odoo ERP' | 'Web' | 'Mobile' | 'Automatización';

export interface AutomationHighlight {
  title: string;
  text: string;
}

export interface AutomationData {
  highlights: AutomationHighlight[];
  learning: string;
  learnings: AutomationHighlight[];
  methodology: string[];
  role: string;
  tools: string[];
  impact: string;
}

export interface ProjectDetails {
  objective?: string;
  work?: string;
  tools?: string[];
  role?: string;
  results?: string;
  client?: string;
  type?: string;
  duration?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: Category;
  tags: string[];
  link?: string;
  image?: string;
  gallery?: string[];
  details?: ProjectDetails;
  featured?: boolean;
  inProgress?: boolean;
  automation?: AutomationData;
}

export const categories: Array<'Todos' | Category> = [
  'Todos',
  'Odoo ERP',
  'Automatización',
  'Web',
  'UX/UI',
  'Mobile',
];

function numbered(dir: string, total: number, first?: string): string[] {
  const list: string[] = first ? [`/proyectos/${dir}/${first}.webp`] : [];
  for (let i = 1; i <= total; i += 1) {
    list.push(`/proyectos/${dir}/${i}.webp`);
  }
  return list;
}

export const projects: Project[] = [
    {
    id: 'automatizacion-odoo',
    title: 'Automatización de procesos empresariales en Odoo ERP',
    description:
      'Desarrollo módulos a medida y herramientas de automatización para una consultora de servicios empresariales que gestiona varias empresas en un entorno Odoo. Reemplazo procesos manuales y propensos a error por flujos automáticos, validados por las personas que los usan, y trabajo junto a los sectoristas de contabilidad y de otras áreas, apoyándolos y aportando ideas para mejorar su día a día.',
    category: 'Automatización',
    tags: ['Odoo 17 y 19', 'Python', 'PostgreSQL', 'Odoo.sh'],
    featured: true,
    inProgress: true,
    automation: {
      highlights: [
        {
          title: 'Lectura automática de documentos',
          text: 'Extraen datos de facturas y comprobantes y los dejan listos para revisar.',
        },
        {
          title: 'Reportes y archivos tributarios',
          text: 'Generan automáticamente los reportes y archivos que antes se armaban a mano.',
        },
        {
          title: 'Cargas masivas desde Excel',
          text: 'Registran gran cantidad de movimientos contables a partir de una hoja de cálculo.',
        },
        {
          title: 'Integración entre sistemas',
          text: 'Conectan Odoo con tiendas en línea y otras plataformas para mantener la información al día.',
        },
        {
          title: 'Alertas y seguimiento',
          text: 'Avisan a los equipos de los pendientes importantes para que nada se quede sin respuesta.',
        },
        {
          title: 'Control de catálogos',
          text: 'Comparan y validan catálogos de productos para evitar errores antes de publicarlos.',
        },
      ],
      learning:
        'Trabajo de la mano con los sectoristas de contabilidad y de otras áreas: entiendo cómo operan, los apoyo en su día a día y propongo ideas para simplificar su trabajo. De esa colaboración aprendí a traducir necesidades reales en soluciones claras, y a cuidar que lo automático sea seguro y fácil de mantener.',
      learnings: [
        {
          title: 'Escuchar al usuario',
          text: 'Cada área tiene su forma de trabajar. Entenderla primero evita soluciones que nadie usa.',
        },
        {
          title: 'Proponer mejoras',
          text: 'Aporto ideas para simplificar tareas, y no solo atiendo lo que me piden.',
        },
        {
          title: 'Validar antes de publicar',
          text: 'Nada pasa a producción sin que la persona que lo usa lo haya probado y aprobado.',
        },
      ],
      methodology: [
        'Cada automatización se prepara en un entorno de pruebas, se valida con el área usuaria y recién después pasa a producción.',
        'Módulos propios que extienden el sistema sin modificar módulos de terceros ni el estándar de Odoo.',
        'Todo registro contable automático se crea en borrador para revisión humana antes de publicarse.',
        'Documentación técnica formal de cada entrega.',
      ],
      role: 'Desarrolladora principal: levantamiento de requerimientos con los usuarios, diseño de la solución, desarrollo en Python/XML, pruebas, validación con el área usuaria, despliegue a producción y documentación técnica.',
      tools: [
        'Odoo 17 y 19 Enterprise',
        'Odoo.sh',
        'Python',
        'XML/QWeb',
        'PostgreSQL',
        'Git/GitHub',
        'OCR',
        'APIs e integraciones',
        'Node.js',
        'Excel',
      ],
      impact: '',
    },
  },
  {
    id: 'importsmart-ml',
    title: 'ImportSmart ML',
    description:
      'Plataforma predictiva para analizar ventas, parque automotor, inventario y demanda regional. Cada rol tiene módulos distintos según su responsabilidad dentro del sistema.',
    category: 'Web',
    tags: ['Dashboard', 'React', 'Sistema web'],
    image: '/proyectos/importsmart.webp',
    gallery: numbered('importsmart', 26, 'login'),
    details: {
      objective:
        'ImportSmart ML es una plataforma orientada a la gestión y análisis de información para la toma de decisiones en procesos de importación. El sistema permite centralizar el acceso a distintos módulos según el rol asignado a cada usuario, facilitando la consulta de información, el control del sistema y la visualización de datos relevantes.',
      tools: ['React', 'JavaScript', 'Dashboard', 'UX/UI', 'Responsive Design'],
      role: 'Diseño UX/UI y desarrollo fullstack',
      type: 'Sistema web',
    },
  },
  {
    id: 'zendaj-smart-trace',
    title: 'Zendaj Smart-Trace',
    description:
      'Plataforma postventa de autopartes. Trazabilidad inteligente para incidencias y garantías. Centraliza reclamos, evidencias y validación técnica en un único flujo trazable, claro y confiable.',
    category: 'Web',
    tags: ['UX/UI', 'React', 'Dashboard', 'Responsive'],
    image: '/proyectos/zendaj.webp',
    gallery: numbered('zendaj', 16, 'login'),
    details: {
      objective:
        'Zendaj Smart-Trace es un prototipo web desarrollado para optimizar la gestión postventa de autopartes, permitiendo registrar incidencias, organizar evidencias, validar garantías y realizar seguimiento estructurado de cada caso. La plataforma ha sido concebida como una solución digital modular orientada a mejorar la trazabilidad, reducir la pérdida de información y fortalecer la atención al cliente dentro del proceso postventa.',
      tools: ['React', 'JavaScript', 'TypeScript', 'Dashboard', 'UX/UI', 'Responsive Design'],
      role: 'Diseño UX/UI y desarrollo fullstack',
      type: 'Sistema web',
    },
  },
  {
    id: 'vive-saludable',
    title: 'Vive Saludable',
    description:
      'Plataforma digital de prevención personalizada para PREVITACARE SAC. Permite registrar síntomas, hábitos y riesgos para recomendar pruebas rápidas preventivas.',
    category: 'Web',
    tags: ['React', 'Responsive', 'UX/UI'],
    image: '/proyectos/previta/1.webp',
    gallery: numbered('previta', 32),
    details: {
      objective:
        'Vive Saludable es una plataforma web preventiva diseñada para gestionar pacientes, formularios de evaluación, recomendaciones personalizadas y seguimiento de pruebas rápidas. El sistema permite que una institución registre pacientes, genere enlaces o códigos QR para completar formularios preventivos y obtenga recomendaciones orientativas basadas en síntomas, hábitos, antecedentes y factores de riesgo.',
      tools: ['React', 'JavaScript', 'TypeScript', 'Dashboard', 'UX/UI', 'Responsive Design', 'IA'],
      role: 'Diseño UX/UI y desarrollo fullstack',
      type: 'Sistema web',
    },
  },
  {
    id: 'agroganado-360',
    title: 'AgroGanado 360',
    description:
      'Gestión ganadera inteligente con visión productiva, financiera y climática. Permite monitorear ganado, registrar sanidad, gestionar inversiones y tomar decisiones con información clara, visual y centralizada.',
    category: 'Web',
    tags: ['React', 'Responsive', 'UX/UI'],
    image: '/proyectos/agroganado.webp',
    gallery: numbered('agroganado', 14, 'login'),
    details: {
      objective:
        'AgroGanado 360 es una plataforma digital desarrollada para centralizar la gestión ganadera, el seguimiento productivo, el control sanitario, la trazabilidad de eventos, el monitoreo climático y la visualización de indicadores relevantes para la toma de decisiones.',
      tools: ['React', 'JavaScript', 'TypeScript', 'Dashboard', 'UX/UI', 'Responsive Design'],
      role: 'Diseño UX/UI y desarrollo fullstack',
      type: 'Sistema web',
    },
  },
  {
    id: 'beepoliniza',
    title: 'BeePoliniza',
    description:
      'Plataforma que digitaliza el alquiler de colmenas, conectando agricultores y apicultores para publicar ofertas, solicitar servicios y gestionar contratos de forma rápida, ordenada y transparente.',
    category: 'Web',
    tags: ['UX/UI', 'Sistema web', 'React', 'Responsive'],
    image: '/proyectos/beepoliniza.webp',
    gallery: numbered('bee', 24, 'login'),
    details: {
      objective:
        'BeePoliniza 360 es una plataforma digital desarrollada como prototipo PMV para facilitar la gestión, publicación y alquiler de colmenas entre agricultores y apicultores. El sistema permite que los agricultores puedan encontrar colmenas disponibles para sus cultivos, mientras que los apicultores pueden ofrecer sus servicios de polinización de manera organizada, transparente y segura.',
      tools: ['React', 'JavaScript', 'TypeScript', 'Dashboard', 'UX/UI', 'Responsive Design'],
      role: 'Diseño UX/UI y desarrollo fullstack',
      type: 'Sistema web',
    },
  },
  {
    id: 'chatbot-whatsapp',
    title: 'Chatbot Comercial con IA para WhatsApp Business',
    description:
      'Desarrollé un chatbot comercial automatizado para WhatsApp Business, conectado a la API de OpenAI y Meta, orientado a mejorar la atención de ventas y reducir la sobrecarga de chats. Fue implementado en Python y vinculado a Google Sheets como base de datos para gestionar consultas, respuestas y seguimiento de clientes de forma más ordenada.',
    category: 'Automatización',
    tags: ['Python', 'OpenAI'],
    image: '/proyectos/chat.webp',
  },
  {
    id: 'cotizacion-fst',
    title: 'Cotización Web Automatizada para FST Negocios',
    description:
      'Desarrollé una cotización web automatizada e intuitiva que extrae datos de clientes de Google Sheets, hecha en Apps Script. Permite descargar el documento en PDF y cuenta con botones de acceso rápido a WhatsApp, YouTube, certificaciones, acreditaciones, resolución ministerial y pago por Mercado Pago.',
    category: 'Automatización',
    tags: ['UX/UI', 'AppScript'],
    link: 'https://script.google.com/macros/s/AKfycbxfcrobOC4pwmgwfMkfv-lYOHyByrlkM4bqhOJoEPdqS8FAk6i59MJt16GwByikW3Vz/exec?id=FST-001',
    image: '/proyectos/cotizacion.webp',
  },
  {
    id: 'odoo-soto',
    title: 'Implementación Odoo SaaS para Grupo Soto Contadores',
    description:
      'Se implementó Odoo SaaS para Grupo Soto Contadores, digitalizando procesos contables, tributarios y de atención al cliente mediante módulos de CRM, página web, tickets, facturaciones y automatizaciones, fortaleciendo la trazabilidad y eficiencia operativa del estudio contable.',
    category: 'Odoo ERP',
    tags: ['Sistema web', 'Implementación'],
    image: '/proyectos/soto.webp',
    gallery: [
      '/proyectos/soto.webp',
      '/proyectos/soto1.webp',
      '/proyectos/soto2.webp',
      '/proyectos/soto3.webp',
      '/proyectos/soto4.webp',
      '/proyectos/soto5.webp',
      '/proyectos/soto6.webp',
    ],
  },
  {
    id: 'odoo-salinas',
    title: 'Transformación Digital para Estructuras Metálicas Salinas',
    description:
      'Se implementó una solución digital integral, incorporando CRM, ERP operativo-administrativo, página web corporativa y estrategia de marketing digital para optimizar procesos, mejorar la trazabilidad y fortalecer la captación de clientes.',
    category: 'Odoo ERP',
    tags: ['Sistema web', 'Implementación'],
    image: '/proyectos/salinas.webp',
    gallery: [
      '/proyectos/salinas.webp',
      '/proyectos/salinas1.webp',
      '/proyectos/salinas2.webp',
      '/proyectos/salinas3.webp',
      '/proyectos/salinas4.webp',
      '/proyectos/salinas5.webp',
    ],
  },
  {
    id: 'odoo-paladin',
    title: 'Implementación Odoo SaaS para Paladin Commerce',
    description:
      'Se implementó una solución integral en Odoo para Paladin Commerce S.A.C., unificando ventas, compras, inventario, facturación, CRM, e-commerce, documentos, dashboards y tracking de pedidos, con capacitación y soporte post-implementación.',
    category: 'Odoo ERP',
    tags: ['Sistema web', 'Implementación'],
    image: '/proyectos/paladin.webp',
    gallery: [
      '/proyectos/paladin.webp',
      '/proyectos/paladin6.webp',
      '/proyectos/paladin1.webp',
      '/proyectos/paladin4.webp',
      '/proyectos/paladin2.webp',
      '/proyectos/paladin3.webp',
      '/proyectos/paladin5.webp',
    ],
  },
  {
    id: 'fst-negocios',
    title: 'Fst Negocios',
    description:
      'Página web corporativa desarrollada para FST Negocios, enfocada en mostrar sus servicios de consultoría, fondos estatales y transformación digital de forma clara, profesional y confiable.',
    category: 'Web',
    tags: ['UX/UI', 'Web', 'Responsive'],
    link: 'https://fstnegocios.com/',
    image: '/proyectos/fst.webp',
  },
  {
    id: 'sistema-fst-negocios',
    title: 'Sistema Fst Negocios',
    description:
      'Desarrollé la parte visual del sistema interno de FST Negocios, enfocándome en una interfaz moderna, ordenada e intuitiva para mejorar la experiencia de uso del equipo.',
    category: 'UX/UI',
    tags: ['UX/UI'],
    link: 'https://sistemasleoncio.fstnegocios.com/',
    image: '/proyectos/sistema.webp',
  },
  {
    id: 'app-de-citas',
    title: 'APP de Citas',
    description:
      'KDate es una plataforma de experiencias sociales. Conecta invitaciones, acompañamiento y validación segura en un flujo digital. Centraliza solicitudes, perfiles, pagos, chat y check-in con QR para crear encuentros más claros, confiables y trazables.',
    category: 'Mobile',
    tags: ['UX/UI', 'Netlify', 'React Native', 'Expo go'],
    link: 'https://monumental-druid-78423a.netlify.app/',
    image: '/proyectos/app.webp',
  },
  {
    id: 'colegio-ingles',
    title: 'Sistema Web para el curso de inglés en el colegio William Shakespeare',
    description:
      'Desarrollé un sistema web educativo para el curso de inglés en primaria, orientado a gestionar materiales, tareas y evaluaciones. El proyecto incluyó diseño UX/UI en Figma y desarrollo con Java, Spring Boot, React, JavaScript y base de datos, logrando una plataforma intuitiva que facilita el aprendizaje y seguimiento académico de los estudiantes.',
    category: 'Web',
    tags: ['UX/UI', 'Figma', 'Prototype'],
    link: 'https://www.figma.com/design/OJ5bs4BNNKchz4HeLPc50j/Prototipo-Integrador-II?node-id=0-1&t=HaIWTyyXiGpNXHUR-1',
    image: '/proyectos/colegio.webp',
  },
  {
    id: 'tienda-ropa-ui',
    title: 'Diseño UI/UX para Tienda de Ropa Online',
    description:
      'Diseñé en Figma la interfaz visual de una tienda de ropa con experiencia tipo marketplace, incluyendo login, registro, home, sección de productos, filtros, carrito de compras, pedido, métodos de pago y ubicación de tiendas, priorizando una navegación clara, moderna y funcional.',
    category: 'UX/UI',
    tags: ['UX/UI', 'Figma', 'Prototype'],
    link: 'https://www.figma.com/design/W41mRAPR2GpSKE1xm60HHo/e-commerce?node-id=0-1&t=THujeLAjULOgeXaR-1',
    image: '/proyectos/eclat.webp',
  },
  {
    id: 'cafeteria-rediseno',
    title: 'Rediseño Página web E-commerce para una Cafetería',
    description:
      'Desarrollé un prototipo funcional de e-commerce para cafetería, enfocado en una experiencia de compra simple, moderna y responsiva. Incluye catálogo por categorías, carrito dinámico, registro e inicio de sesión, y simulación de pedidos con MockAPI, utilizando React, JavaScript y Tailwind CSS.',
    category: 'UX/UI',
    tags: ['UX/UI', 'Figma', 'Prototype'],
    image: '/proyectos/cafe.webp',
    gallery: [
      '/proyectos/cafes1.webp',
      '/proyectos/cafes2.webp',
      '/proyectos/cafes3.webp',
      '/proyectos/cafes4.webp',
      '/proyectos/cafe.webp',
    ],
  },
  {
    id: 'cafeteria-ecommerce',
    title: 'Página web E-commerce para una Cafetería',
    description:
      'Diseñé en Figma una página web UX/UI para una cafetería, enfocada en resaltar su menú y mejorar la experiencia del cliente. El proceso incluyó investigación de usuario, wireframes, prototipado, testing y diseño final, logrando una interfaz atractiva, intuitiva y organizada por categorías como cafés, bebidas frías, helados y postres.',
    category: 'UX/UI',
    tags: ['UX/UI', 'Figma', 'Prototype'],
    link: 'https://www.figma.com/proto/BD7rLM4wqsMgumMMw1F89u/Avance-Proyecto-Final?page-id=0%3A1&node-id=36-3916&viewport=-4534%2C-2576%2C0.25&t=NjAt7akqzg2YmhOR-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=36%3A3916&show-proto-sidebar=1',
    image: '/proyectos/cafe1.webp',
  },
  {
    id: 'portafolio-web',
    title: 'Portafolio Web',
    description: 'Landing page profesional para presentación personal, proyectos y experiencia.',
    category: 'UX/UI',
    tags: ['UI Design', 'React', 'Portfolio'],
    link: 'https://portafolio-psi-azure-16.vercel.app/',
    image: '/proyectos/pagina.webp',
  },
];

export const heroProjectIds = [
  'importsmart-ml',
  'zendaj-smart-trace',
  'beepoliniza',
  'agroganado-360',
  'fst-negocios',
];

export function getProject(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

export function getProjectGallery(project: Project): string[] {
  if (project.gallery && project.gallery.length > 0) return project.gallery;
  return project.image ? [project.image] : [];
}
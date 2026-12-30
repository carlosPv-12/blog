// Todo lo que querrás cambiar a menudo está aquí: tu progreso, los textos, los hitos y los proyectos.
export type Lang = 'es' | 'en';

export const author = 'Carlos Pérez';
export const links = {
  github: 'https://github.com/carlosPv-12',
  linkedin: 'https://linkedin.com/in/carlos-p%C3%A9rez-vera',
};

export const slugs = {
  es: { articulo: 'articulos', writeup: 'writeups', projects: 'proyectos', about: 'sobre-mi' },
  en: { articulo: 'articles', writeup: 'writeups', projects: 'projects', about: 'about' },
} as const;

export const home = (lang: Lang) => (lang === 'es' ? '/' : '/en/');
export const path = (lang: Lang, ...parts: string[]) => home(lang) + parts.join('/') + '/';

// ---------- TU PROGRESO: cambia estos números cuando avances ----------
export const updated = '2026-12-30';
export const pins = [
  { es: 'Python', en: 'Python', done: 2, total: 10, unit: { es: (d: number, n: number) => `${d} de ${n} semanas`, en: (d: number, n: number) => `${d} of ${n} weeks` } },
  { es: 'Linux', en: 'Linux', done: 15, total: 34, unit: { es: (d: number, n: number) => `nivel ${d} de ${n}`, en: (d: number, n: number) => `level ${d} of ${n}` } },
  { es: 'Retos', en: 'Challenges', done: 4, total: 24, unit: { es: (d: number, n: number) => `${d} de ${n}`, en: (d: number, n: number) => `${d} of ${n}` } },
  { es: 'Web', en: 'Web', done: 0, total: 1, unit: { es: () => 'en marcha', en: () => 'in progress' } },
  { es: 'IA', en: 'AI', done: 0, total: 1, unit: { es: () => 'en marcha', en: () => 'in progress' } },
];

export const t = {
  es: {
    tagline: 'Ciberseguridad, inteligencia artificial y desarrollo',
    nav: { articulo: 'Artículos', writeup: 'Writeups', projects: 'Proyectos', about: 'Sobre mí' },
    headline: 'Aprendiendo a ser autodidacta',
    intro: 'Soy desarrollador. En 2027 estudio ciberseguridad e inteligencia artificial por mi cuenta, y lo cuento aquí.',
    hint: 'Baja y se desmonta. Sube y se vuelve a montar.',
    phrases: ['Cada pocos días, otro hackeo.', '¿Cómo lo han hecho?', 'Para saberlo hay\u00a0que desmontarlo.'],
    closing: 'Este blog va de eso: entender, no solo pedir.',
    pins: {
      title: 'Cinco piezas, cinco cosas por aprender',
      text: (day: string) => `Una cerradura se abre cuando todos los pines llegan a la línea. Los míos están donde están hoy, ${day}.`,
      hold: 'Mantén pulsado para levantarlos',
      top: (name: string) => `${name} es lo que más ha subido.`,
      zero: (names: string, n: number) => `${names} ${n > 1 ? 'siguen' : 'sigue'} abajo del todo.`,
      open: 'Abierta. Suelta y verás lo que me falta.',
      back: 'Han vuelto a su sitio. Con esto no hay atajos.',
      alt: 'Cerradura en corte con cinco pines a distinta altura',
      none: 'sin empezar',
    },
    year: 'El recorrido de 2027',
    done: 'Conseguido',
    latest: 'Lo último',
    read: 'Leer el artículo',
    all: 'Ver todos',
    projects: 'Lo que ya he construido',
    projectsIntro: 'Cosas que he construido o estoy construyendo.',
    about: 'Sobre mí',
    empty: {
      articulo: 'Todavía no hay artículos publicados.',
      writeup: 'Todavía no hay writeups. Un writeup explica paso a paso cómo resolví un reto de ciberseguridad; los primeros llegan en enero.',
      all: 'Todavía no hay publicaciones. Estoy preparando la primera.',
    },
    minutes: (n: number) => `${n} min de lectura`,
    draft: 'Borrador',
    contents: 'En este texto',
    back: 'Volver a',
    repo: 'Ver el código',
    skip: 'Saltar al contenido',
    other: 'English',
    footer: 'Solo pruebo ataques en laboratorios o donde tengo permiso.',
    notFound: 'Esta página no existe.',
  },
  en: {
    tagline: 'Cybersecurity, artificial intelligence and software',
    nav: { articulo: 'Articles', writeup: 'Writeups', projects: 'Projects', about: 'About' },
    headline: 'Learning to teach myself',
    intro: 'I am a developer. In 2027 I am studying cybersecurity and artificial intelligence on my own, and I write about it here.',
    hint: 'Scroll down and it comes apart. Scroll up and it goes back together.',
    phrases: ['Every few days, another hack.', 'How did they do\u00a0it?', 'To find out, take it apart.'],
    closing: 'That is what this blog is about: understanding, not just asking.',
    pins: {
      title: 'Five pieces, five things to learn',
      text: (day: string) => `A lock opens when every pin reaches the line. Mine are where they are today, ${day}.`,
      hold: 'Press and hold to lift them',
      top: (name: string) => `${name} has come up the most.`,
      zero: (names: string, n: number) => `${names} ${n > 1 ? 'are' : 'is'} still at the bottom.`,
      open: 'Open. Let go and you will see how far I have left.',
      back: 'Back where they were. There are no shortcuts here.',
      alt: 'Cutaway of a lock with five pins at different heights',
      none: 'not started',
    },
    year: 'The road through 2027',
    done: 'Done',
    latest: 'Latest',
    read: 'Read the article',
    all: 'See all',
    projects: 'What I have built so far',
    projectsIntro: 'Things I have built or I am building.',
    about: 'About me',
    empty: {
      articulo: 'No articles yet.',
      writeup: 'No writeups yet. A writeup explains step by step how I solved a security challenge; the first ones arrive in January.',
      all: 'Nothing published yet. I am working on the first post.',
    },
    minutes: (n: number) => `${n} min read`,
    draft: 'Draft',
    contents: 'On this page',
    back: 'Back to',
    repo: 'View the code',
    skip: 'Skip to content',
    other: 'Español',
    footer: 'I only test attacks in labs or where I have permission.',
    notFound: 'This page does not exist.',
  },
} as const;

// Recorrido del año, solo con el mes. Cuando consigas uno, añade `done: true`.
interface Milestone { done?: boolean; es: [string, string]; en: [string, string] }
export const milestones: Milestone[] = [
  { es: ['Enero', 'HackAsturIAs, mi primer hackatón del año'], en: ['January', 'HackAsturIAs, my first hackathon of the year'] },
  { es: ['Marzo', 'CJCA, ciberseguridad de nivel júnior'], en: ['March', 'CJCA, junior cybersecurity'] },
  { es: ['Mayo', 'CWES, seguridad de aplicaciones web'], en: ['May', 'CWES, web application security'] },
  { es: ['Junio', 'B2 First, el examen de inglés'], en: ['June', 'B2 First, the English exam'] },
  { es: ['Octubre', 'COAE, ataques a sistemas con IA'], en: ['October', 'COAE, attacking AI systems'] },
];

export const projects = [
  {
    name: 'TaskBoard',
    stack: ['.NET 10', 'Angular', 'SQL Server', 'Docker', 'MCP'],
    repo: '', // pon aquí la dirección si el repositorio es público
    es: 'La aplicación con la que organizo el día: horario, tareas, hábitos y gimnasio. La uso a diario en web y en Android.',
    en: 'The app I plan my day with: schedule, tasks, habits and gym. I use it daily on the web and on Android.',
  },
  {
    name: 'Metis',
    stack: ['Python', 'NASA Space Apps 2026'],
    repo: 'https://github.com/carlosPv-12/metis',
    es: 'Asistente de salud para astronautas que funciona sin conexión con la Tierra. Lo hicimos en equipo para el NASA Space Apps de 2026.',
    en: 'A health companion for astronauts that works with no link to Earth. We built it as a team for NASA Space Apps 2026.',
  },
  {
    name: '2GUEDER Groups',
    stack: ['Java 21', 'Spring Boot', 'Angular', 'PostgreSQL', 'Docker'],
    repo: '',
    es: 'Gestión de proyectos para grupos que trabajan como una banda. En pausa y a medio terminar.',
    en: 'Project management for groups that work like a band. Paused and half finished.',
  },
];

export const about = {
  es: {
    paragraphs: [
      'Soy Carlos, desarrollador. Acabo de terminar Desarrollo de Aplicaciones Multiplataforma.',
      'Vengo del desarrollo web y móvil. En 2027 quiero entender cómo se ataca un sistema, sobre todo los que usan inteligencia artificial, para poder protegerlo.',
      'Este blog es mi forma de aprender en público. Si algo está mal explicado o equivocado, escríbeme por LinkedIn.',
    ],
    toolsTitle: 'Con qué trabajo',
  },
  en: {
    paragraphs: [
      'I am Carlos, a developer. I have just finished a higher degree in Multiplatform Application Development.',
      'My background is web and mobile development. In 2027 I want to understand how systems are attacked, above all the ones that use artificial intelligence, so that I can protect them.',
      'This blog is how I learn in public. If something is wrong or badly explained, tell me on LinkedIn.',
    ],
    toolsTitle: 'What I work with',
  },
} as const;

export const tools = ['Java', 'Spring Boot', 'TypeScript', 'Angular', 'Python', 'PostgreSQL', 'MySQL', 'Docker', 'Linux'];

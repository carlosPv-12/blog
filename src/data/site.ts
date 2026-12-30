// Todo lo que querrás cambiar a menudo está aquí: textos, hitos y proyectos.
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

export const t = {
  es: {
    tagline: 'Seguridad ofensiva, inteligencia artificial y desarrollo',
    nav: { articulo: 'Artículos', writeup: 'Writeups', projects: 'Proyectos', about: 'Sobre mí' },
    headline: 'Aprendo a atacar y defender software e inteligencia artificial.',
    intro: 'Soy Carlos, desarrollador en Oviedo. En 2027 me formo en seguridad ofensiva e IA, y aquí publico lo que construyo, lo que rompo en laboratorios y lo que me cuesta entender.',
    cta: 'Ver mi ruta de 2027',
    route: 'Ruta 2027',
    routeIntro: 'Lo que quiero conseguir este año, con sus fechas. Lo iré marcando aquí.',
    fixed: 'Fecha fija',
    goal: 'Objetivo',
    done: 'Conseguido',
    today: 'Hoy',
    latest: 'Últimas publicaciones',
    projects: 'Proyectos',
    projectsIntro: 'Cosas que he construido o estoy construyendo.',
    about: 'Sobre mí',
    empty: {
      articulo: 'Todavía no hay artículos publicados. El primero cuenta mi plan para 2027.',
      writeup: 'Todavía no hay writeups. Un writeup explica paso a paso cómo resolví un reto de ciberseguridad; los primeros llegan en enero.',
      all: 'Todavía no hay publicaciones. Estoy preparando la primera.',
    },
    minutes: (n: number) => `${n} min de lectura`,
    draft: 'Borrador',
    contents: 'En este texto',
    back: 'Volver a',
    repo: 'Ver el código',
    skip: 'Saltar al contenido',
    theme: 'Cambiar entre tema claro y oscuro',
    other: 'English',
    footer: 'Las pruebas de seguridad que cuento aquí se hacen solo en laboratorios y sistemas con permiso.',
    notFound: 'Esta página no existe.',
  },
  en: {
    tagline: 'Offensive security, artificial intelligence and software',
    nav: { articulo: 'Articles', writeup: 'Writeups', projects: 'Projects', about: 'About' },
    headline: 'I am learning to attack and defend software and artificial intelligence.',
    intro: 'I am Carlos, a developer based in Oviedo, Spain. In 2027 I am training in offensive security and AI, and I publish here what I build, what I break in labs and what I struggle to understand.',
    cta: 'See my 2027 roadmap',
    route: '2027 roadmap',
    routeIntro: 'What I want to achieve this year, and when. I will tick it off here.',
    fixed: 'Fixed date',
    goal: 'Goal',
    done: 'Achieved',
    today: 'Today',
    latest: 'Latest posts',
    projects: 'Projects',
    projectsIntro: 'Things I have built or I am building.',
    about: 'About me',
    empty: {
      articulo: 'No articles yet. The first one explains my plan for 2027.',
      writeup: 'No writeups yet. A writeup explains step by step how I solved a security challenge; the first ones arrive in January.',
      all: 'Nothing published yet. I am working on the first post.',
    },
    minutes: (n: number) => `${n} min read`,
    draft: 'Draft',
    contents: 'On this page',
    back: 'Back to',
    repo: 'View the code',
    skip: 'Skip to content',
    theme: 'Switch between light and dark theme',
    other: 'Español',
    footer: 'Any security testing described here is done only on labs and systems with permission.',
    notFound: 'This page does not exist.',
  },
} as const;

// Ruta 2027. `fixed: true` = fecha oficial; el resto son objetivos.
// Cuando consigas uno, añade `done: true`.
interface Milestone { date: string; fixed: boolean; done?: boolean; es: string[]; en: string[] }
export const milestones: Milestone[] = [
  { date: '2027-01-30', fixed: true, es: ['HackAsturIAs', 'Hackatón en Oviedo'], en: ['HackAsturIAs', 'Hackathon in Oviedo'] },
  { date: '2027-03-19', fixed: false, es: ['Certificación CJCA', 'Ciberseguridad júnior, de Hack The Box'], en: ['CJCA certification', 'Junior cybersecurity, by Hack The Box'] },
  { date: '2027-05-15', fixed: false, es: ['Certificación CWES', 'Seguridad de aplicaciones web'], en: ['CWES certification', 'Web application security'] },
  { date: '2027-06-19', fixed: true, es: ['B2 First', 'Examen de inglés de Cambridge'], en: ['B2 First', 'Cambridge English exam'] },
  { date: '2027-10-15', fixed: false, es: ['Certificación COAE', 'Seguridad ofensiva de la IA'], en: ['COAE certification', 'Offensive AI security'] },
  { date: '2027-11-15', fixed: false, es: ['NASA Space Apps y AsturCON', 'Hackatón y primera charla'], en: ['NASA Space Apps and AsturCON', 'Hackathon and first talk'] },
];

export const projects = [
  {
    name: 'TaskBoard',
    stack: ['.NET 10', 'Angular', 'SQL Server', 'Docker', 'MCP'],
    repo: '', // pon aquí la dirección si el repositorio es público
    es: { state: 'En uso diario', text: 'Mi aplicación para el horario, las tareas, los hábitos y los entrenamientos, en web y Android. Un conector MCP (protocolo que enlaza una IA con una aplicación) permite a un asistente organizar el día conmigo.' },
    en: { state: 'In daily use', text: 'My app for schedule, tasks, habits and workouts, on web and Android. An MCP connector (a protocol that links an AI to an app) lets an assistant plan the day with me.' },
  },
  {
    name: '2GUEDER Groups',
    stack: ['Java 21', 'Spring Boot', 'Angular', 'PostgreSQL', 'Docker'],
    repo: '',
    es: { state: 'En pausa, pendiente de terminar', text: 'Gestión de proyectos para grupos que trabajan como una banda: prioridades, tablero, calendario, tiempo real y un asistente con IA. Cuando lo termine publicaré el caso de estudio completo.' },
    en: { state: 'Paused, to be finished', text: 'Project management for groups that work like a band: priorities, board, calendar, real time updates and an AI assistant. A full case study will follow once it is done.' },
  },
  {
    name: 'NASA Space Apps 2026',
    stack: ['Hackatón en equipo'],
    repo: '',
    es: { state: 'Noviembre de 2026', text: 'Software para vigilar la salud de astronautas, hecho con mi equipo en el hackatón de la NASA.' },
    en: { state: 'November 2026', text: 'Astronaut health monitoring software, built with my team at the NASA hackathon.' },
  },
];

export const about = {
  es: {
    paragraphs: [
      'Soy desarrollador, titulado en Desarrollo de Aplicaciones Multiplataforma por el IES Monte Naranco, en Oviedo.',
      'Vengo del desarrollo web y móvil, y en 2027 quiero especializarme en seguridad ofensiva aplicada a la inteligencia artificial: saber cómo se ataca un sistema para poder protegerlo.',
      'Este blog es mi forma de aprender en público. Si algo está mal explicado o equivocado, escríbeme por LinkedIn.',
    ],
    toolsTitle: 'Con qué trabajo',
  },
  en: {
    paragraphs: [
      'I am a developer with a higher degree in Multiplatform Application Development from IES Monte Naranco, in Oviedo, Spain.',
      'My background is web and mobile development. In 2027 I want to specialise in offensive security applied to artificial intelligence: knowing how a system is attacked in order to protect it.',
      'This blog is how I learn in public. If something is wrong or badly explained, tell me on LinkedIn.',
    ],
    toolsTitle: 'What I work with',
  },
} as const;

export const tools = ['Java', 'Spring Boot', 'TypeScript', 'Angular', 'Python', 'PostgreSQL', 'MySQL', 'Docker', 'Linux (WSL y Kali)'];

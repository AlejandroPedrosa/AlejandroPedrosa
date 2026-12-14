// Todo el contenido del portfolio vive acá. Editá este archivo para actualizarlo.
import photo from '../assets/apedrosa.jpg'

export const profile = {
  name: 'Alejandro Pedrosa',
  handle: 'apedrosa',
  title: 'Software Engineer',
  roles: ['Software Engineer', 'DevSecOps', 'AI Engineer', 'Mobile Software Engineer'],
  location: 'Córdoba, Argentina',
  photo,
  bio: [
    'Soy Software Engineer con más de 4 años construyendo productos digitales de punta a punta: apps mobile publicadas en App Store y Play Store, plataformas web con React y Next.js, y la infraestructura que las sostiene en la nube.',
    'Mi diferencial es unir desarrollo y seguridad. Gestioné el área de ciberseguridad de una software factory: escribí políticas ISO 27001 y planes de respuesta ante incidentes, evalué riesgos con NIST CSF, configuré un SIEM sobre AWS y llevé adelante campañas internas de phishing. Esa mirada DevSecOps la aplico en cada producto que construyo.',
    'Hoy sumo inteligencia artificial a mi caja de herramientas: desarrollé una app que traduce documentos legales con IA, me formo en agentes, evals y Model Context Protocol, y uso Claude Code para acelerar el desarrollo sin resignar calidad.',
    'Lideré un equipo mobile, migré una app completa de Ionic a React Native y trabajé con clientes de Estados Unidos. Me gusta tomar decisiones técnicas, aprender rápido y entregar soluciones con impacto real.',
  ],
  // Fecha de inicio de tu carrera, se usa para calcular los años de experiencia.
  careerStart: '2021-02-01',
  links: {
    email: 'alejandro.pedrosa00@gmail.com',
    linkedin: 'https://www.linkedin.com/in/a-pedrosa/',
    github: 'https://github.com/AlejandroPedrosa',
    whatsapp: 'https://api.whatsapp.com/send?phone=543517512778',
  },
  // Ruta a un CV en /public (por ejemplo '/cv-alejandro-pedrosa.pdf'). null oculta el botón.
  cv: null,
}

// Experiencia laboral, de la más reciente a la más antigua.
export const experience = [
  {
    company: 'Caramel Point',
    role: 'Software Engineer',
    start: '2025-11-01',
    end: null,
    location: 'Córdoba, Argentina',
    summary: 'Desarrollo de Bezza, la billetera virtual del Banco de Córdoba.',
    highlights: [],
    stack: [],
  },
  {
    company: 'IbisDev',
    role: 'Cybersecurity Consultant',
    start: '2023-10-01',
    end: '2025-11-01',
    location: '',
    summary: '',
    highlights: [
      'Gestión del área de ciberseguridad y campañas internas de phishing.',
      'Elaboración de políticas ISO 27001 y planes de respuesta ante incidentes.',
      'Evaluación de riesgos y amenazas con NIST CSF.',
      'Configuración de un SIEM sobre infraestructura en AWS.',
    ],
    stack: ['ISO 27001', 'NIST CSF', 'SIEM', 'AWS'],
  },
  {
    company: 'IbisDev',
    role: 'Fullstack Developer',
    start: '2023-02-01',
    end: '2025-11-01',
    location: '',
    summary: '',
    highlights: [
      'Desarrollo de interfaces web y mobile con React Native (Expo) y Next.js.',
      'Construcción de una extensión de Google Chrome.',
      'Desarrollo end to end de un proyecto para un cliente de Estados Unidos.',
      'Colaboración en decisiones de producto y diseño UI/UX.',
    ],
    stack: ['React Native', 'Expo', 'Next.js', 'Chrome Extensions'],
  },
  {
    company: 'GLooUDS',
    role: 'React Native Developer',
    start: '2022-02-01',
    end: '2023-02-01',
    location: '',
    summary: '',
    highlights: [
      'Desarrollo de una app de gestión deportiva para clubes de fútbol argentinos.',
      'Migración de la app de Ionic a React Native.',
      'Liderazgo del equipo mobile y publicación en App Store y Play Store.',
    ],
    stack: ['React Native', 'JavaScript', 'Redux', 'Ionic'],
  },
]

export const education = [
  { school: 'Universidad Tecnológica Nacional (UTN)', title: 'Tecnicatura Universitaria en Programación', date: '2025 – actualidad' },
  { school: 'Universidad Blas Pascal', title: 'Diplomatura en Ciberseguridad', date: '2022 – 2023' },
]

// Certificaciones y badges, con link de verificación.
export const certifications = [
  {
    issuer: 'Cisco',
    title: 'Junior Cybersecurity Analyst Career Path',
    date: 'dic 2026',
    url: 'https://www.credly.com/badges/8d57a591-e2fd-4a6f-937c-eed1577da4de',
  },
  {
    issuer: 'Claude Academy',
    title: 'Introduction to Model Context Protocol',
    date: 'dic 2026',
    url: 'https://academy.claude.com/verify/7e6f1e1ab9a261b9e9fbf1c58853b618',
  },
  {
    issuer: 'Claude Academy',
    title: 'Introduction to Evals',
    date: 'dic 2026',
    url: 'https://academy.claude.com/verify/4a8b4ec552d0f37c2512c3aa56ee58e7',
  },
  {
    issuer: 'Claude Academy',
    title: 'Claude Code in Action',
    date: 'dic 2026',
    url: 'https://academy.claude.com/verify/ccf44081df2ebd790c50774d11e88e77',
  },
  {
    issuer: 'Claude Academy',
    title: 'Claude Code 101',
    date: 'dic 2026',
    url: 'https://academy.claude.com/verify/d87cae52682b3c5a67126d001612ee96',
  },
  {
    issuer: 'Claude Academy',
    title: 'Claude Platform 101',
    date: 'dic 2026',
    url: 'https://academy.claude.com/verify/c5ad9a2ab1ca9be3d81f8040fd6ebd24',
  },
  {
    issuer: 'Cisco',
    title: 'Introduction to Cybersecurity',
    date: 'dic 2021',
    url: 'https://www.credly.com/badges/08ef6b24-5223-43c9-8ca1-bb7cdc8b115f',
  },
]

export const skills = [
  { group: 'mobile', items: ['React Native', 'Expo', 'Swift', 'Kotlin', 'Java', 'Xcode', 'Android Studio', 'App Store / Play Store'] },
  { group: 'frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Three.js', 'Redux', 'Tailwind CSS', 'HTML / CSS'] },
  { group: 'backend', items: ['Node.js', 'Express', 'Python', 'REST APIs', 'PostgreSQL', 'MongoDB', 'MySQL', 'Firebase'] },
  { group: 'cloud-devops', items: ['AWS', 'GCP', 'Azure', 'Docker', 'GitHub Actions', 'CI/CD', 'Vercel', 'Linux', 'Git'] },
  { group: 'security', items: ['ISO 27001', 'NIST CSF', 'SIEM', 'OWASP Top 10', 'Respuesta a incidentes', 'Análisis de riesgos', 'Phishing awareness'] },
  { group: 'ai', items: ['Claude API', 'Claude Code', 'Model Context Protocol', 'Agentes de IA', 'RAG', 'Prompt engineering', 'Evals', 'OpenAI API'] },
]

export const languages = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'B1' },
  { name: 'Portugués', level: 'Básico' },
]

// Formulario de contacto con EmailJS (mismas claves que el portfolio anterior).
export const emailjsConfig = {
  serviceId: 'service_slmt1ue',
  templateId: 'template_5th0a9e',
  publicKey: 'SzpxuhCDYYUu3Zpqc',
}

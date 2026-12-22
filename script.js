// Menú móvil
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Modo oscuro con preferencia guardada
const themeToggle = document.getElementById('themeToggle');
const iconSun = document.getElementById('iconSun');
const iconMoon = document.getElementById('iconMoon');
const root = document.documentElement;
const storedTheme = localStorage.getItem('theme');

function applyTheme(theme) {
  // En íconos SVG la propiedad .hidden no existe: hay que usar el atributo.
  const dark = theme === 'dark';
  if (dark) root.setAttribute('data-theme', 'dark');
  else root.removeAttribute('data-theme');
  iconSun.toggleAttribute('hidden', dark);
  iconMoon.toggleAttribute('hidden', !dark);
}

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(storedTheme || (prefersDark ? 'dark' : 'light'));

themeToggle.addEventListener('click', () => {
  const isDark = root.getAttribute('data-theme') === 'dark';
  const next = isDark ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('theme', next);
});

// Animación de aparición al hacer scroll
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in-view'));
}

// Traducción español / inglés
// Cada texto en español (sin espacios extra) se mapea a su versión en inglés.
// Lo que no está acá (nombres propios, tecnologías) queda igual en ambos idiomas.
const EN = {
  // Navegación y botones
  'Inicio': 'Home',
  'Sobre mí': 'About me',
  'Experiencia': 'Experience',
  'Habilidades': 'Skills',
  'Proyectos': 'Projects',
  'Formación': 'Education',
  'Contacto': 'Contact',
  'Abrir menú': 'Open menu',
  'Cambiar tema': 'Toggle theme',

  // Encabezado
  'Hola, soy': "Hi, I'm",
  'Bajar': 'Scroll down',
  'Ver proyectos': 'View projects',
  'Descargar CV': 'Download CV',

  // Números destacados
  'Años de experiencia': 'Years of experience',


  // Experiencia
  'Desarrollador Full Stack': 'Full Stack Developer',
  'Laboratorio de Control de Calidad Dr. Alberto Graffigna (UCCuyo) · San Juan — Proyecto: SAL, Sistema de Seguimiento de Análisis de Laboratorio':
    'Dr. Alberto Graffigna Quality Control Laboratory (UCCuyo) · San Juan — Project: SAL, Laboratory Analysis Tracking System',
  'Desarrollo SAL, el sistema que reemplaza al software anterior del laboratorio y cubre el circuito completo: consulta del cliente, presupuesto, recepción de muestras, carga de resultados e informe final.':
    "I develop SAL, the system replacing the laboratory's previous software, covering the full workflow: client inquiry, quote, sample intake, results entry and final report.",
  'Diseñé el backend con ASP.NET Core (.NET 10) y Clean Architecture en 4 capas, con Entity Framework Core sobre PostgreSQL y autenticación JWT con permisos por rol.':
    'Designed the backend with ASP.NET Core (.NET 10) and a 4-layer Clean Architecture, using Entity Framework Core on PostgreSQL and JWT authentication with role-based permissions.',
  'Construí el frontend con React 19, TypeScript, Vite y Mantine, con navegación por área y búsqueda global.':
    'Built the frontend with React 19, TypeScript, Vite and Mantine, with area-based navigation and global search.',
  'Automaticé la importación de consultas que llegan por correo (IMAP) y el envío de presupuestos e informes por email (SMTP).':
    'Automated the import of inquiries received by email (IMAP) and the delivery of quotes and reports by email (SMTP).',
  'Implementé la generación de presupuestos, solicitudes e informes en PDF con firma digital y doble validación.':
    'Implemented PDF generation for quotes, service requests and reports, with digital signatures and two-step approval.',
  'Desarrollé un portal para clientes donde consultan el estado de sus muestras y descargan los informes aprobados.':
    'Developed a client portal where customers track their samples and download approved reports.',
  'Relevé requerimientos con el personal del laboratorio y documenté requisitos, casos de uso y la matriz de permisos por rol.':
    'Gathered requirements with laboratory staff and documented requirements, use cases and the role permission matrix.',

  // Habilidades
  'Lenguajes': 'Programming languages',
  'Datos & BI': 'Data & BI',
  'Desarrollo web & backend': 'Web & backend development',
  'Bases de datos': 'Databases',
  'Pruebas de software': 'Software Testing',
  'Inteligencia Artificial': 'Artificial Intelligence',
  'Agentes de IA': 'AI Agents',

  // Proyectos
  'Proyectos destacados': 'Featured projects',
  'Proyecto actual': 'Current project',
  'Sistema de Gestión — Laboratorios Graffigna': 'Management System — Laboratorios Graffigna',
  'App para empresa de transporte: trazabilidad de viajes de camiones y control del consumo de combustible por viaje, con reportes en Excel.':
    'App for a transport company: truck trip traceability and per-trip fuel consumption control, with Excel reports.',
  'App web instalable (PWA) para repartir gastos entre amigos. "Cuentas claras conservan amistades."':
    'Installable web app (PWA) to split expenses among friends. "Short accounts make long friends."',
  'Tienda online de botines de fútbol: API REST, sitio web y app móvil.':
    'Online store for football boots: REST API, website and mobile app.',
  'Sitio institucional con branding profesional para una empresa constructora.':
    'Corporate website with professional branding for a construction company.',
  'Landing visual con catálogo de productos.': 'Visual landing page with a product catalog.',
  'Diseño web para marca textil.': 'Web design for a clothing brand.',
  'Diseño visual': 'Visual Design',
  'Ver código': 'View code',
  'Ver app': 'View app',
  'Ver sitio': 'View site',

  // Formación
  'Educación': 'Academic background',
  'Cursos y certificaciones': 'Courses & certifications',
  'Inteligencia Artificial · Anthropic Academy': 'Artificial Intelligence · Anthropic Academy',
  'Desarrollo de software con Claude Code': 'Software development with Claude Code',
  'Integración de Claude en aplicaciones': 'Integrating Claude into applications',
  'Conexión de la IA con herramientas externas': 'Connecting AI to external tools',
  'Uso eficaz y responsable de la IA': 'Effective and responsible use of AI',
  'Idiomas': 'Languages',
  'Español': 'Spanish',
  'Inglés': 'English',
  'Nativo': 'Native',
  'Comprensión oral y escrita avanzada': 'Advanced listening and reading comprehension',

  // Contacto
  '¿Tenés un proyecto en mente o una oportunidad para conversar? Escribime.':
    'Have a project in mind or an opportunity to talk about? Get in touch.',
  'Disponible para nuevos desafíos profesionales': 'Available for new professional opportunities',
  'Analista Funcional': 'Functional Analyst',
  'Full Stack Semi Senior': 'Mid-level Full Stack Developer',
  'Remoto · Híbrido · Disponibilidad para relocalización': 'Remote · Hybrid · Open to relocation',
  'Conectar en LinkedIn': 'Connect on LinkedIn',
  'Conectemos': "Let's connect",

  // Perfil de IA y full stack (diciembre 2026)
  "Construyo software de punta a punta: hablo con el cliente, diseño la arquitectura, desarrollo y pruebo. Uso la IA donde resuelve un problema real, con reglas y personas que controlan lo que hace.": "I build software end to end: I talk to the client, design the architecture, write the code and test it. I use AI where it solves a real problem, with rules and people in control of what it does.",
  "Skills y herramientas": "Skills and tools",
  "Empresas": "Companies",
  "Técnico en Desarrollo de Software, recibido en la Universidad Católica de Cuyo, con más de 3 años construyendo software entre trabajo freelance y empleos. Hoy desarrollo un sistema de IA que lee tickets de combustible para una flota de unos 60 camiones, y soy el único desarrollador de SAL, el nuevo sistema de seguimiento de análisis del Laboratorio de Control de Calidad Dr. Alberto Graffigna (UCCuyo). Vengo del análisis funcional y el testing, así que empiezo por entender el problema y termino con pruebas que lo demuestran.": "Software Development Technician, graduated from Universidad Católica de Cuyo, with 3+ years building software across freelance work and employment. I am currently building an AI system that reads fuel tickets for a fleet of about 60 trucks, and I am the sole developer of SAL, the new analysis tracking system for the Dr. Alberto Graffigna Quality Control Laboratory (UCCuyo). I come from functional analysis and testing, so I start by understanding the problem and finish with tests that prove it is solved.",
  "Aplicaciones con LLMs: extracción de datos, validación y revisión humana": "LLM applications: data extraction, validation and human review",
  "Desarrollo full stack con C#/.NET, Python, React y bases SQL": "Full stack development with C#/.NET, Python, React and SQL databases",
  "Relevamiento con el cliente, casos de uso y criterios de aceptación": "Requirements with the client, use cases and acceptance criteria",
  "Tests automatizados, Docker y CI con GitHub Actions": "Automated tests, Docker and CI with GitHub Actions",
  "Octubre 2026 — Presente": "October 2026 — Present",
  "Desarrollo, en solitario, un sistema de IA que elimina la carga manual de tickets de combustible de una flota de unos 60 camiones.": "Building, on my own, an AI system that removes manual entry of fuel tickets for a fleet of about 60 trucks.",
  "OCR y Claude con visión convierten la foto del ticket en datos estructurados, que se validan con Pydantic antes de guardarse.": "OCR and Claude vision turn each ticket photo into structured data, validated with Pydantic before it is saved.",
  "El sistema calcula el consumo por camión, avisa cuando supera lo normal de la ruta y compara cada ticket con el GPS.": "The system computes consumption per truck, warns when it exceeds the normal level for the route and checks each ticket against the GPS.",
  "Julio 2025 — Enero 2026": "July 2025 — January 2026",
  "Desarrollador de Software – Datos y QA": "Software Developer – Data & QA",
  "Armé más de 40 reportes en SQL y Power BI para seguir los materiales en obra, que la gerencia usa a diario.": "Built 40+ SQL and Power BI reports to track on-site materials, used daily by management.",
  "Validé unos 50 reportes de proyecto y definí criterios de aceptación para los módulos nuevos.": "Validated about 50 project reports and defined acceptance criteria for new modules.",
  "Documenté reuniones y requerimientos en Active Collab.": "Documented meetings and requirements in Active Collab.",
  "Junio 2025 — Agosto 2025": "June 2025 — August 2025",
  "Desarrollador de Software – QA y automatización": "Software Developer – QA & Test Automation",
  "EDUGE · Plataforma escolar de la provincia de San Juan": "EDUGE · San Juan provincial school platform",
  "Me encargué de todas las pruebas de un sistema con unas 100 escuelas y unos 20.000 usuarios.": "Owned all testing of a system with about 100 schools and about 20,000 users.",
  "Hice pruebas funcionales y automatizadas, y validé los datos antes de cada pase a producción.": "Ran functional and automated tests, and validated the data before every production release.",
  "Octubre 2024 — Diciembre 2025": "October 2024 — December 2025",
  "Desarrollador de Software – Analista Funcional": "Software Developer – Functional Analyst",
  "Diseñé la arquitectura y los métodos principales de una aplicación de gestión de costos para una constructora.": "Designed the architecture and core methods of a cost management application for a construction company.",
  "Relevé requerimientos con usuarios clave y escribí los casos de uso para validar el sistema.": "Gathered requirements with key users and wrote the use cases to validate the system.",
  "Participé en la actualización del sistema de monitoreo de DISEI.": "Took part in the upgrade of DISEI's monitoring system.",
  "Casos de uso": "Use cases",
  "Desarrollador de Software Freelance": "Freelance Software Developer",
  "Pequeños negocios y particulares · San Juan": "Small businesses and individuals · San Juan",
  "Desarrollé proyectos a medida: relevamiento con cada cliente, desarrollo, entrega y soporte.": "Delivered custom projects: requirements with each client, development, delivery and support.",
  "Desarrollo web": "Web development",
  "Soporte": "Support",
  "Febrero 2026 — Presente": "February 2026 — Present",
  "Visión y OCR": "Vision & OCR",
  "Salidas estructuradas": "Structured outputs",
  "Testing, DevOps & Documentación": "Testing, DevOps & Documentation",
  "Agente de IA para un laboratorio: lee mensajes de clientes y pide acciones, y una persona aprueba las importantes. Las reglas viven en el servidor, no en el prompt. Datos ficticios.": "AI agent for a laboratory: it reads client messages and requests actions, and a person approves the important ones. The rules live on the server, not in the prompt. Fictional data.",
  "De la foto de un ticket de combustible a datos validados, con alertas de consumo y revisión humana para las lecturas dudosas. Datos sintéticos.": "From a photo of a fuel ticket to validated data, with consumption alerts and human review for doubtful reads. Synthetic data.",
  "E-commerce y servicio de pagos: dos microservicios con Clean Architecture, pagos que no se duplican y 40 tests automatizados.": "E-commerce and payment service: two microservices with Clean Architecture, payments that never run twice and 40 automated tests.",
  "El sistema que reemplaza al software anterior del laboratorio, desde la consulta del cliente hasta el informe firmado. Soy el único desarrollador: relevamiento, arquitectura, desarrollo y pruebas.": "The system that replaces the laboratory's previous software, from the client's inquiry to the signed report. I am the sole developer: requirements, architecture, development and testing.",
  "Técnico en Desarrollo de Software": "Associate Degree in Software Development",
  "Egresado · 2024 — 2026": "Graduated · 2024 — 2026",
  "B1 avanzado (B1+)": "Upper B1 (B1+)",
  "Desarrollador .NET": ".NET Developer",
  "Desarrollador Python": "Python Developer",
  "AI Engineer · Desarrollador Full Stack": "AI Engineer · Full Stack Developer",
};

const metaDescription = document.querySelector('meta[name="description"]');
const META = {
  es: { title: document.title, description: metaDescription.content },
  en: {
    title: 'Mathias Misael Gimenez | Portfolio',
    description: 'Mathias Misael Gimenez — AI Engineer and Full Stack Developer. LLM applications (Python, FastAPI, Claude) and systems in C#/.NET, React and Node.js.',
  },
};

const clean = (text) => text.replace(/\s+/g, ' ').trim();

// Guardamos cada texto traducible con su versión original y la traducida,
// respetando los espacios de alrededor para no romper el diseño.
const translatable = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  const key = clean(node.nodeValue);
  if (key && EN[key]) {
    const [, before, , after] = node.nodeValue.match(/^(\s*)([\s\S]*?)(\s*)$/);
    translatable.push({ node, es: node.nodeValue, en: before + EN[key] + after });
  }
}

const labelled = [...document.querySelectorAll('[aria-label]')]
  .filter((el) => EN[el.getAttribute('aria-label')])
  .map((el) => ({ el, es: el.getAttribute('aria-label') }));

const langToggle = document.getElementById('langToggle');

function applyLang(lang) {
  const en = lang === 'en';
  translatable.forEach((t) => { t.node.nodeValue = en ? t.en : t.es; });
  labelled.forEach((l) => l.el.setAttribute('aria-label', en ? EN[l.es] : l.es));
  document.title = META[lang].title;
  metaDescription.content = META[lang].description;
  root.setAttribute('lang', lang);
  langToggle.textContent = en ? 'ES' : 'EN';
  langToggle.setAttribute('aria-label', en ? 'Cambiar a español' : 'Switch to English');
  document.getElementById('cvLink').href = en ? 'assets/CV_Mathias_Gimenez_EN.pdf' : 'assets/CV_Mathias_Gimenez.pdf';
  document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
}

// Idioma inicial: ?lang=en en la URL, después la elección guardada,
// y si no hay nada, el idioma del navegador.
function readStoredLang() {
  try { return localStorage.getItem('lang'); } catch { return null; }
}
const urlLang = new URLSearchParams(location.search).get('lang');
const browserLang = (navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en';
let currentLang = ['es', 'en'].includes(urlLang) ? urlLang : readStoredLang() || browserLang;
if (!['es', 'en'].includes(currentLang)) currentLang = 'es';
applyLang(currentLang);

langToggle.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'es' : 'en';
  applyLang(currentLang);
  try { localStorage.setItem('lang', currentLang); } catch { /* sin almacenamiento: no pasa nada */ }
});

// ===================================================
// Movimiento
// ===================================================
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Rol que se escribe y se borra solo, en el idioma elegido
const ROLES = {
  es: ['AI Engineer', 'Desarrollador Full Stack', 'Desarrollador Python', 'Desarrollador .NET'],
  en: ['AI Engineer', 'Full Stack Developer', 'Python Developer', '.NET Developer'],
};
const typedRole = document.getElementById('typedRole');
let typingTimer;

function startTyping() {
  clearTimeout(typingTimer);
  const roles = ROLES[currentLang];
  if (reduceMotion) {
    typedRole.textContent = roles[0];
    return;
  }
  let word = 0;
  let chars = roles[0].length;
  let deleting = true;
  typedRole.textContent = roles[0];

  function step() {
    if (deleting) {
      chars -= 1;
      if (chars === 0) {
        deleting = false;
        word = (word + 1) % roles.length;
      }
    } else {
      chars += 1;
    }
    typedRole.textContent = roles[word].slice(0, chars);

    let delay = deleting ? 45 : 85;
    if (!deleting && chars === roles[word].length) {
      deleting = true;
      delay = 2200; // pausa con la palabra completa
    } else if (!deleting && chars === 0) {
      delay = 300;
    }
    typingTimer = setTimeout(step, delay);
  }
  typingTimer = setTimeout(step, 2600);
}

startTyping();
document.addEventListener('langchange', startTyping);

// Las tarjetas de cada grilla aparecen una detrás de otra
document.querySelectorAll('.highlights, .skills-groups, .projects-grid, .formacion-grid, .stats')
  .forEach((grid) => {
    grid.classList.add('stagger');
    [...grid.children].forEach((child, i) => child.style.setProperty('--i', i));
  });

// Números que cuentan desde 0 al aparecer
function countUp(el) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  if (reduceMotion) return;
  const duration = 1400;
  const start = performance.now();
  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (progress < 1) requestAnimationFrame(frame);
  }
  el.textContent = '0' + suffix;
  requestAnimationFrame(frame);
}

const statsEl = document.querySelector('.stats');
if (statsEl && 'IntersectionObserver' in window) {
  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      statsEl.querySelectorAll('.stat-num').forEach(countUp);
      statsObserver.disconnect();
    }
  }, { threshold: 0.5 });
  statsObserver.observe(statsEl);
}

// Barra de progreso, navbar al bajar y botón flotante de LinkedIn
const progressBar = document.getElementById('scrollProgress');
const navbar = document.querySelector('.navbar');
const liFab = document.getElementById('liFab');
const hero = document.getElementById('inicio');
let ticking = false;

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? window.scrollY / max : 0;
  progressBar.style.transform = `scaleX(${progress})`;
  navbar.classList.toggle('scrolled', window.scrollY > 10);
  liFab.classList.toggle('visible', window.scrollY > hero.offsetHeight * 0.6);
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(onScroll);
    ticking = true;
  }
}, { passive: true });
onScroll();

// Marca en el menú la sección que se está viendo
const navAnchors = [...navLinks.querySelectorAll('a')];
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('header[id], section[id]').forEach((sec) => sectionObserver.observe(sec));
}

// Tarjetas de proyecto: se inclinan y se iluminan siguiendo el mouse
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
document.querySelectorAll('.project').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);
    if (reduceMotion || !finePointer) return;
    const rotateY = ((x / rect.width) - 0.5) * 8;
    const rotateX = (0.5 - (y / rect.height)) * 8;
    card.classList.add('tilting');
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.classList.remove('tilting');
    card.style.transform = '';
  });
});

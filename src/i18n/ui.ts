export const languages = { es: "Español", en: "English" } as const
export type Lang = keyof typeof languages
export const defaultLang: Lang = "es"

const es = {
  "meta.title": "Diego Molina - Ingeniero Civil en Informática, full-stack",
  "meta.description":
    "Porfolio de Diego Molina, Ingeniero Civil en Informática de Osorno, Chile. Desarrollo full-stack, aplicaciones de escritorio con IA local, herramientas de ciberseguridad y servicios informáticos.",
  "meta.siteName": "Diego Molina · Porfolio",
  "meta.jobTitle": "Ingeniero Civil en Informática",

  "nav.experience": "Experiencia",
  "nav.projects": "Proyectos",
  "nav.services": "Servicios",
  "nav.about": "Sobre mí",
  "nav.contact": "Contacto",
  "nav.skip": "Saltar al contenido",

  "lang.switch": "Ver en inglés",

  "theme.choose": "Elige el tema",
  "theme.light": "Claro",
  "theme.dark": "Oscuro",
  "theme.system": "Sistema",

  "hero.avatarAlt": "Diego Molina",
  "hero.available": "Disponible para trabajar",
  "hero.greeting": "Hola, soy",
  "hero.role": "Ingeniero Civil en Informática",
  "hero.from": "de Osorno, Chile",
  "hero.summary":
    "Desarrollo software full-stack, aplicaciones de escritorio con IA local y herramientas de **ciberseguridad**.",
  "hero.seeking": 
    "Busco jornada completa en desarrollo de software, gestión de TI o ciberseguridad, en remoto o presencial. Vivo en Osorno y puedo trasladarme a Santiago u otra ciudad.",
  "hero.linksLabel": "Redes sociales y contacto",
  "hero.contact": "Contáctame",
  "hero.servicesQuestion": "¿Necesitas un servicio informático?",
  "hero.servicesLink": "Ver servicios",
  "cv.label": "Currículum",
  "cv.href": "/CV-Diego-Molina.pdf",

  "experience.title": "Experiencia laboral",

  "projects.title": "Proyectos",
  "projects.code": "Código",
  "projects.demo": "Ver demo",
  "projects.experiments": "Experimentos",
  "projects.readMore": "Leer más",
  "projects.readLess": "Leer menos",

  "services.title": "Servicios",
  "services.intro":
    "Trabajos independientes para tu casa, oficina o negocio, en Osorno o a distancia.",
  "services.proof": "Ejemplos:",
  "services.cta":
    "Cuéntame qué necesitas, en qué ciudad estás y para cuándo, y te respondo con una propuesta.",
  "services.subject": "Consulta por un servicio",
  "services.ctaButton": "Escríbeme",

  "about.title": "Sobre mí",
  "about.photoAlt": "Diego Molina al aire libre, con lentes y polerón celeste",
  "about.p1":
    "Me llamo Diego Gabriel Molina Rodríguez, de ahí el **mr-dieggo** que vas a ver en mis redes. Soy **Ingeniero Civil en Informática** de la Universidad de Los Lagos y me muevo entre el desarrollo de software, la infraestructura de TI y la ciberseguridad.",
  "about.p2":
    "En mi práctica en el Juzgado de Familia de Osorno **desarrollé, junto a un compañero, un gestor de inventario web** que el tribunal usa hoy y un transcriptor con IA que corre sin conexión, para que el audio de las causas nunca salga del computador. Mi proyecto de título, **PICIR**, analiza y protege redes internas.",
  "about.p3":
    "En **gestión de TI**, hoy dirijo el producto y el proceso de desarrollo de Pide Sano. Antes coordiné la logística de las Olimpiadas de Química en tres regiones y capacité a funcionarios del juzgado.",
  "about.p4":
    "Antes de programar ya trabajaba con audio: edité y mastericé para Radio La Mega y luego me encargué de la **producción técnica y las transmisiones en vivo** del Rodeo Río Rahue. En 2025 presidí el TRICEL de mi carrera, el tribunal estudiantil que organiza la elección de la directiva, y conduje el proceso que permitió **constituir su Centro de Estudiantes**.",

  "education.title": "Formación",
  "education.languages": "Idiomas",
  "education.certifications": "Certificaciones",
  "education.thesisLink": "Ver PICIR en proyectos",

  "contact.title": "Contacto",
  "contact.lead": "¿Tienes un puesto o un proyecto en mente? Escríbeme y conversemos.",
  "contact.phone": "Si prefieres hablar por teléfono, pídeme el número en el correo.",
  "contact.copy": "Copiar correo",
  "contact.copied": "Correo copiado",
  "contact.copyFailed": "No se pudo copiar: el correo quedó seleccionado para que lo copies",
  "contact.otherLabel": "Otras formas de contacto",

  "footer.madeWith": "Hecho con",
  "footer.love": "cariño",
  "footer.template": "a partir de la plantilla de",

  "notFound.metaTitle": "Página no encontrada · Diego Molina",
  "notFound.metaDescription": "Esta dirección no existe en el porfolio de Diego Molina.",
  "notFound.title": "Esta página no existe",
  "notFound.text":
    "Puede que el enlace esté mal escrito o que la página se haya movido. Todo lo que hay en el porfolio está en la página de inicio.",
  "notFound.back": "Volver al inicio",
}

export type UIKey = keyof typeof es

// Typed against the Spanish keys: astro check fails if a translation is missing
const en: Record<UIKey, string> = {
  "meta.title": "Diego Molina - Computer Engineer and full-stack developer",
  "meta.description":
    "Portfolio of Diego Molina, a Computer Engineer from Osorno, Chile. Full-stack development, desktop apps with local AI, cybersecurity tools and IT services.",
  "meta.siteName": "Diego Molina · Portfolio",
  "meta.jobTitle": "Computer Engineer",

  "nav.experience": "Experience",
  "nav.projects": "Projects",
  "nav.services": "Services",
  "nav.about": "About",
  "nav.contact": "Contact",
  "nav.skip": "Skip to content",

  "lang.switch": "View in Spanish",

  "theme.choose": "Choose a theme",
  "theme.light": "Light",
  "theme.dark": "Dark",
  "theme.system": "System",

  "hero.avatarAlt": "Diego Molina",
  "hero.available": "Open to work",
  "hero.greeting": "Hi, I'm",
  "hero.role": "Computer Engineer",
  "hero.from": "from Osorno, Chile",
  "hero.summary":
    "I build full-stack software, desktop apps with local AI and **cybersecurity** tools.",
  "hero.seeking": 
    "Looking for a full-time role in software development, IT management or cybersecurity, remote or on-site. I live in Osorno and can relocate to Santiago or another city.",
  "hero.linksLabel": "Social links and contact",
  "hero.contact": "Contact me",
  "hero.servicesQuestion": "Need IT services?",
  "hero.servicesLink": "See services",
  "cv.label": "Résumé",
  "cv.href": "/CV-Diego-Molina-EN.pdf",

  "experience.title": "Work experience",

  "projects.title": "Projects",
  "projects.code": "Code",
  "projects.demo": "Live demo",
  "projects.experiments": "Experiments",
  "projects.readMore": "Read more",
  "projects.readLess": "Read less",

  "services.title": "Services",
  "services.intro":
    "Freelance work for your home, office or business, in Osorno or remotely.",
  "services.proof": "Examples:",
  "services.cta":
    "Tell me what you need, which city you're in and by when, and I'll reply with a proposal.",
  "services.subject": "Service inquiry",
  "services.ctaButton": "Email me",

  "about.title": "About me",
  "about.photoAlt": "Diego Molina outdoors, wearing glasses and a light blue sweatshirt",
  "about.p1":
    "My name is Diego Gabriel Molina Rodríguez, hence the **mr-dieggo** you'll see on my profiles. I'm a **Computer Engineer** from Universidad de Los Lagos, and I work across software development, IT infrastructure and cybersecurity.",
  "about.p2":
    "During my internship at the Family Court of Osorno I worked with a teammate to **build a web inventory manager** the court uses today and an AI transcriber that runs offline, so case audio never leaves the computer. My thesis project, **PICIR**, analyzes and protects internal networks.",
  "about.p3":
    "In **IT management**, I currently lead the product and the development process at Pide Sano. Before that I coordinated the logistics of the Chemistry Olympiad across three regions and trained staff at the court.",
  "about.p4":
    "Before programming I already worked with audio: I edited and mastered for Radio La Mega and later ran the **technical production and live streams** for Rodeo Río Rahue. In 2025 I chaired my program's TRICEL, the student electoral board that runs the election of its leadership, and led the process that **established its Student Council**.",

  "education.title": "Education",
  "education.languages": "Languages",
  "education.certifications": "Certifications",
  "education.thesisLink": "See PICIR in projects",

  "contact.title": "Contact",
  "contact.lead": "Have a role or a project in mind? Email me and let's talk.",
  "contact.phone": "If you'd rather talk on the phone, ask for my number by email.",
  "contact.copy": "Copy email",
  "contact.copied": "Email copied",
  "contact.copyFailed": "Couldn't copy: the email is selected so you can copy it",
  "contact.otherLabel": "Other ways to reach me",

  "footer.madeWith": "Made with",
  "footer.love": "love",
  "footer.template": "from the template by",

  "notFound.metaTitle": "Page not found · Diego Molina",
  "notFound.metaDescription": "This address doesn't exist on Diego Molina's portfolio.",
  "notFound.title": "This page doesn't exist",
  "notFound.text":
    "The link may be misspelled or the page may have moved. Everything in the portfolio is on the home page.",
  "notFound.back": "Back to home",
}

export const ui = { es, en } satisfies Record<Lang, Record<UIKey, string>>

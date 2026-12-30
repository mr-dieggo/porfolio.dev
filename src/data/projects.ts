import type { Localized } from "@/i18n/types"

export type TagKey =
  | "NEXT"
  | "TAILWIND"
  | "PYTHON"
  | "QT"
  | "REACT"
  | "NODE"
  | "EXPRESS"
  | "MYSQL"
  | "TYPESCRIPT"
  | "ASTRO"
  | "GO"
  | "EXPO"
  | "POSTGRESQL"
  | "VITE"
  | "GOOGLECLOUD"
  | "SQLITE"
  | "DOCKER"
  | "FFMPEG"
  | "NMAP"
  | "PARAMIKO"
  | "FLET"
  | "WHISPER"
  | "CLOUDFLARE"

/** Plain tag names, for the Markdown and llms.txt versions of the site */
export const tagNames: Record<TagKey, string> = {
  NEXT: "Next.js",
  TAILWIND: "Tailwind CSS",
  PYTHON: "Python",
  QT: "PySide6 (Qt)",
  REACT: "React",
  NODE: "Node.js",
  EXPRESS: "Express",
  MYSQL: "MySQL",
  TYPESCRIPT: "TypeScript",
  ASTRO: "Astro",
  GO: "Go",
  EXPO: "Expo",
  POSTGRESQL: "PostgreSQL",
  VITE: "Vite",
  GOOGLECLOUD: "Google Cloud",
  SQLITE: "SQLite",
  DOCKER: "Docker",
  FFMPEG: "FFmpeg",
  NMAP: "Nmap",
  PARAMIKO: "Paramiko",
  FLET: "Flet",
  WHISPER: "whisper.cpp",
  CLOUDFLARE: "Cloudflare Workers",
}

export interface ProjectEntry {
  /** Anchor on the page, the same in both languages */
  id: string
  title: Localized
  description: Localized
  /** Cover image per language (the covers carry text) */
  image?: Localized
  tags: TagKey[]
  link?: string
  /** Text of the link button, when it is not a demo */
  linkLabel?: Localized
  github?: string
  note?: Localized
  experiment?: boolean
}

export const projects = [
  {
    id: "pide-sano",
    title: {
      es: "Pide Sano - Delivery solo de comida saludable",
      en: "Pide Sano - Healthy-only food delivery",
    },
    description: {
      es: "Marketplace de delivery donde solo se vende comida saludable, con un piloto previsto en Osorno. Monorepo con una API en Go, tres apps en Expo (comercios, repartidores y clientes), tres aplicaciones web en Next.js (consola de operaciones, portal de comercios y sitio público) e infraestructura como código para Google Cloud con Terraform.",
      en: "Delivery marketplace that only sells healthy food, with a pilot planned in Osorno. Monorepo with a Go API, three Expo apps (merchants, couriers and customers), three Next.js web applications (operations console, merchant portal and public website) and infrastructure as code for Google Cloud with Terraform.",
    },
    image: { es: "/projects/pide-sano.svg", en: "/projects/pide-sano.en.svg" },
    tags: ["GO", "EXPO", "NEXT", "POSTGRESQL", "GOOGLECLOUD"],
    note: {
      es: "Cofundador · en desarrollo · repositorio privado",
      en: "Co-founder · in development · private repository",
    },
  },
  {
    id: "picir",
    title: {
      es: "PICIR - Plataforma de ciberseguridad para redes internas",
      en: "PICIR - Cybersecurity platform for internal networks",
    },
    description: {
      es: "Mi proyecto de título: una aplicación de escritorio para analizar y proteger redes internas. Descubre los equipos conectados, escanea sus puertos y servicios con Nmap, detecta vulnerabilidades con su puntaje CVSS y guarda cada escaneo. También revisa por SSH los intentos de conexión registrados en un honeypot en Linux. La desarrollé solo, con la guía de dos profesores.",
      en: "My thesis project: a desktop app to analyze and protect internal networks. It discovers connected devices, scans their ports and services with Nmap, detects vulnerabilities with their CVSS score and stores every scan. It also reviews, over SSH, the connection attempts logged by a honeypot on Linux. I developed it on my own, under the guidance of two professors.",
    },
    github: "https://github.com/mr-dieggo/PICIR",
    image: { es: "/projects/picir.svg", en: "/projects/picir.en.svg" },
    tags: ["PYTHON", "QT", "NMAP", "PARAMIKO", "SQLITE"],
  },
  {
    id: "job-sniper",
    title: {
      es: "Job Sniper - Ofertas de empleo en Discord",
      en: "Job Sniper - Job postings on Discord",
    },
    description: {
      es: "Bot de código abierto que reúne ofertas de 10 portales de empleo y las publica en Discord. Como colaborador integré 5 de esos portales (Trabajando.com, BNE, Laborum, Freehire y Empleos Públicos), agregué filtros de exclusión por servidor y, tras auditar el código, corregí problemas de seguridad en el bot y sus proxies.",
      en: "Open source bot that gathers postings from 10 job boards and publishes them on Discord. As a contributor I integrated 5 of those boards (Trabajando.com, BNE, Laborum, Freehire and Empleos Públicos), added per-server exclusion filters and, after auditing the code, fixed security issues in the bot and its proxies.",
    },
    link: "https://jobsniper.nikomalek.dev/",
    linkLabel: { es: "Ver sitio", en: "Visit site" },
    github: "https://github.com/NikoMalek/job-sniper-discord-bot",
    image: { es: "/projects/job-sniper.svg", en: "/projects/job-sniper.en.svg" },
    tags: ["GO", "SQLITE", "CLOUDFLARE", "DOCKER"],
    note: { es: "Colaborador · código abierto", en: "Contributor · open source" },
  },
  {
    id: "transcriptor",
    title: {
      es: "Transcriptor multimedia con IA local",
      en: "Multimedia transcriber with local AI",
    },
    description: {
      es: "Aplicación de escritorio, desarrollada junto a un compañero para el Juzgado de Familia de Osorno, que transcribe audio y video con whisper.cpp. La inferencia corre en CPU, así que funciona en equipos de bajos recursos y el audio de las causas nunca sale del computador.",
      en: "Desktop app, built with a teammate for the Family Court of Osorno, that transcribes audio and video with whisper.cpp. Inference runs on the CPU, so it works on low-end computers and case audio never leaves the machine.",
    },
    github: "https://github.com/donmcontreras/Whisper-Transcriptor",
    image: { es: "/projects/transcriptor.svg", en: "/projects/transcriptor.en.svg" },
    tags: ["PYTHON", "FLET", "WHISPER", "FFMPEG"],
  },
  {
    id: "inventario-pjud",
    title: {
      es: "Inventario PJUD - Gestor de inventario web",
      en: "PJUD Inventory - Web inventory manager",
    },
    description: {
      es: "Gestor de inventario full-stack para el Juzgado de Familia de Osorno, desarrollado junto a un compañero. Reemplazó el registro manual y quedó en operación: hoy lo usan tres personas del tribunal. La base de datos MySQL la hice yo.",
      en: "Full-stack inventory manager for the Family Court of Osorno, built with a teammate. It replaced the manual records and went into operation: three people at the court use it today. I built the MySQL database myself.",
    },
    image: { es: "/projects/inventario-pjud.svg", en: "/projects/inventario-pjud.en.svg" },
    tags: ["NEXT", "TYPESCRIPT", "TAILWIND", "MYSQL"],
    note: { es: "Repositorio privado", en: "Private repository" },
  },
  {
    id: "mi-taller",
    title: {
      es: "Mi Taller - Gestión para un taller automotriz",
      en: "Mi Taller - Management for an auto body shop",
    },
    description: {
      es: "Aplicación full-stack, hecha en un equipo de siete personas, para un taller de desabolladura y pintura: agenda de trabajos en calendario, inicio de sesión con JWT, gráficos y reportes en PDF.",
      en: "Full-stack app, built by a team of seven, for a body and paint shop: job scheduling on a calendar, JWT login, charts and PDF reports.",
    },
    github: "https://github.com/katiaarevalo/mi-taller-app",
    image: { es: "/projects/mi-taller.svg", en: "/projects/mi-taller.en.svg" },
    tags: ["REACT", "NODE", "EXPRESS", "MYSQL"],
  },
  {
    id: "cloud-ram",
    title: {
      es: "Cloud RAM - Descarga RAM desde la nube",
      en: "Cloud RAM - Download RAM from the cloud",
    },
    description: {
      es: "Experimento satírico que simula un servicio para descargar RAM: bilingüe español/inglés, tema claro y oscuro, carrusel accesible con teclado y una barra de descarga totalmente falsa.",
      en: "Satirical experiment that fakes a service to download RAM: Spanish/English, light and dark theme, keyboard-accessible carousel and a completely fake download bar.",
    },
    link: "https://cloudram.netlify.app/",
    github: "https://github.com/mr-dieggo/descargarRAM",
    tags: ["ASTRO", "TYPESCRIPT"],
    experiment: true,
  },
  {
    id: "departure-time",
    title: {
      es: "Departure Time - Cuentas regresivas",
      en: "Departure Time - Countdowns",
    },
    description: {
      es: "Experimento en colaboración: cuentas regresivas para fechas, horas del día o días del mes, con notificaciones del navegador, tema claro y oscuro, e importación y exportación en JSON.",
      en: "Collaborative experiment: countdowns for dates, times of day or days of the month, with browser notifications, light and dark theme, and JSON import and export.",
    },
    link: "https://departuretime.vercel.app/",
    github: "https://github.com/mr-dieggo/departure-time",
    tags: ["REACT", "TYPESCRIPT", "VITE", "TAILWIND"],
    experiment: true,
  },
] satisfies ProjectEntry[]

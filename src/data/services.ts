import type { Localized } from "@/i18n/types"

export interface ServiceEntry {
  id: string
  title: Localized
  description: Localized
  items: Localized<string[]>
  /** Work that backs the service: a section of this page or an external site */
  proof: { label: Localized; href: string }[]
}

export const services = [
  {
    id: "desarrollo",
    title: { es: "Desarrollo de software", en: "Software development" },
    description: {
      es: "Aplicaciones web y de escritorio a medida, desde el diseño hasta dejarlas funcionando.",
      en: "Custom web and desktop applications, from design until they are up and running.",
    },
    items: {
      es: [
        "Sistemas internos: inventario, agenda y reportes",
        "Paso de planillas a una base de datos",
        "Transcripción de audio con IA, sin subir tus archivos a internet",
        "Sitios web: diseño, mantención y posicionamiento (SEO)",
      ],
      en: [
        "Internal systems: inventory, scheduling and reports",
        "Moving spreadsheets into a database",
        "AI audio transcription, without uploading your files to the internet",
        "Websites: design, maintenance and search ranking (SEO)",
      ],
    },
    proof: [
      { label: { es: "Inventario PJUD", en: "PJUD Inventory" }, href: "#inventario-pjud" },
      { label: { es: "Mi Taller", en: "Mi Taller" }, href: "#mi-taller" },
      { label: { es: "Transcriptor", en: "Transcriber" }, href: "#transcriptor" },
    ],
  },
  {
    id: "redes",
    title: { es: "Redes y ciberseguridad", en: "Networking and cybersecurity" },
    description: {
      es: "Revisión de la red de tu casa u oficina, con el método detrás de PICIR, mi proyecto de título.",
      en: "A review of your home or office network, using the approach behind PICIR, my thesis project.",
    },
    items: {
      es: [
        "Qué equipos están conectados a tu red",
        "Qué queda expuesto y cómo cerrarlo",
        "Informe con los problemas encontrados y los pasos a seguir",
      ],
      en: [
        "Which devices are connected to your network",
        "What is exposed and how to close it",
        "Report with the problems found and the steps to follow",
      ],
    },
    proof: [{ label: { es: "PICIR", en: "PICIR" }, href: "#picir" }],
  },
  {
    id: "soporte",
    title: { es: "Soporte técnico", en: "Tech support" },
    description: {
      es: "Mantención y puesta a punto de equipos, en persona en Osorno o por control remoto.",
      en: "Computer maintenance and tune-ups, in person in Osorno or by remote control.",
    },
    items: {
      es: [
        "Cambio a SSD, formateo y respaldos",
        "Instalación de Windows 7 en adelante, o Linux según la distribución",
        "Cotización de equipos según tu uso y presupuesto",
        "Asesoría e instalación de licencias de software",
      ],
      en: [
        "SSD upgrades, formatting and backups",
        "Installing Windows 7 and later, or Linux depending on the distribution",
        "Equipment quotes for your needs and budget",
        "Software licensing advice and installation",
      ],
    },
    proof: [
      {
        label: { es: "Mi práctica en el Juzgado de Familia", en: "My internship at the Family Court" },
        href: "#practica-juzgado",
      },
    ],
  },
  {
    id: "audiovisual",
    title: { es: "Audiovisual en vivo", en: "Live audiovisual" },
    description: {
      es: "Producción técnica de eventos, con la experiencia del Rodeo Río Rahue y Radio La Mega.",
      en: "Technical production for events, backed by my work at Rodeo Río Rahue and Radio La Mega.",
    },
    items: {
      es: ["Sonido y amplificación", "Transmisión en vivo", "Registro con cámara y dron"],
      en: ["Sound and amplification", "Live streaming", "Camera and drone recording"],
    },
    proof: [
      {
        label: { es: "Transmisiones en YouTube", en: "Live streams on YouTube" },
        href: "https://www.youtube.com/@RodeoRioRahue",
      },
    ],
  },
] satisfies ServiceEntry[]

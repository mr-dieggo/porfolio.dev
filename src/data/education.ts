import type { Localized } from "@/i18n/types"

export const degree = {
  title: {
    es: "Ingeniería Civil en Informática",
    en: "Computer Engineering (Ingeniería Civil en Informática)",
  },
  institution: "Universidad de Los Lagos",
  place: "Osorno, Chile",
  date: "2019 – 2025",
  description: {
    es: "Proyecto de título: PICIR, una plataforma de ciberseguridad para analizar y proteger redes internas.",
    en: "Thesis project: PICIR, a cybersecurity platform to analyze and protect internal networks.",
  },
} satisfies {
  title: Localized
  institution: string
  place: string
  date: string
  description: Localized
}

export const languageSkills = {
  es: "español nativo; inglés técnico alto, escrito y hablado intermedio.",
  en: "native Spanish; advanced technical English, intermediate written and spoken English.",
} satisfies Localized

export interface Certification {
  /** Official names, kept as issued */
  name: string
  issuer: string
  date: Localized
  dateTime: string
  /** Public page where the issuer shows the credential */
  url: string
}

// Most relevant first
export const certifications = [
  {
    name: "Fundamentos de Privacidad y Cumplimiento (Essentials)",
    issuer: "Capacitación USACH",
    date: { es: "feb. 2025", en: "Feb 2025" },
    dateTime: "2025-02",
    url: "https://www.credly.com/badges/5716686e-5188-4505-a809-38eb3c6fea65",
  },
  {
    name: "Academy Accreditation — Generative AI Fundamentals",
    issuer: "Databricks Academy",
    date: { es: "ago. 2025", en: "Aug 2025" },
    dateTime: "2025-08",
    url: "https://credentials.databricks.com/682bba29-3a54-46c2-9858-deaa93cdb98d",
  },
  {
    name: "IA para profesionales de negocios",
    issuer: "HP LIFE",
    date: { es: "ago. 2026", en: "Aug 2026" },
    dateTime: "2026-08",
    url: "https://www.life-global.org/certificate/26d40ebc-e337-403a-8120-cefd1f4d255d",
  },
  {
    name: "IA para principiantes",
    issuer: "HP LIFE",
    date: { es: "jun. 2026", en: "Jun 2026" },
    dateTime: "2026-06",
    url: "https://www.life-global.org/certificate/0d0ee416-7eba-4a07-b467-dce13bb92d55",
  },
] satisfies Certification[]

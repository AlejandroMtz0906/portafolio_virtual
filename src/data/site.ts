export type Job = {
  id: string
  title: string
  org: string
  place: string
  role: string
  period: string
  duration: string
  highlights: string[]
  tags: string[]
  year: string
  tone: "navy" | "pine"
  figure?: { value: string; label: string }
}

export type Skill = {
  name: string
  group: string
}

export const site = {
  name: "Alejandro Martínez Ramos",
  given: "Alejandro",
  family: "Martínez Ramos",
  role: "Desarrollador full stack",
  location: "Tlajomulco de Zúñiga, Jalisco",
  availability: "Disponible para nuevos proyectos",
  email: "cm4755990@gmail.com",
  phone: "33 12 81 05 80",
  whatsapp: "https://wa.me/523312810580",
  summary:
    "Recién egresado, con enfoque en frontend y en sistemas completos. Me interesa una interfaz clara y lo que la sostiene: bases de datos, automatización y herramientas que el equipo usa en su operación diaria.",
}

export const jobs: Job[] = [
  {
    id: "tlaquepaque",
    title: "Obras públicas y licencias",
    org: "Ayuntamiento de San Pedro Tlaquepaque",
    place: "San Pedro Tlaquepaque, México",
    role: "Desarrollador full stack",
    period: "Ene — Abr 2026",
    duration: "3 meses",
    year: "2026",
    tone: "navy",
    figure: {
      value: "800,000",
      label: "registros migrados de MySQL a PostgreSQL, con la integridad del histórico como prioridad.",
    },
    highlights: [
      "Diseñé y desarrollé el sistema para gestionar, registrar, consultar, editar y renovar obras públicas y licencias.",
      "Organicé la migración del histórico para que el área operativa cambiara de base de datos con una transición controlada.",
      "Automaticé registro y seguimiento, y recorté pasos manuales y retrabajo respecto al flujo anterior.",
      "Implementé control de acceso por roles, de acuerdo con las funciones y permisos de cada usuario.",
      "Integré exportación a PDF, Excel y Word de licencias, reportes y documentos, en frontend y backend, alineada a las vistas previas del negocio.",
      "Mejoré la administración y la trazabilidad de proyectos para consultar y gestionar la información operativa.",
    ],
    tags: ["PostgreSQL", "MySQL", "Roles", "PDF", "Excel", "Word"],
  },
  {
    id: "cruz-verde",
    title: "Inventario prehospitalario",
    org: "Cruz Verde",
    place: "México",
    role: "Desarrollador full stack",
    period: "May — Ago 2024",
    duration: "3 meses",
    year: "2024",
    tone: "pine",
    highlights: [
      "Desarrollé un sistema web y una aplicación móvil para el inventario de insumos y equipo de ambulancias, el estado de las unidades y la información de pacientes en contexto prehospitalario.",
      "Implementé formularios digitales y flujos de captura para paramédicos y personal administrativo.",
      "Organicé la consulta y la gestión de insumos y equipos, y reduje el tiempo de registro frente al proceso manual.",
      "Participé en el modelo de datos y las consultas para que la información persista bien y se pueda consultar y auditar.",
    ],
    tags: ["Web", "Móvil", "Inventario", "Formularios"],
  },
]

export const skills: Skill[] = [
  { name: "React", group: "Frontend" },
  { name: "JavaScript", group: "Frontend" },
  { name: "TypeScript", group: "Frontend" },
  { name: "HTML", group: "Frontend" },
  { name: "Tailwind CSS", group: "Frontend" },
  { name: "Vite", group: "Frontend" },
  { name: "Node.js", group: "Backend" },
  { name: "Express", group: "Backend" },
  { name: "NestJS", group: "Backend" },
  { name: "PHP", group: "Backend" },
  { name: "PostgreSQL", group: "Datos" },
  { name: "MongoDB", group: "Datos" },
]

export const education = {
  degree: "Ingeniería en Desarrollo y Gestión de Software",
  school: "Universidad Tecnológica de la Zona Metropolitana de Guadalajara",
  place: "Jalisco, México",
}

export const nav = [
  { href: "#experiencia", label: "Experiencia" },
  { href: "#stack", label: "Stack" },
  { href: "#estudios", label: "Estudios" },
  { href: "#contacto", label: "Contacto" },
]

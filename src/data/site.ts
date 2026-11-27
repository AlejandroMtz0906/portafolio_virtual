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
  location: "Lago Términos 18",
  availability: "Disponible para nuevos proyectos",
  email: "cm4755990@gmail.com",
  phone: "33 12 81 05 80",
  whatsapp: "https://wa.me/523312810580",
  summary:
    "Desarrollador de software con 2 años de experiencia en sistemas web y aplicaciones, con enfoque en frontend y base en backend. Me interesa una interfaz clara y lo que la sostiene: bases de datos, automatización y herramientas que el equipo usa en su operación diaria.",
}

export const jobs: Job[] = [
  {
    id: "tlaquepaque",
    title: "Obras públicas y licencias",
    org: "Ayuntamiento de San Pedro Tlaquepaque",
    place: "San Pedro Tlaquepaque, México",
    role: "Desarrollador full stack",
    period: "Ene — May 2026",
    duration: "5 meses",
    year: "2026",
    tone: "navy",
    figure: {
      value: "800,000",
      label: "registros migrados de MySQL a PostgreSQL, con la integridad del histórico como prioridad.",
    },
    highlights: [
      "Diseñé y desarrollé el sistema para gestionar, registrar, consultar, editar y dar seguimiento a obras públicas y licencias.",
      "Organicé e implementé la migración del histórico de MySQL a PostgreSQL, priorizando la integridad de los datos y una transición controlada para el área operativa.",
      "Desarrollé automatizaciones de registro y seguimiento, y reduje pasos manuales y retrabajo respecto al flujo anterior.",
      "Implementé control de acceso por roles, de acuerdo con las funciones y permisos de cada usuario.",
      "Integré exportación a PDF, Excel y Word de licencias, reportes y documentos, en frontend y backend, alineada a las reglas de negocio y las vistas previas.",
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
    period: "Abr — Sep 2024",
    duration: "6 meses",
    year: "2024",
    tone: "pine",
    highlights: [
      "Desarrollé un sistema web y una aplicación móvil para el control de inventario, el registro de insumos y equipos de ambulancias, el seguimiento de las unidades y la información de pacientes en contexto prehospitalario.",
      "Implementé formularios digitales y flujos de captura que sustituyen el registro en papel para paramédicos y personal administrativo.",
      "Desarrollé la consulta y la gestión de insumos y equipos, y reduje el tiempo de registro frente al proceso manual.",
      "Participé en el modelo de datos y las consultas para que la información persista bien y se pueda consultar y auditar.",
    ],
    tags: ["Web", "Móvil", "Inventario", "Formularios"],
  },
]

export const skills: Skill[] = [
  { name: "React", group: "Frontend" },
  { name: "TypeScript", group: "Frontend" },
  { name: "JavaScript", group: "Frontend" },
  { name: "HTML5", group: "Frontend" },
  { name: "CSS3", group: "Frontend" },
  { name: "Tailwind CSS", group: "Frontend" },
  { name: "Bootstrap", group: "Frontend" },
  { name: "Vite", group: "Frontend" },
  { name: "Node.js", group: "Backend" },
  { name: "Express", group: "Backend" },
  { name: "NestJS", group: "Backend" },
  { name: "PHP", group: "Backend" },
  { name: "PostgreSQL", group: "Datos" },
  { name: "MySQL", group: "Datos" },
  { name: "MongoDB", group: "Datos" },
  { name: "SQL", group: "Datos" },
  { name: "Git", group: "Herramientas" },
  { name: "GitHub", group: "Herramientas" },
  { name: "Visual Studio Code", group: "Herramientas" },
  { name: "Postman", group: "Herramientas" },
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

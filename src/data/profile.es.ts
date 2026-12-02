/** Spanish (es-ES) version of `profile.ts`. Keep facts in sync with the pt-BR source. */
import type { Content } from "./content";
import { identity, cases } from "./profile";

const link = (id: string) => cases.find((c) => c.id === id)?.links;

export const content: Content = {
  identity: {
    ...identity,
    role: "Ingeniero de Software Sénior",
    tagline: "Construyendo experiencias móviles escalables.",
    summary:
      "Ingeniero de software sénior centrado en mobile con React Native y en ingeniería de software asistida por IA. Desde hace más de 6 años creo apps iOS y Android para salud, fintech, movilidad y agronegocio, y hoy publico para más de 8 millones de usuarios. Trabajo en todo el ciclo: arquitectura, integraciones nativas, calidad y el pipeline de releases, con agentes de IA automatizando los pasos repetitivos.",
    location: "Brasil",
    availability: "Abierto a conversaciones sobre puestos mobile sénior",
  },

  metrics: [
    {
      id: "users",
      to: 8,
      suffix: "M+",
      label: "Usuarios impactados en cada release",
      detail:
        "Publico releases de la superapp de Unimed para más de 8 millones de usuarios en Android e iOS. Antes, dirigí releases semanales para más de 100.000 usuarios en Localiza&Co, todas monitorizadas y con cero incidencias.",
      source: "Yuni Digital · Unimed",
    },
    {
      id: "tests",
      from: 3,
      to: 215,
      label: "Suites de tests automatizados",
      detail:
        "Estructuré la infraestructura de tests de la superapp de Unimed con Jest y React Native Testing Library, llevando la base de 3 archivos activos a 215 suites y más de 1.700 tests.",
      source: "Yuni Digital · Unimed",
    },
    {
      id: "rating",
      from: 4.3,
      to: 4.8,
      decimals: 1,
      label: "Valoración de la app en las tiendas",
      detail:
        "Los tests A/B mostraron que el flujo de valoración era un cuello de botella en el recorrido del usuario. Replantear cuándo y cómo la app pide una valoración elevó la nota en las tiendas y, con ella, la retención y el engagement.",
      source: "Localiza&Co",
    },
    {
      id: "support",
      to: 60,
      prefix: "−",
      suffix: "%",
      label: "Tickets de soporte",
      detail:
        "Un flujo digital de citas en autoservicio sustituyó un recorrido que dependía del equipo de soporte, reduciendo los tickets hasta un 60%.",
      source: "Localiza&Co",
    },
    {
      id: "images",
      to: 70,
      prefix: "+",
      suffix: "%",
      label: "Rendimiento en la carga de imágenes",
      detail:
        "Optimizar el consumo de imágenes procedentes del CMS, junto con la refactorización de librerías críticas, mejoró el rendimiento de carga hasta un 70%.",
      source: "Localiza&Co",
    },
  ],

  cases: [
    {
      id: "review",
      company: "Localiza&Co",
      period: "2022 — 2024",
      title: "Pedir una valoración en el momento adecuado",
      lede: "Tratar una llamada nativa de una sola línea como una superficie de producto.",
      context:
        "Una app de movilidad con más de 100.000 usuarios activos, donde la nota en las tiendas influye en la captación y en la confianza.",
      problem:
        "La nota estaba en 4,3. Los tests A/B señalaron el propio flujo de valoración como uno de los principales cuellos de botella del recorrido del usuario.",
      role: "Ingeniero mobile en el flujo de valoración in-app, desde la experimentación hasta la implementación y el seguimiento en producción.",
      decisions: [
        "Usar tests A/B para localizar dónde se rompía el recorrido antes de cambiar nada.",
        "Afinar el momento de las peticiones de valoración en lugar de pedirla con más frecuencia.",
        "Mejorar el tratamiento de cada respuesta, para que la petición respete el momento del usuario.",
      ],
      outcome: "La nota subió de 4,3 a 4,8, un salto que se reflejó en la retención y el engagement.",
      metric: { value: "4,3 → 4,8", label: "nota en las tiendas" },
      stack: ["React Native", "TypeScript", "Tests A/B", "In-App Review (iOS/Android)", "Analytics"],
      diagram: "ab-review",
    },
    {
      id: "scheduling",
      company: "Localiza&Co",
      period: "2022 — 2024",
      title: "Convertir una llamada en un flujo de autoservicio",
      lede: "El mejor ticket de soporte es el que nadie tiene que abrir.",
      context:
        "Pedir una cita dependía de contactar con el equipo de soporte, lo que generaba un gran volumen de tickets.",
      problem:
        "El tiempo de soporte se iba en una tarea que los propios usuarios podían hacer, y ellos no tenían autonomía sobre un paso rutinario.",
      role: "Desarrollé el nuevo flujo digital de citas en la app.",
      decisions: [
        "Priorizar un flujo sencillo e intuitivo frente a uno exhaustivo.",
        "Llevar toda la tarea a la app, para que pueda completarse sin contacto humano.",
      ],
      outcome:
        "Los tickets de soporte bajaron hasta un 60%, liberando al equipo de atención y dando autonomía a los usuarios.",
      metric: { value: "−60%", label: "tickets de soporte" },
      stack: ["React Native", "TypeScript", "APIs REST"],
      diagram: "scheduling",
    },
    {
      id: "superapp",
      company: "Yuni Digital · Unimed",
      period: "2024 — actualidad",
      title: "Una app, muchos servicios: la superapp de Unimed",
      lede: "Centralizar servicios muy distintos sin pagarlo en rendimiento.",
      context:
        "La superapp de Unimed reúne diversos servicios de salud en una única experiencia móvil para más de 8 millones de usuarios en Android e iOS.",
      problem:
        "Cada nuevo servicio añade peso. El reto era centralizarlos sin comprometer el rendimiento ni la escalabilidad.",
      role: "Ingeniero React Native sénior construyendo flujos clave, biometría y capacidades compartidas de la plataforma.",
      decisions: [
        "Construir sobre la Nueva Arquitectura de React Native (Fabric, TurboModules y JSI).",
        "Publicar actualizaciones over-the-air con CodePush y hot-updater para acortar el ciclo de feedback.",
        "Estructurar las notificaciones en OneSignal como una capacidad de la que cualquier módulo puede depender.",
        "Conectar flujos de gamificación con dispositivos IoT y optimizar la gestión de archivos.",
        "Estructurar la base de tests automatizados, de 3 archivos a 215 suites, para que la app crezca con seguridad.",
      ],
      outcome:
        "Una experiencia moderna y unificada, que aumentó el valor percibido de la app y redujo los costes operativos.",
      metric: { value: "8M+", label: "usuarios por release" },
      stack: ["React Native", "TypeScript", "Fabric", "TurboModules", "JSI", "OneSignal", "CodePush", "Jest", "IoT"],
      diagram: "superapp",
      links: link("superapp"),
    },
    {
      id: "release",
      company: "Magnetis",
      period: "2021 — 2022",
      title: "De días a minutos: el release de una librería compartida",
      lede: "Cuando un release es lento, todos los equipos que dependen de él también se ralentizan.",
      context:
        "La primera gestora de inversiones digital de Brasil, donde varios equipos usaban una librería open source.",
      problem:
        "Publicar esa librería llevaba días, lo que retrasaba el desarrollo de funcionalidades y generaba retrabajo entre equipos.",
      role: "Mejoré y automaticé el proceso de release. También trabajé en la navegación unificada y en una gran migración de la base de usuarios.",
      decisions: [
        "Automatizar el ciclo de release de principio a fin en lugar de optimizar pasos manuales aislados.",
        "Unificar la navegación para distintos perfiles de cliente con una arquitectura centrada en la simplicidad.",
        "Planificar la migración de la base de usuarios para que ocurriera sin interrupciones, algo crítico para la confianza en una fintech.",
      ],
      outcome:
        "Los releases de la librería pasaron de días a minutos, acelerando las entregas de todos los equipos que la usaban.",
      metric: { value: "días → min", label: "tiempo de release" },
      stack: ["React Native", "TypeScript", "CI/CD", "Open source", "Tipado de componentes"],
      diagram: "release",
    },
    {
      id: "agents",
      company: "Yuni Digital · Unimed",
      period: "2024 — actualidad",
      title: "Agentes de IA en el ciclo de desarrollo",
      lede: "Automatizar lo que se repite para que el equipo se centre en lo que exige criterio.",
      context:
        "El equipo de la superapp de Unimed trabaja en Azure DevOps, con un flujo de Pull Requests, Code Review y releases que se repite en cada entrega.",
      problem:
        "Abrir PRs, hacer la primera ronda de revisión y preparar releases son tareas recurrentes que consumen tiempo de ingeniería y dependen de conocer las convenciones del proyecto.",
      role: "Creé las automatizaciones con Claude Code, agentes de IA y Agent Skills, y ayudé a extender el desarrollo asistido por IA en el equipo.",
      decisions: [
        "Versionar el contexto técnico del proyecto en AGENTS.md, para que los agentes sigan las mismas convenciones que el equipo.",
        "Convertir cada tarea recurrente en una Agent Skill: creación de Pull Requests, Code Review y preparación de releases.",
        "Orquestar los agentes integrados en Azure DevOps, donde el equipo ya trabaja, en lugar de crear una herramienta paralela.",
      ],
      outcome:
        "Los PRs, las revisiones y la preparación de releases pasaron a apoyarse en flujos automatizados que siguen los estándares del proyecto, y el desarrollo asistido por IA se convirtió en una práctica del equipo.",
      stack: ["Claude Code", "AI Agents", "Agent Skills", "Agent Orchestration", "AGENTS.md", "Azure DevOps"],
      diagram: "agents",
    },
  ],

  sideProjects: [
    {
      label: "ContactApp",
      href: "https://github.com/albertozaranza/contact-app-expo",
      external: true,
      description: "App de gestión de contactos y chat.",
      stack: "Expo · Firebase",
    },
    {
      label: "Coding Aracati",
      href: "https://codingaracati.github.io/landing-page",
      external: true,
      description: "Landing page de una comunidad tecnológica local.",
      stack: "Web",
    },
  ],

  disciplines: [
    {
      id: "architecture",
      title: "Arquitectura Mobile",
      principle: "Estructura que sobrevive al crecimiento.",
      body: "Fronteras modulares, una arquitectura de navegación intencionada y la Nueva Arquitectura donde compensa, para que el código absorba nuevos equipos y nuevos productos sin perder velocidad.",
      evidence: [
        "Superapp que centraliza servicios de salud en Yuni Digital",
        "Navegación unificada para varios perfiles de cliente en Magnetis",
        "Definición de arquitectura y tecnologías como CTO en hooney+",
        "MVP diseñado desde cero hasta su publicación en las tiendas en ioasys",
      ],
      tools: ["React Native", "TypeScript", "Expo", "React Navigation", "Redux Toolkit", "Zustand", "React Query", "Fabric", "JSI"],
    },
    {
      id: "performance",
      title: "Ingeniería de Rendimiento",
      principle: "Primero medir, después optimizar.",
      body: "Profiling antes de refactorizar. Listas, imágenes y librerías críticas son donde las apps móviles suelen perder frames, así que es por donde empiezo.",
      evidence: [
        "Carga de imágenes hasta un 70% más rápida con optimización vía CMS",
        "Refactorización y migración de librerías críticas sin incidencias",
        "Virtualización de listas con FlatList, SectionList y FlashList",
      ],
      tools: ["Reanimated", "FlashList", "React DevTools", "Firebase Performance"],
    },
    {
      id: "native",
      title: "Integraciones Nativas",
      principle: "Conectar plataformas sin filtrar complejidad.",
      body: "Cómodo a ambos lados del bridge: TurboModules, particularidades de iOS y Android, SDKs de terceros y hardware, encapsulados en APIs que el equipo de producto puede usar.",
      evidence: [
        "Reconocimiento facial y liveness detection para registro, autenticación y recuperación de acceso en la superapp de Unimed",
        "Prueba de vida con el SDK de Unico, migrada de Bridge nativo a WebView en MB Labs",
        "Flujos de gamificación conectados a dispositivos IoT",
        "Plataforma de notificaciones con OneSignal",
        "Trabajo nativo con Java/Kotlin desde el inicio de mi carrera",
      ],
      tools: ["TurboModules", "Vision Camera", "Android", "iOS", "Kotlin/Java", "OneSignal"],
    },
    {
      id: "design-systems",
      title: "Design Systems",
      principle: "La consistencia es infraestructura.",
      body: "Componentes tipados y documentados, compartidos entre equipos, convierten las decisiones de diseño en estándar y hacen que el camino correcto sea el más fácil.",
      evidence: [
        "Mejora del tipado de componentes para una mejor experiencia de desarrollo en Magnetis",
        "Estándares de código que elevaron la productividad y la calidad en Localiza&Co",
      ],
      tools: ["React", "Storybook", "TypeScript"],
    },
    {
      id: "observability",
      title: "Observabilidad",
      principle: "Saberlo antes de que el usuario avise.",
      body: "Crash reporting, trazas de rendimiento y analítica de producto desde el primer día, para que producción sea algo que se lee, no que se adivina.",
      evidence: [
        "El 100% de los fallos y de las integraciones con APIs monitorizados en MB Labs",
        "El 100% de los releases monitorizados con BugSnag y Datadog en Localiza&Co",
        "Eventos de Analytics en el onboarding y en la Home para apoyar decisiones de producto",
      ],
      tools: ["BugSnag", "Datadog", "Sentry", "Firebase"],
    },
    {
      id: "delivery",
      title: "Entrega Continua",
      principle: "Pequeño, frecuente, reversible.",
      body: "Pipelines automatizados, despliegues graduales y actualizaciones over-the-air hacen que los releases sean aburridos, que es exactamente el objetivo.",
      evidence: [
        "Releases para más de 8 millones de usuarios de la superapp de Unimed en Android e iOS",
        "Releases semanales para más de 100.000 usuarios con cero incidencias",
        "Base de tests de 3 archivos a 215 suites y más de 1.700 tests",
        "Tiempo de release de una librería reducido de días a minutos",
        "Distribución automatizada con Fastlane y Firebase App Distribution",
      ],
      tools: ["Azure DevOps", "GitHub Actions", "Fastlane", "Firebase App Distribution", "CodePush", "Jest", "React Native Testing Library"],
    },
    {
      id: "ai",
      title: "Ingeniería Asistida por IA",
      principle: "Automatizar lo repetitivo, revisar lo que importa.",
      body: "Uso Claude Code, agentes de IA y Agent Skills para quitar de en medio los pasos repetitivos del ciclo de desarrollo, con el contexto técnico versionado en el repositorio para que los agentes trabajen como trabaja el equipo.",
      evidence: [
        "Creación de Pull Requests, Code Review y preparación de releases automatizados con agentes de IA en Azure DevOps",
        "Contexto técnico del proyecto estructurado en AGENTS.md",
        "Adopción del desarrollo asistido por IA extendida en el equipo de Yuni Digital",
      ],
      tools: ["Claude Code", "AI Agents", "Agent Skills", "Agent Orchestration", "Gemini", "Azure DevOps"],
    },
    {
      id: "ux",
      title: "Experiencia de Usuario",
      principle: "Entregar, medir, refinar.",
      body: "Trato la UX como una responsabilidad de ingeniería: hipótesis, experimentos y métricas, cerca de los equipos de diseño y de negocio.",
      evidence: [
        "Nota en las tiendas de 4,3 a 4,8 con cambios de UX validados por tests A/B",
        "Hasta un 60% menos de tickets de soporte tras un flujo de autoservicio",
      ],
      tools: ["Tests A/B", "Analytics", "Experimentación"],
    },
  ],

  experience: [
    {
      company: "Yuni Digital",
      role: "Ingeniero React Native Sénior",
      start: "jul 2024",
      end: "actualidad",
      current: true,
      domain: "Salud",
      summary:
        "Construyendo la superapp de salud de Unimed do Brasil, para afiliados y médicos cooperados: una experiencia móvil para más de 8 millones de usuarios.",
      highlights: [
        "Reconocimiento facial para registro, autenticación y recuperación de acceso, con liveness detection e integración de proveedores biométricos.",
        "Infraestructura de tests con Jest y React Native Testing Library: de 3 archivos activos a 215 suites y más de 1.700 tests.",
        "Automatización de Pull Requests, Code Review y preparación de releases con Claude Code, agentes de IA y Agent Skills integrados en Azure DevOps.",
        "Reembolsos, historia clínica electrónica, teleconsulta, programas de salud, gamificación con dispositivos IoT y modo offline.",
        "Arquitectura con Fabric, TurboModules y JSI, actualizaciones OTA vía CodePush y hot-updater y notificaciones con OneSignal.",
      ],
    },
    {
      company: "MB Labs",
      role: "Ingeniero React Native Sénior",
      start: "jun 2025",
      end: "nov 2026",
      domain: "E-commerce",
      summary:
        "Evolución de apps React Native con foco en arquitectura, integraciones nativas, rendimiento, observabilidad y calidad de las entregas.",
      highlights: [
        "Prueba de vida (liveness) con el SDK de Unico, migrando la integración nativa vía Bridge a WebView para simplificar el mantenimiento y ampliar la compatibilidad.",
        "Monitorización ampliada al 100% de los fallos y de las integraciones con APIs.",
        "Automatización del versionado y la distribución con Fastlane y Firebase App Distribution.",
        "Migración de Responsys a Emarsys y eventos de Analytics en todo el recorrido de onboarding y Home.",
      ],
    },
    {
      company: "hooney+",
      role: "CTO y Líder Técnico",
      start: "abr 2025",
      end: "dic 2025",
      domain: "Liderazgo técnico",
      summary:
        "Liderazgo de la estrategia tecnológica: definición de la arquitectura, elección de tecnologías y organización de squads multidisciplinares.",
      highlights: [
        "Cultura de colaboración, ownership y mejora continua en los squads.",
        "Gestión de ingeniería: alineación de prioridades, seguimiento de entregas y evolución de la madurez técnica de los equipos.",
        "Alineación entre tecnología y negocio, con foco en calidad, escalabilidad e impacto para el usuario.",
      ],
    },
    {
      company: "Localiza&Co",
      role: "Ingeniero React Native",
      start: "ago 2022",
      end: "may 2024",
      domain: "Movilidad",
      summary: "Evolución de una app móvil usada por más de 100.000 usuarios activos.",
      highlights: [
        "Nota en las tiendas de 4,3 a 4,8 tras mejoras en el flujo de valoración validadas por tests A/B.",
        "Flujo digital de citas que redujo los tickets de soporte hasta un 60%.",
        "Carga de imágenes hasta un 70% más rápida y refactorización de librerías críticas sin incidencias.",
        "Releases semanales, monitorizados al 100% con BugSnag y Datadog.",
      ],
    },
    {
      company: "Magnetis",
      role: "Ingeniero React Native",
      start: "jul 2021",
      end: "ago 2022",
      domain: "Fintech",
      summary: "La primera gestora de inversiones digital de Brasil.",
      highlights: [
        "Ciclo de release de una librería open source reducido de días a minutos.",
        "Navegación unificada para distintos perfiles de cliente.",
        "Gran migración de la base de usuarios sin interrupciones.",
      ],
    },
    {
      company: "ioasys",
      role: "Ingeniero React Native",
      start: "feb 2020",
      end: "jun 2021",
      domain: "Estudio de producto",
      summary:
        "Convertí una idea de producto en una app funcional, desde la arquitectura hasta la publicación en las tiendas.",
      highlights: [
        "MVP construido desde cero y validado con usuarios reales.",
        "Escalado de 100 a 10.000 usuarios con un rendimiento estable.",
      ],
    },
    {
      company: "IFCE",
      role: "Desarrollador Mobile",
      start: "ene 2018",
      end: "ene 2020",
      domain: "Sector público",
      summary: "Sistema de mapeo geoespacial para apoyar políticas públicas basadas en datos.",
      highlights: [
        "Mapeo y análisis de unos 100 establecimientos comerciales con Java/Kotlin.",
        "Optimización de una app con base de datos limitada para unos 50 usuarios simultáneos.",
      ],
    },
  ],

  education: {
    degree: "Grado en Ciencias de la Computación",
    school: "Instituto Federal de Ceará (IFCE)",
    period: "2015 — 2021",
  },

  navigation: [
    { label: "Impacto", href: "#impact" },
    { label: "Trabajos", href: "#work" },
    { label: "Enfoque", href: "#approach" },
    { label: "Experiencia", href: "#experience" },
    { label: "Sobre mí", href: "#about" },
  ],
};

/**
 * Modelo de contenido de la plantilla.
 * Todo lo que cambia entre bufetes vive en un perfil (src/content/profiles/*).
 * Los campos con `placeholder: true` se muestran con una marca visible
 * mientras NEXT_PUBLIC_SHOW_PLACEHOLDERS no sea "false".
 */

export type IconName =
  | "scale" | "pen" | "building" | "home" | "doc" | "users" | "shield" | "globe"
  | "phone" | "whatsapp" | "mail" | "map" | "calendar" | "video" | "clock";

export type Faq = { q: string; a: string };

export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  /** Cifra pendiente de verificar con el bufete. */
  placeholder?: boolean;
};

/**
 * Pregunta del formulario por pasos para un área. Pida solo lo necesario para orientar la consulta:
 * nada de documentos, números de identificación ni detalles confidenciales del caso.
 */
export type IntakeQuestion = {
  /** Identificador estable (letras, números y guiones). Se usa como clave en el correo y la base de datos. */
  id: string;
  label: string;
  /** choice: opciones fijas (botones de radio). text: respuesta corta, máximo 200 caracteres. */
  type: "choice" | "text";
  options?: string[];
  required?: boolean;
  hint?: string;
};

export type PracticeArea = {
  slug: string;
  name: string;
  short: string;
  icon: IconName;
  /** Imagen para la órbita del hero y la cabecera de la página del área. */
  image: string;
  intro: string;
  covers: string[];
  situations: string[];
  process: { title: string; text: string }[];
  fees: string;
  faqs: Faq[];
  /** slugs de abogados responsables */
  leads: string[];
  /** Preguntas del formulario por pasos para esta área (paquete Profesional, función smartForm). */
  intake?: IntakeQuestion[];
  placeholder?: boolean;
};

export type Lawyer = {
  slug: string;
  name: string;
  role: string;
  /** null = sin foto todavía: se muestra un retrato con monograma. */
  photo: string | null;
  areas: string[];
  languages: string[];
  office: string;
  license: string;
  bio: string[];
  education: string[];
  highlights: string[];
  email?: string;
  phone?: string;
  placeholder?: boolean;
};

export type CaseResult = {
  id: string;
  area: string;
  title: string;
  outcome: string;
  year: number;
  placeholder?: boolean;
};

export type Testimonial = {
  quote: string;
  author: string;
  context: string;
  videoUrl?: string;
  /** Subtítulos (WebVTT). Sin esto no se muestra el vídeo (SC 1.2.2). */
  captionsUrl?: string;
  transcript?: string;
  placeholder?: boolean;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  date: string; // ISO
  area: string;
  body: { type: "p" | "h2" | "li"; text: string }[];
};

export type Office = {
  name: string;
  street: string;
  city: string;
  region: string;
  country: string;
  countryCode: string;
  postalCode?: string;
  mapQuery: string;
  geo?: { lat: number; lng: number };
};

/** Paquetes que se venden. Cada uno habilita un conjunto de funciones (ver src/content/features.ts). */
export type Plan = "base" | "profesional" | "extra-ia";

/** Funciones que se encienden por cliente. Todas empiezan apagadas. */
export type FeatureKey =
  /** Cifras del bufete en el inicio y en la órbita del hero. */
  | "stats"
  /** Sección y página de resultados o casos. */
  | "results"
  /** Testimonios de clientes (solo con permiso escrito). */
  | "testimonials"
  /** Citas en línea con Google Calendar (paquete Profesional, Fase 1). */
  | "booking"
  /** Formulario por pasos (paquete Profesional, Fase 2). */
  | "smartForm"
  /** Panel administrativo (paquete Profesional, Fase 3). */
  | "admin"
  /** Asistente informativo con IA (paquete Extra IA, Fase 5). */
  | "aiAssistant";

/** Colores de un tema. Cualquier valor omitido usa el de la plantilla (src/lib/theme.ts). */
export type ThemeColors = Partial<{
  bg: string;
  surface: string;
  surface2: string;
  fg: string;
  fg2: string;
  fg3: string;
  accent: string;
  accentFg: string;
  invertBg: string;
  invertFg: string;
  danger: string;
  success: string;
}>;

/** Textos de una sección del inicio. */
export type SectionCopy = { eyebrow?: string; title: string; emphasis?: string; intro?: string };

export type SiteProfile = {
  /** Paquete contratado. Define qué funciones se pueden encender. */
  plan: Plan;
  /** Funciones encendidas para este cliente. Lo que no aparece queda apagado. */
  features: Partial<Record<FeatureKey, boolean>>;
  /** Colores por tema. Se validan contra WCAG 2.2 AA al compilar. */
  theme: { dark?: ThemeColors; light?: ThemeColors };
  /** Textos de las secciones del inicio. */
  home: {
    areas: SectionCopy;
    process: SectionCopy;
    results: SectionCopy;
    team: SectionCopy;
    testimonials: SectionCopy;
  };
  /** Datos para la política de privacidad (Ley 8968). */
  privacy: {
    /** Meses que se conservan las consultas que no se convierten en servicio. */
    retentionMonths: number;
    /** Servicios externos que reciben datos del formulario (hosting, correo, automatización). */
    processors: string[];
  };
  brand: {
    name: string;
    /** Logo opcional en /public. Sin logo se usa el monograma y el nombre en texto. */
    logo?: { src: string; width: number; height: number };
    /** Línea grande del hero, en dos renglones. */
    wordmark: [string, string];
    monogram: string;
    legalName: string;
    tagline: string;
    description: string;
    founded?: number;
  };
  url: string;
  locale: "es" | "en";
  hero: {
    eyebrow: string;
    title: string;
    titleEmphasis: string;
    subtitle: string;
    micro: string[];
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    email: string;
    hours: { days: string; time: string }[];
    responseTime: string;
    videoCall: boolean;
    bookingUrl?: string;
  };
  offices: Office[];
  social: { label: string; url: string }[];
  stats: Stat[];
  areas: PracticeArea[];
  team: Lawyer[];
  cases: CaseResult[];
  testimonials: Testimonial[];
  affiliations: { name: string; detail: string; placeholder?: boolean }[];
  process: { title: string; text: string }[];
  faqs: Faq[];
  posts: Post[];
  about: {
    story: string[];
    values: { title: string; text: string }[];
  };
};

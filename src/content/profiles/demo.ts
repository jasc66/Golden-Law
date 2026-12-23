import type { SiteProfile } from "../types";

/**
 * Perfil de demostración de la plantilla.
 * La marca, las personas, los casos y los datos de contacto son ficticios.
 * Para un bufete real: duplica este archivo, cambia los textos y regístralo
 * en src/content/index.ts. Guía completa en docs/PERSONALIZAR.md.
 *
 * Imágenes: las fotos de áreas vienen de Unsplash solo para la demo.
 * Reemplázalas por fotos propias en /public antes de publicar un sitio real.
 */

const U = (id: string) => `https://images.unsplash.com/${id}?w=1200&q=70&auto=format&fit=crop`;

/** URL pública: variable de entorno, luego el dominio de producción de Vercel, luego localhost. */
const vercelHost = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const demo: SiteProfile = {
  // La demo muestra el paquete Profesional con el formulario por pasos encendido.
  plan: "profesional",
  // Cifras, resultados y testimonios quedan apagados por defecto (art. 30 del Código de Deberes).
  // Enciéndelos solo con datos reales y verificables del bufete.
  features: { smartForm: true },
  // Colores de marca. Lo que no se indica usa los de la plantilla. Se valida el contraste AA al compilar.
  theme: {
    dark: { accent: "#c9a86a", accentFg: "#121316" },
    light: { accent: "#7f5d20", accentFg: "#ffffff" },
  },
  home: {
    areas: {
      eyebrow: "Áreas de práctica",
      title: "Lo que hacemos,",
      emphasis: "explicado con claridad.",
      intro: "Cada área tiene un proceso definido y un costo acordado por escrito antes de empezar.",
    },
    process: { eyebrow: "Cómo trabajamos", title: "Cuatro pasos,", emphasis: "sin sorpresas." },
    results: { eyebrow: "Resultados", title: "Casos que", emphasis: "nos representan." },
    team: { eyebrow: "Equipo", title: "Quién lleva", emphasis: "su caso." },
    testimonials: { eyebrow: "Testimonios", title: "Lo que dicen", emphasis: "nuestros clientes." },
  },
  privacy: {
    retentionMonths: 12,
    processors: ["Proveedor de alojamiento del sitio [ejemplo: Vercel]", "Base de datos de las consultas [ejemplo: Neon]", "Servicio de correo [ejemplo: Resend]"],
  },
  brand: {
    name: "Arce Molina",
    wordmark: ["Arce", "Molina"],
    monogram: "A",
    legalName: "Arce Molina Abogados (ficticio)",
    tagline: "Abogados con criterio",
    description:
      "Plantilla de ejemplo para bufetes de abogados y notarías. Todos los nombres, datos y casos son ficticios.",
    founded: 2012,
  },
  url: siteUrl,
  locale: "es",
  hero: {
    eyebrow: "Bufete de abogados · [Ciudad, País]",
    title: "Defensa legal",
    titleEmphasis: "con criterio y rigor.",
    subtitle:
      "Representamos a personas y empresas en materia notarial, inmobiliaria, corporativa, laboral y de familia. Un plan claro y un costo acordado por escrito desde la primera reunión.",
    micro: ["Primera consulta sin costo", "Respuesta en 24 h", "Confidencial"],
  },
  contact: {
    phone: "+10000000000",
    phoneDisplay: "+00 0000-0000",
    whatsapp: "10000000000",
    email: "contacto@ejemplo.com",
    hours: [
      { days: "Lunes a viernes", time: "8:00 – 17:00" },
      { days: "Sábado", time: "9:00 – 12:00" },
      { days: "Domingo", time: "Cerrado" },
    ],
    responseTime: "Respondemos en menos de 24 horas hábiles",
    videoCall: true,
  },
  offices: [
    {
      name: "Sede central",
      street: "[Dirección]",
      city: "[Ciudad]",
      region: "[Provincia]",
      country: "[País]",
      countryCode: "CR",
      mapQuery: "Plaza central",
    },
  ],
  social: [],
  stats: [
    { value: 14, suffix: "+", label: "Años de práctica", placeholder: true },
    { value: 850, suffix: "+", label: "Casos atendidos", placeholder: true },
    { value: 6, label: "Áreas de práctica", placeholder: true },
    { value: 24, suffix: " h", label: "Tiempo máximo de respuesta" },
  ],
  areas: [
    {
      slug: "servicios-notariales",
      name: "Servicios notariales",
      short: "Escrituras, poderes, autenticaciones y trámites notariales.",
      icon: "pen",
      image: U("photo-1450101499163-c8848c66ca85"),
      intro:
        "Damos fe pública a sus actos y contratos para que tengan plena validez ante el Registro Nacional, bancos e instituciones. Revisamos cada documento antes de firmar para que sepa exactamente qué está otorgando.",
      covers: [
        "Escrituras públicas y protocolizaciones",
        "Poderes generalísimos, generales, especiales y judiciales",
        "Autenticación de firmas y certificaciones",
        "Declaraciones juradas y actas notariales",
        "Testamentos",
        "Trámites de inscripción ante el Registro Nacional",
      ],
      situations: [
        "Necesita que alguien firme o haga trámites en su nombre mientras está fuera del país.",
        "Un banco o institución le pide un documento autenticado o una certificación notarial.",
        "Quiere dejar por escrito cómo se distribuirán sus bienes.",
      ],
      process: [
        { title: "Revisión", text: "Nos cuenta qué necesita y revisamos los documentos y datos registrales." },
        { title: "Borrador", text: "Preparamos el documento y se lo explicamos en lenguaje sencillo antes de firmar." },
        { title: "Firma", text: "Firma en la oficina o, cuando la ley lo permite, coordinamos otra modalidad." },
        { title: "Inscripción", text: "Presentamos el documento donde corresponda y le avisamos cuando queda inscrito." },
      ],
      fees:
        "Los honorarios notariales se rigen por el arancel profesional vigente [ajustar al colegio de su país]. Antes de empezar le damos un presupuesto por escrito que separa honorarios, timbres e impuestos.",
      faqs: [
        {
          q: "¿Qué tipo de poder necesito?",
          a: "Depende de lo que la otra persona deba hacer. Un poder especial sirve para un acto concreto; uno general o generalísimo da facultades más amplias. En la consulta le recomendamos el mínimo necesario para proteger su patrimonio.",
        },
        {
          q: "¿Qué debo llevar a la firma?",
          a: "Su documento de identidad vigente y los documentos relacionados con el acto (por ejemplo, el número de finca o la cédula jurídica). Le enviamos la lista exacta antes de la cita.",
        },
      ],
      intake: [
        { id: "tramite", label: "¿Qué trámite necesita?", type: "choice", required: true, options: ["Escritura o compraventa", "Poder", "Autenticación o certificación", "Testamento", "Otro trámite"] },
        { id: "fuera-del-pais", label: "¿Alguna de las partes está fuera del país?", type: "choice", options: ["Sí", "No", "No sé"] },
      ],
      leads: ["ana-arce"],
      placeholder: true,
    },
    {
      slug: "asesoria-legal",
      name: "Asesoría jurídica",
      short: "Orientación legal integral en distintas áreas del derecho.",
      icon: "scale",
      image: U("photo-1589829545856-d10d557cf95f"),
      intro:
        "Le explicamos su situación jurídica, sus opciones y los riesgos de cada una, para que decida con información completa. Si su caso requiere un especialista en otra materia, se lo decimos desde el inicio.",
      covers: [
        "Consultas y dictámenes legales",
        "Redacción y revisión de contratos",
        "Cobros y negociación extrajudicial",
        "Acompañamiento en trámites administrativos",
        "Representación en procesos civiles",
      ],
      situations: [
        "Le pidieron firmar un contrato y quiere saber qué implica.",
        "Le deben dinero y quiere intentar recuperarlo sin ir a juicio.",
        "Recibió una notificación y no sabe qué plazo tiene para responder.",
      ],
      process: [
        { title: "Consulta", text: "Escuchamos su caso y revisamos los documentos que tenga." },
        { title: "Estrategia", text: "Le presentamos opciones, costos estimados y tiempos realistas." },
        { title: "Representación", text: "Actuamos en su nombre y le informamos de cada avance." },
        { title: "Cierre", text: "Le entregamos los documentos finales y un resumen de lo resuelto." },
      ],
      fees:
        "Trabajamos con tarifa por consulta, por servicio cerrado o por etapa del proceso, según el caso. Siempre acordamos el monto por escrito antes de empezar.",
      faqs: [
        {
          q: "¿La primera consulta tiene costo?",
          a: "No. La primera consulta sirve para entender su caso y explicarle las opciones. Si decide continuar, le enviamos una propuesta de honorarios.",
        },
        {
          q: "¿Pueden atenderme por videollamada?",
          a: "Sí. Puede agendar la consulta en línea y enviarnos los documentos de forma segura antes de la reunión.",
        },
      ],
      intake: [
        { id: "tema", label: "¿Con qué se relaciona?", type: "choice", required: true, options: ["Revisar o redactar un contrato", "Un cobro o una deuda", "Un trámite ante una institución", "Otro tema"] },
      ],
      leads: ["ana-arce"],
      placeholder: true,
    },
    {
      slug: "derecho-corporativo",
      name: "Derecho corporativo",
      short: "Constitución de empresas, contratos comerciales y cumplimiento.",
      icon: "building",
      image: U("photo-1497366216548-37526070297c"),
      intro:
        "Acompañamos a emprendedores y empresas desde la constitución de la sociedad hasta su operación diaria: contratos, actas, cambios societarios y obligaciones registrales.",
      covers: [
        "Constitución de sociedades anónimas y de responsabilidad limitada",
        "Libros legales, actas de asamblea y cambios de junta directiva",
        "Contratos comerciales, de servicios y de confidencialidad",
        "Registro de Transparencia y Beneficiarios Finales",
        "Fusiones, disoluciones y liquidaciones",
      ],
      situations: [
        "Va a iniciar un negocio y no sabe qué tipo de sociedad le conviene.",
        "Necesita actualizar la junta directiva o el capital social.",
        "Su empresa va a firmar un contrato importante con un proveedor o cliente.",
      ],
      process: [
        { title: "Diagnóstico", text: "Entendemos su modelo de negocio y sus socios." },
        { title: "Estructura", text: "Recomendamos la figura societaria y los pactos entre socios." },
        { title: "Constitución", text: "Redactamos, firmamos e inscribimos ante el Registro Nacional." },
        { title: "Acompañamiento", text: "Le recordamos obligaciones periódicas y atendemos cambios." },
      ],
      fees:
        "Constituciones y trámites societarios con tarifa cerrada. Para empresas en operación ofrecemos un plan mensual de asesoría. [Monto por definir con el bufete]",
      faqs: [
        {
          q: "¿Cuánto tarda constituir una sociedad?",
          a: "Depende de la carga del Registro Nacional y de que los socios tengan sus documentos listos. En la consulta le damos un estimado actualizado.",
        },
        {
          q: "¿Qué obligaciones tiene una sociedad después de inscrita?",
          a: "Entre otras, mantener los libros legales, presentar la declaración de beneficiarios finales y cumplir con las obligaciones tributarias. Le entregamos un calendario con las fechas clave.",
        },
      ],
      intake: [
        { id: "etapa", label: "¿En qué etapa está su empresa?", type: "choice", required: true, options: ["Quiero constituir una sociedad", "Ya existe y necesito cambios", "Necesito un contrato comercial", "Otro"] },
        { id: "socios", label: "¿Cuántos socios hay?", type: "choice", options: ["Solo yo", "2 o 3", "4 o más"] },
      ],
      leads: ["ana-arce"],
      placeholder: true,
    },
    {
      slug: "derecho-inmobiliario",
      name: "Derecho inmobiliario",
      short: "Compraventas, hipotecas, escrituras y trámites de propiedades.",
      icon: "home",
      image: U("photo-1560518883-ce09059eeffa"),
      intro:
        "Revisamos la situación registral de la propiedad antes de que usted pague, redactamos la escritura y la inscribimos. El objetivo es que compre o venda sin sorpresas.",
      covers: [
        "Estudio registral y catastral de la propiedad",
        "Opciones de compra y contratos de arras",
        "Escrituras de compraventa, donación y traspaso",
        "Constitución y cancelación de hipotecas",
        "Segregaciones y reuniones de fincas",
        "Contratos de arrendamiento",
      ],
      situations: [
        "Encontró una propiedad y quiere saber si tiene gravámenes o anotaciones.",
        "Va a firmar con el banco un crédito hipotecario.",
        "Quiere traspasar una propiedad a un familiar.",
      ],
      process: [
        { title: "Estudio", text: "Revisamos el registro, el plano catastrado y los gravámenes." },
        { title: "Contrato", text: "Redactamos la opción o el contrato con las condiciones pactadas." },
        { title: "Escritura", text: "Firmamos la escritura y calculamos impuestos y timbres." },
        { title: "Inscripción", text: "Inscribimos en el Registro Nacional y le entregamos la certificación." },
      ],
      fees:
        "Según el arancel profesional vigente [ajustar al colegio de su país], calculado sobre el valor de la operación. El presupuesto separa honorarios, impuesto de traspaso y timbres.",
      faqs: [
        {
          q: "¿Por qué es importante el estudio registral?",
          a: "Porque muestra si la propiedad tiene hipotecas, embargos, servidumbres u otras anotaciones que pueden afectar la compra. Se hace antes de entregar cualquier dinero.",
        },
        {
          q: "¿Quién paga los gastos de traspaso?",
          a: "Lo definen las partes en el contrato. Le explicamos las opciones habituales para que lo negocie con información.",
        },
      ],
      intake: [
        { id: "operacion", label: "¿Qué operación es?", type: "choice", required: true, options: ["Compra", "Venta", "Alquiler", "Revisión de una propiedad"] },
        { id: "provincia", label: "¿En qué provincia o ciudad está la propiedad?", type: "text", hint: "Solo la provincia o ciudad, sin dirección exacta." },
      ],
      leads: ["ana-arce"],
      placeholder: true,
    },
    {
      slug: "derecho-laboral",
      name: "Derecho laboral",
      short: "Despidos, liquidaciones y conflictos laborales.",
      icon: "users",
      image: U("photo-1521791055366-0d553872125f"),
      intro: "Asesoramos a personas trabajadoras y a empresas en relaciones laborales, despidos y reclamos.",
      covers: ["Cálculo de liquidaciones", "Despidos con y sin responsabilidad patronal", "Reglamentos internos", "Conciliaciones"],
      situations: ["Le despidieron y no sabe si su liquidación es correcta.", "Su empresa necesita un reglamento interno de trabajo."],
      process: [
        { title: "Diagnóstico", text: "Revisamos el contrato, los pagos y la forma en que terminó la relación laboral." },
        { title: "Cálculo", text: "Calculamos lo que corresponde y le explicamos cada rubro." },
        { title: "Negociación", text: "Buscamos un acuerdo antes de llegar a juicio." },
        { title: "Proceso", text: "Si no hay acuerdo, presentamos el reclamo y le representamos." },
      ],
      fees: "Ofrecemos tarifa fija para cálculos y reglamentos, y un porcentaje acordado por escrito para reclamos. [Ejemplo: ajustar a la práctica del bufete.]",
      faqs: [
        { q: "¿Cuánto tiempo tengo para reclamar?", a: "Los plazos dependen de la legislación de cada país. Consúltenos cuanto antes para no perder su derecho." },
      ],
      intake: [
        { id: "lado", label: "¿Consulta como persona trabajadora o como empresa?", type: "choice", required: true, options: ["Persona trabajadora", "Empresa"] },
        { id: "relacion", label: "¿La relación laboral ya terminó?", type: "choice", options: ["Sí", "No", "Está por terminar"] },
      ],
      leads: ["diego-molina"],
      placeholder: true,
    },
    {
      slug: "derecho-de-familia",
      name: "Derecho de familia",
      short: "Divorcios, pensiones alimentarias y custodia.",
      icon: "shield",
      image: U("photo-1582407947304-fd86f028f716"),
      intro: "Acompañamos procesos familiares con sensibilidad y buscando acuerdos que protejan a los hijos.",
      covers: ["Divorcio por mutuo acuerdo", "Pensiones alimentarias", "Guarda, crianza y visitas", "Capitulaciones matrimoniales"],
      situations: ["Quiere divorciarse de mutuo acuerdo.", "Necesita fijar o revisar una pensión alimentaria."],
      process: [
        { title: "Escucha", text: "Entendemos su situación familiar y lo que más le preocupa." },
        { title: "Opciones", text: "Le explicamos las vías posibles, sus tiempos y costos." },
        { title: "Acuerdo", text: "Priorizamos acuerdos que reduzcan el conflicto." },
        { title: "Trámite", text: "Presentamos y damos seguimiento hasta la resolución." },
      ],
      fees: "Tarifa fija para divorcios de mutuo acuerdo y presupuesto por escrito para procesos contenciosos. [Ejemplo: ajustar a la práctica del bufete.]",
      faqs: [
        { q: "¿Podemos divorciarnos sin ir a juicio?", a: "Sí, cuando ambas partes están de acuerdo en los términos. Le ayudamos a redactar el convenio." },
      ],
      intake: [
        { id: "tema", label: "¿Sobre qué tema es?", type: "choice", required: true, options: ["Divorcio", "Pensión alimentaria", "Guarda, crianza o visitas", "Otro tema de familia"] },
        { id: "acuerdo", label: "¿Hay acuerdo entre las partes?", type: "choice", options: ["Sí", "No", "En parte"] },
      ],
      leads: ["lucia-vega"],
      placeholder: true,
    },
  ],
  team: [
    {
      slug: "ana-arce",
      name: "Ana Arce",
      role: "Socia fundadora · Abogada y notaria",
      photo: null,
      areas: ["servicios-notariales", "asesoria-legal", "derecho-corporativo", "derecho-inmobiliario"],
      languages: ["Español", "Inglés"],
      office: "Sede central",
      license: "Colegiatura n.º [ejemplo]",
      bio: [
        "Perfil ficticio de ejemplo. Aquí va un resumen de la trayectoria y el enfoque de trabajo de la persona.",
        "Un segundo párrafo puede contar casos representativos, siempre sin datos confidenciales de clientes.",
      ],
      education: ["Licenciatura en Derecho · [Universidad]", "Especialidad en Derecho Notarial · [Universidad]"],
      highlights: ["[Logro o caso relevante de ejemplo]"],
      email: "ana@ejemplo.com",
      placeholder: true,
    },
    {
      slug: "diego-molina",
      name: "Diego Molina",
      role: "Socio",
      photo: null,
      areas: ["derecho-laboral"],
      languages: ["Español"],
      office: "Sede central",
      license: "Colegiatura n.º [ejemplo]",
      bio: ["Perfil ficticio de ejemplo."],
      education: ["Licenciatura en Derecho · [Universidad]"],
      highlights: ["[Logro o caso relevante de ejemplo]"],
      email: "diego@ejemplo.com",
      placeholder: true,
    },
    {
      slug: "lucia-vega",
      name: "Lucía Vega",
      role: "Asociada",
      photo: null,
      areas: ["derecho-de-familia"],
      languages: ["Español", "Portugués"],
      office: "Sede central",
      license: "Colegiatura n.º [ejemplo]",
      bio: ["Perfil ficticio de ejemplo."],
      education: ["Licenciatura en Derecho · [Universidad]"],
      highlights: ["[Logro o caso relevante de ejemplo]"],
      email: "lucia@ejemplo.com",
      placeholder: true,
    },
  ],
  cases: [
    { id: "c1", area: "derecho-inmobiliario", title: "Compraventa con gravamen no declarado", outcome: "[Resultado de ejemplo: se detectó la anotación antes de la firma y se renegoció el precio.]", year: 2025, placeholder: true },
    { id: "c2", area: "derecho-corporativo", title: "Constitución de sociedad familiar", outcome: "[Resultado de ejemplo: estructura con pacto de socios e inscripción completa.]", year: 2025, placeholder: true },
    { id: "c3", area: "servicios-notariales", title: "Poder especial para cliente en el extranjero", outcome: "[Resultado de ejemplo: trámite completado sin que el cliente viajara.]", year: 2024, placeholder: true },
    { id: "c4", area: "derecho-laboral", title: "Liquidación mal calculada", outcome: "[Resultado de ejemplo: acuerdo conciliatorio por la diferencia adeudada.]", year: 2024, placeholder: true },
    { id: "c5", area: "derecho-de-familia", title: "Divorcio por mutuo acuerdo", outcome: "[Resultado de ejemplo: convenio homologado en un solo trámite.]", year: 2023, placeholder: true },
  ],
  testimonials: [
    { quote: "Me explicaron cada paso y cumplieron los tiempos que prometieron.", author: "Cliente de ejemplo", context: "Derecho inmobiliario", placeholder: true },
    { quote: "Resolvimos el divorcio de mutuo acuerdo sin conflictos innecesarios.", author: "Cliente de ejemplo", context: "Derecho de familia", placeholder: true },
  ],
  affiliations: [
    { name: "[Colegio de abogados de su país]", detail: "Miembros activos · [ejemplo]", placeholder: true },
    { name: "[Registro o dirección de notariado]", detail: "Notaría habilitada · [ejemplo]", placeholder: true },
  ],
  process: [
    { title: "Consulta", text: "Nos cuenta su situación. La primera consulta es sin costo y confidencial." },
    { title: "Estrategia", text: "Le explicamos sus opciones, el costo y el tiempo estimado de cada una." },
    { title: "Representación", text: "Preparamos los documentos y actuamos en su nombre ante quien corresponda." },
    { title: "Resultado", text: "Cerramos el trámite y le entregamos todo por escrito, sin cabos sueltos." },
  ],
  faqs: [
    {
      q: "¿La primera consulta tiene costo?",
      a: "No. La usamos para entender su caso y explicarle las opciones. Si decide continuar, le enviamos una propuesta de honorarios por escrito.",
    },
    {
      q: "¿Cuánto tardan en responder?",
      a: "Respondemos en menos de 24 horas hábiles por teléfono, WhatsApp o correo.",
    },
    {
      q: "¿Lo que les cuento es confidencial?",
      a: "Sí. Toda la información que comparte con nosotros está protegida por el secreto profesional desde la primera conversación.",
    },
    {
      q: "¿Atienden fuera de la ciudad?",
      a: "Atendemos por videollamada en todo el país y coordinamos firmas presenciales según el trámite.",
    },
    {
      q: "¿Este sitio me da asesoría legal?",
      a: "No. El contenido es informativo y no crea una relación abogado-cliente. Para analizar su caso, agende una consulta.",
    },
  ],
  posts: [
    {
      slug: "que-tipo-de-poder-necesito",
      title: "¿Qué tipo de poder necesito? Generalísimo, general o especial",
      excerpt: "Antes de firmar un poder conviene saber qué facultades está entregando. Le explicamos las diferencias en lenguaje sencillo.",
      author: "ana-arce",
      date: "2026-08-12",
      area: "servicios-notariales",
      body: [
        { type: "p", text: "Un poder es un documento por el que usted autoriza a otra persona (apoderado) a actuar en su nombre. En Costa Rica el Código Civil distingue varios tipos, y elegir el correcto protege su patrimonio." },
        { type: "h2", text: "Poder especial" },
        { type: "p", text: "Sirve para un acto concreto: por ejemplo, firmar la venta de una propiedad determinada o retirar un documento. Es el más acotado y, por eso, el más seguro cuando solo necesita resolver una gestión." },
        { type: "h2", text: "Poder general" },
        { type: "p", text: "Permite administrar bienes y realizar actos de administración ordinaria. No incluye, en principio, vender o gravar bienes." },
        { type: "h2", text: "Poder generalísimo" },
        { type: "p", text: "Da facultades amplias, incluida la de vender o hipotecar bienes. Debe otorgarse solo a alguien de absoluta confianza y, en lo posible, con límites claros." },
        { type: "h2", text: "Antes de firmar" },
        { type: "li", text: "Defina qué necesita que haga la otra persona y por cuánto tiempo." },
        { type: "li", text: "Pida que el poder tenga límites de suma o de actos cuando sea posible." },
        { type: "li", text: "Recuerde que puede revocarlo ante notario." },
        { type: "p", text: "Este artículo es informativo y no sustituye una consulta. Cada caso tiene particularidades que conviene revisar con una profesional." },
      ],
    },
    {
      slug: "comprar-propiedad-sin-sorpresas",
      title: "Cómo comprar una propiedad sin sorpresas: el estudio registral",
      excerpt: "Hipotecas, embargos o servidumbres pueden afectar su compra. Así se revisa una propiedad antes de pagar.",
      author: "ana-arce",
      date: "2026-07-03",
      area: "derecho-inmobiliario",
      body: [
        { type: "p", text: "Antes de entregar dinero por una propiedad, conviene revisar su situación en el Registro Nacional. A esta revisión se le llama estudio registral." },
        { type: "h2", text: "Qué se revisa" },
        { type: "li", text: "Quién es el propietario registral y si coincide con quien vende." },
        { type: "li", text: "Hipotecas, embargos, anotaciones o servidumbres." },
        { type: "li", text: "Que el plano catastrado corresponda con la finca y con lo que ve en el terreno." },
        { type: "h2", text: "Después del estudio" },
        { type: "p", text: "Con la información completa se negocian el precio y las condiciones, y se firma una opción de compra o directamente la escritura. Finalmente, la escritura se inscribe en el Registro Nacional." },
        { type: "p", text: "Este artículo es informativo y no sustituye una consulta." },
      ],
    },
    {
      slug: "sociedad-anonima-o-srl",
      title: "¿Sociedad anónima o de responsabilidad limitada? Cómo elegir",
      excerpt: "Las dos figuras más comunes para emprender en Costa Rica tienen diferencias prácticas. Le ayudamos a compararlas.",
      author: "ana-arce",
      date: "2026-05-21",
      area: "derecho-corporativo",
      body: [
        { type: "p", text: "La sociedad anónima (S.A.) y la sociedad de responsabilidad limitada (S.R.L.) son las figuras más usadas para iniciar un negocio. Ambas separan su patrimonio personal del de la empresa, pero se administran distinto." },
        { type: "h2", text: "Diferencias prácticas" },
        { type: "li", text: "La S.A. se administra con una junta directiva y su capital se divide en acciones." },
        { type: "li", text: "La S.R.L. se administra con uno o varios gerentes y su capital se divide en cuotas." },
        { type: "li", text: "La transmisión de acciones suele ser más sencilla que la de cuotas." },
        { type: "h2", text: "Cómo decidir" },
        { type: "p", text: "Depende de cuántos socios tendrá, si piensa recibir inversión y cómo quiere tomar decisiones. En la consulta revisamos su caso y le recomendamos la figura y los pactos entre socios." },
        { type: "p", text: "Este artículo es informativo y no sustituye una consulta." },
      ],
    },
  ],

  about: {
    story: [
      "Historia ficticia de ejemplo. Aquí se cuenta cómo nació el bufete, a quién atiende y qué lo distingue.",
      "Trabajamos con personas, familias y empresas que buscan asesoría cercana: alguien que explique con claridad, responda rápido y cuide cada detalle del documento.",
    ],
    values: [
      { title: "Claridad", text: "Explicamos cada paso y cada costo antes de empezar." },
      { title: "Rigor", text: "Revisamos los documentos con el cuidado que exige la fe pública." },
      { title: "Cercanía", text: "Respondemos en menos de 24 horas y le mantenemos al tanto." },
      { title: "Confidencialidad", text: "Su información está protegida por el secreto profesional." },
    ],
  },
};

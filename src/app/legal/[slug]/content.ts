import { site } from "@/content";

/** Textos legales base. [Revisar con la abogada responsable antes de publicar.] */
export const legalPages: Record<string, { title: string; body: { h?: string; p: string[] }[] }> = {
  privacidad: {
    title: "Política de privacidad",
    body: [
      { p: [`Esta política explica cómo ${site.brand.legalName} trata los datos personales que usted nos envía por este sitio, conforme a la Ley 8968 de Protección de la Persona frente al Tratamiento de sus Datos Personales y su reglamento.`] },
      { h: "Responsable", p: [`${site.brand.legalName}, ${site.offices[0]?.street ?? ""}, ${site.offices[0]?.city ?? ""}. Contacto: ${site.contact.email}.`] },
      { h: "Qué datos recogemos", p: ["Nombre, teléfono o correo, área de interés y el mensaje que escribe en el formulario. No pedimos documentos de identidad ni datos sensibles por el sitio. Le pedimos que no envíe documentos ni detalles confidenciales de su caso hasta la consulta."] },
      { h: "Para qué los usamos", p: ["Únicamente para responder su consulta y, si nos contrata, prestar el servicio. No vendemos ni cedemos sus datos con fines comerciales."] },
      { h: "Su consentimiento", p: ["Antes de enviar el formulario le pedimos que acepte de forma expresa este tratamiento. Dar los datos es voluntario, pero sin un medio de contacto no podemos responderle. Puede retirar su consentimiento en cualquier momento escribiéndonos."] },
      { h: "Quién más los recibe", p: [`Para operar el sitio usamos estos proveedores, que pueden tratar los datos fuera de Costa Rica bajo sus propias medidas de seguridad: ${site.privacy.processors.join("; ")}.`] },
      { h: "Seguridad", p: ["El sitio usa conexión cifrada (HTTPS). Los datos del formulario se envían por POST y nunca aparecen en la dirección (URL) ni en la analítica."] },
      { h: "Conservación", p: [`Conservamos las consultas que no se convierten en un servicio durante ${site.privacy.retentionMonths} meses y luego las eliminamos. Si nos contrata, los datos pasan a su expediente y se rigen por las obligaciones profesionales aplicables.`] },
      { h: "Sus derechos", p: [`Usted puede acceder a sus datos, rectificarlos, suprimirlos o revocar su consentimiento escribiendo a ${site.contact.email}. Si considera que no atendimos su solicitud, puede acudir a la Agencia de Protección de Datos de los Habitantes (PRODHAB).`] },
      { p: ["[Texto base de la plantilla: el bufete debe revisarlo y adaptarlo antes de publicar.]"] },
    ],
  },
  terminos: {
    title: "Términos de uso",
    body: [
      { p: ["Al usar este sitio acepta estos términos. El contenido es informativo y puede cambiar sin previo aviso."] },
      { h: "Propiedad intelectual", p: ["Los textos, el diseño y la marca pertenecen a sus titulares. No pueden reproducirse sin autorización."] },
      { h: "Enlaces externos", p: ["No somos responsables del contenido de sitios de terceros enlazados desde aquí."] },
    ],
  },
  "aviso-legal": {
    title: "Aviso legal",
    body: [
      { p: ["La información de este sitio es general e informativa. No constituye asesoría legal ni crea una relación abogado-cliente. Esa relación solo existe cuando se acuerda por escrito."] },
      { p: ["Enviar un mensaje por el formulario, WhatsApp o correo no crea una relación profesional. No envíe información confidencial hasta que hayamos confirmado que podemos atenderle."] },
      { p: ["Los resultados anteriores no garantizan resultados futuros. Cada caso depende de sus hechos particulares."] },
    ],
  },
  cookies: {
    title: "Política de cookies",
    body: [
      { p: ["Usamos almacenamiento local esencial para recordar su tema (claro u oscuro) y su elección sobre cookies."] },
      { h: "Analítica", p: ["Solo si usted la acepta, registramos eventos anónimos como clics en «Llamar» o envíos del formulario para mejorar el sitio. Por defecto está desactivada."] },
      { h: "Cambiar su elección", p: ["Puede borrar los datos del sitio desde la configuración de su navegador y el aviso volverá a aparecer."] },
    ],
  },
};

/**
 * Correo transaccional con la API HTTP de Resend (https://resend.com), sin SDK.
 * Requiere RESEND_API_KEY y MAIL_FROM (un remitente de un dominio verificado en Resend).
 */
export type Mail = { to: string; subject: string; text: string; replyTo?: string };

export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.MAIL_FROM);
}

export async function sendMail(mail: Mail): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  if (!key || !from) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [mail.to], subject: mail.subject, text: mail.text, ...(mail.replyTo && { reply_to: mail.replyTo }) }),
  });
  return res.ok;
}

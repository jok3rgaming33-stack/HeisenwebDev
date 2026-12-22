import nodemailer from "nodemailer";

/** Envoi par la boîte OVH (Zimbra). Seule variable obligatoire dans Vercel : SMTP_PASSWORD. */
export const DEFAULT_ADDRESS = "contact@heisenweb.fr";

export const mailReady = () => Boolean(process.env.SMTP_PASSWORD);

export function mailer() {
  const user = process.env.SMTP_USER || DEFAULT_ADDRESS;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "ssl0.ovh.net",
    port: 465,
    secure: true,
    auth: { user, pass: process.env.SMTP_PASSWORD },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });
  return { transport, user };
}

/** Message simple, sans mise en forme. Renvoie false si l'envoi échoue, sans bloquer la page. */
export async function sendMail(to: string | string[], subject: string, text: string) {
  if (!mailReady()) {
    console.error("[mail] SMTP_PASSWORD n'est pas défini");
    return false;
  }
  try {
    const { transport, user } = mailer();
    // Un message par destinataire : les adresses ne sont pas visibles entre elles.
    for (const address of [to].flat()) {
      await transport.sendMail({ from: { name: "HeisenWeb", address: user }, to: address, subject: subject.replace(/[\r\n]+/g, " "), text });
    }
    return true;
  } catch (error) {
    console.error("[mail] échec SMTP :", error instanceof Error ? error.message : error);
    return false;
  }
}

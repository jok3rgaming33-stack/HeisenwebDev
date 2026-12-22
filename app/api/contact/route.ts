import nodemailer from "nodemailer";
import { euros, summarize } from "@/lib/tarifs";

/**
 * Formulaire de contact : envoie le message par la boîte OVH (Zimbra).
 * Variable à définir dans Vercel : SMTP_PASSWORD (mot de passe de contact@heisenweb.fr).
 * Facultatif : SMTP_USER, SMTP_HOST, CONTACT_TO.
 */

const DEFAULT_ADDRESS = "contact@heisenweb.fr";

const LIMITS = { name: 80, email: 160, message: 4000 };
const MAX_BODY = 20_000;

// Anti-abus simple, par instance de serveur : 5 envois par heure et par adresse IP.
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((at) => now - at < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

function fail(status: number, error: string) {
  return Response.json({ ok: false, error }, { status });
}

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

/** Relit la sélection d'options et recalcule le total à partir des prix du site. */
function readSelection(value: unknown) {
  if (!value || typeof value !== "object") return null;
  const { offer, options } = value as { offer?: unknown; options?: unknown };
  const quote = summarize({
    offer: typeof offer === "string" ? offer : null,
    options: options && typeof options === "object" ? (options as Record<string, number>) : {},
  });
  if (!quote.offer && quote.lines.length === 0) return null;

  const count = quote.lines.length;
  const label = [quote.offer?.name, count > 0 && `${count} option${count > 1 ? "s" : ""}`].filter(Boolean).join(" + ");
  const details = [
    quote.offer ? `- ${quote.offer.name} : ${euros(quote.offer.price)}` : "- Aucune offre de départ choisie",
    ...quote.lines.map(
      (line) =>
        `- ${line.name}${line.unit ? ` × ${line.quantity} (${line.unit})` : ""} : ${line.price === null ? "sur étude" : euros(line.price)}`,
    ),
    `Total estimé : ${euros(quote.total)}${quote.onStudy ? " + matériel sur étude" : ""}`,
  ].join("\n");
  return { label, details };
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    let host = "";
    try {
      host = new URL(origin).host;
    } catch {
      /* origine illisible : refusée ci-dessous */
    }
    if (host !== request.headers.get("host")) return fail(403, "Envoi refusé.");
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY) return fail(413, "Message trop long.");

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return fail(400, "Envoi illisible.");
  }

  // Champ piège invisible : seul un robot le remplit. On répond « ok » sans rien envoyer.
  if (text(body.website)) return Response.json({ ok: true });

  const name = text(body.name).replace(/[\r\n]+/g, " ");
  const email = text(body.email);
  const message = text(body.message);
  const quote = readSelection(body.selection);
  const offer = quote?.label ?? text(body.offer).replace(/[\r\n]+/g, " ").slice(0, 60);

  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(email) || email.length > LIMITS.email) {
    return fail(400, "Indiquez une adresse e-mail valide.");
  }
  if (name.length > LIMITS.name) return fail(400, "Nom trop long.");
  if (!quote && message.length < 10) return fail(400, "Décrivez votre projet en quelques mots (10 caractères minimum).");
  if (message.length > LIMITS.message) return fail(400, `Message trop long (${LIMITS.message} caractères maximum).`);

  const pass = process.env.SMTP_PASSWORD;
  if (!pass) {
    console.error("[contact] SMTP_PASSWORD n'est pas défini");
    return fail(503, "Le formulaire est momentanément indisponible.");
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "inconnue";
  if (tooMany(ip)) return fail(429, "Trop d'envois. Réessayez dans une heure.");

  const user = process.env.SMTP_USER || DEFAULT_ADDRESS;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "ssl0.ovh.net",
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });

  try {
    await transport.sendMail({
      from: { name: "Site HeisenWeb", address: user },
      to: process.env.CONTACT_TO || DEFAULT_ADDRESS,
      replyTo: { name: name || email, address: email },
      subject: `${offer ? `Demande de devis (${offer})` : "Nouveau message du site"}${name ? ` — ${name}` : ""}`,
      text: `${message || "(pas de message)"}\n\n---\n${quote ? `Sélection sur le site\n${quote.details}\n\n` : offer ? `Offre : ${offer}\n` : ""}Nom : ${name || "(non renseigné)"}\nE-mail : ${email}\nEnvoyé depuis le formulaire de www.heisenweb.fr`,
    });
  } catch (error) {
    console.error("[contact] échec SMTP :", error instanceof Error ? error.message : error);
    return fail(502, "L'envoi a échoué.");
  }

  return Response.json({ ok: true });
}

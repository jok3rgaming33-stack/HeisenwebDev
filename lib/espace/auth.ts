import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { db, espaceReady, isId } from "@/lib/espace/db";
import { DEFAULT_ADDRESS, sendMail } from "@/lib/mail";

const COOKIE = "heisenweb_espace";
const LINK_MINUTES = 30;
const SESSION_DAYS = 30;

export const SITE_URL = process.env.SITE_URL || "https://www.heisenweb.fr";
export const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || DEFAULT_ADDRESS).toLowerCase();

export type Session = { email: string; admin: boolean };

// Seule l'empreinte des jetons est gardée en base : une fuite de la base ne permet pas de se connecter.
const digest = (token: string) => createHash("sha256").update(token).digest("hex");
const newToken = () => randomBytes(32).toString("base64url");

export const cleanEmail = (value: unknown) => (typeof value === "string" ? value.trim().toLowerCase() : "");
export const validEmail = (email: string) =>
  email.length <= 160 && /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(email);

/** Prépare un lien de connexion et l'envoie, si l'adresse est connue. Ne dit jamais si elle l'est. */
export async function sendLoginLink(email: string, ip: string) {
  const sql = await db();
  await sql`delete from liens where cree_le < now() - interval '1 day'`;
  await sql`delete from sessions where expire_le < now()`;

  const [count] = await sql`
    select count(*) filter (where email = ${email} and cree_le > now() - interval '15 minutes')::int as adresse,
           count(*) filter (where ip = ${ip} and cree_le > now() - interval '1 hour')::int as ip
    from liens`;
  if (count.adresse >= 3 || count.ip >= 15) return;

  const token = newToken();
  // Une tentative est enregistrée même pour une adresse inconnue, pour que la limite s'applique aussi.
  await sql`insert into liens (jeton, email, ip, expire_le) values (${digest(token)}, ${email}, ${ip}, now() + ${`${LINK_MINUTES} minutes`}::interval)`;

  if (email !== ADMIN_EMAIL) {
    const [known] = await sql`select 1 from projets where ${email} = any(emails) and not archive limit 1`;
    if (!known) return;
  }
  // Le jeton est placé après « # » : il n'apparaît ni dans les journaux du serveur, ni dans les statistiques.
  await sendMail(
    email,
    "Votre lien de connexion HeisenWeb",
    `Bonjour,\n\nVoici votre lien pour ouvrir votre espace projet :\n${SITE_URL}/espace-client/connexion#${token}\n\nIl est valable ${LINK_MINUTES} minutes et ne sert qu'une fois.\nSi vous n'avez rien demandé, ignorez ce message.\n\nJérémie Dardy, HeisenWeb`,
  );
}

/** Échange un lien valable contre une session. */
export async function openSession(token: string) {
  if (!/^[\w-]{43}$/.test(token)) return null;
  const sql = await db();
  const [link] = await sql`
    update liens set utilise = true where jeton = ${digest(token)} and not utilise and expire_le > now() returning email`;
  if (!link) return null;
  const email = link.email as string;

  // Une adresse inconnue a un lien en base, mais il n'a jamais été envoyé. On vérifie quand même.
  if (email !== ADMIN_EMAIL) {
    const [known] = await sql`select 1 from projets where ${email} = any(emails) and not archive limit 1`;
    if (!known) return null;
  }
  const session = newToken();
  await sql`insert into sessions (jeton, email, expire_le) values (${digest(session)}, ${email}, now() + ${`${SESSION_DAYS} days`}::interval)`;
  (await cookies()).set(COOKIE, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 3600,
  });
  return { email, admin: email === ADMIN_EMAIL };
}

export async function closeSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token && espaceReady()) {
    const sql = await db();
    await sql`delete from sessions where jeton = ${digest(token)}`;
  }
  jar.delete(COOKIE);
}

export const getSession = cache(async (): Promise<Session | null> => {
  // Lu en premier : ces pages dépendent du visiteur et ne doivent jamais être préparées à l'avance.
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !espaceReady()) return null;
  const sql = await db();
  const [row] = await sql`select email from sessions where jeton = ${digest(token)} and expire_le > now()`;
  return row ? { email: row.email, admin: row.email === ADMIN_EMAIL } : null;
});

export async function requireSession() {
  return (await getSession()) ?? redirect("/espace-client");
}

/** Un client qui tente d'ouvrir l'admin voit une page introuvable. */
export async function requireAdmin() {
  const session = await requireSession();
  if (!session.admin) notFound();
  return session;
}

/** Vrai si la personne peut voir ce projet : l'admin, ou une adresse inscrite sur un projet ouvert. */
export async function canOpen(session: Session, projectId: unknown) {
  if (!isId(projectId)) return false;
  const sql = await db();
  const [row] = session.admin
    ? await sql`select 1 from projets where id = ${projectId}`
    : await sql`select 1 from projets where id = ${projectId} and ${session.email} = any(emails) and not archive`;
  return Boolean(row);
}

export async function clientIp() {
  return (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "inconnue";
}

"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { ADMIN_EMAIL, canOpen, cleanEmail, clientIp, closeSession, getSession, openSession, sendLoginLink, SITE_URL, validEmail } from "@/lib/espace/auth";
import { db, espaceReady, isId } from "@/lib/espace/db";
import { DEFAULT_STEPS } from "@/lib/espace/projets";
import { sendMail } from "@/lib/mail";
import { STATUS_LABELS } from "@/lib/projet";

export type Result = { error?: string; notice?: string };

const field = (form: FormData, name: string, max: number) => String(form.get(name) ?? "").trim().slice(0, max);
const REFUSED: Result = { error: "Action refusée. Rechargez la page." };

async function admin() {
  const session = await getSession();
  return session?.admin ? session : null;
}

/* ---------- Connexion ---------- */

export async function requestLink(form: FormData): Promise<Result> {
  const email = cleanEmail(form.get("email"));
  if (!validEmail(email)) return { error: "Indiquez une adresse e-mail valide." };
  if (!espaceReady()) return { error: "L’espace client ouvre bientôt." };
  const ip = await clientIp();
  // Envoi après la réponse : sa durée ne révèle pas si l'adresse est connue.
  after(() => sendLoginLink(email, ip).catch((e) => console.error("[espace] lien :", e instanceof Error ? e.message : e)));
  return { notice: "Si cette adresse est liée à un projet, un lien de connexion arrive dans quelques instants. Pensez à regarder dans les indésirables." };
}

export async function login(token: string): Promise<Result> {
  if (!espaceReady()) return { error: "L’espace client ouvre bientôt." };
  const session = await openSession(String(token));
  if (!session) return { error: "Ce lien a expiré ou a déjà servi." };
  redirect(session.admin ? "/espace-client/admin" : "/espace-client/projets");
}

export async function logout() {
  await closeSession();
  redirect("/espace-client");
}

/* ---------- Côté client ---------- */

async function openUpdate(updateId: unknown) {
  const session = await getSession();
  if (!session || !isId(updateId)) return null;
  const sql = await db();
  const [row] = await sql`
    select a.id, a.titre, a.avis, a.element_id, a.projet_id, p.client, p.emails
    from avancees a join projets p on p.id = a.projet_id where a.id = ${updateId}`;
  return row && (await canOpen(session, row.projet_id)) ? { session, row, sql } : null;
}

export async function review(updateId: string, form: FormData): Promise<Result> {
  const open = await openUpdate(updateId);
  // Seul le client valide : son accord doit venir de lui.
  if (!open || open.session.admin) return REFUSED;
  const { session, row, sql } = open;
  const accepted = form.get("avis") === "valide";
  const text = field(form, "texte", 2000);
  if (!accepted && !text) return { error: "Dites-moi ce qu’il faut changer." };

  const done = await sql.begin(async (tx) => {
    const [updated] = await tx`
      update avancees set avis = ${accepted ? "valide" : "correction"} where id = ${row.id} and avis = 'attente' returning id`;
    if (!updated) return false;
    await tx`insert into messages (avancee_id, auteur, email, type, texte)
      values (${row.id}, 'client', ${session.email}, ${accepted ? "validation" : "correction"}, ${text})`;
    if (row.element_id) await tx`update elements set statut = ${accepted ? "fait" : "en-cours"} where id = ${row.element_id}`;
    return true;
  });
  refresh();
  if (!done) return { error: "Une réponse a déjà été donnée." };
  after(() =>
    sendMail(
      ADMIN_EMAIL,
      `${accepted ? "Validé" : "Correction demandée"} : ${row.titre} (${row.client})`,
      `${session.email} ${accepted ? "a validé" : "demande une correction pour"} « ${row.titre} ».\n${text ? `\n${text}\n` : ""}\n${SITE_URL}/espace-client/admin/${row.projet_id}`,
    ),
  );
  return {};
}

export async function comment(updateId: string, form: FormData): Promise<Result> {
  const open = await openUpdate(updateId);
  if (!open) return REFUSED;
  const { session, row, sql } = open;
  const text = field(form, "texte", 2000);
  if (!text) return { error: "Écrivez votre commentaire." };
  await sql`insert into messages (avancee_id, auteur, email, texte) values (${row.id}, ${session.admin ? "admin" : "client"}, ${session.email}, ${text})`;
  refresh();
  after(() =>
    session.admin
      ? sendMail(row.emails, `Réponse sur votre projet : ${row.titre}`, `Bonjour,\n\nJ'ai répondu à propos de « ${row.titre} » :\n\n${text}\n\nVotre espace : ${SITE_URL}/espace-client/projets/${row.projet_id}\n\nJérémie Dardy, HeisenWeb`)
      : sendMail(ADMIN_EMAIL, `Commentaire : ${row.titre} (${row.client})`, `${session.email} :\n\n${text}\n\n${SITE_URL}/espace-client/admin/${row.projet_id}`),
  );
  return {};
}

async function openRequest(requestId: unknown) {
  const session = await getSession();
  if (!session || !isId(requestId)) return null;
  const sql = await db();
  const [row] = await sql`
    select d.id, d.titre, d.type, d.projet_id, p.client from demandes d join projets p on p.id = d.projet_id where d.id = ${requestId}`;
  return row && (await canOpen(session, row.projet_id)) ? { session, row, sql } : null;
}

export async function sendText(requestId: string, form: FormData): Promise<Result> {
  const open = await openRequest(requestId);
  if (!open || open.session.admin || open.row.type !== "texte") return REFUSED;
  const text = field(form, "texte", 20000);
  if (!text) return { error: "Le texte est vide." };
  await open.sql`update demandes set texte = ${text}, recue = true where id = ${open.row.id}`;
  refresh();
  after(() => sendMail(ADMIN_EMAIL, `Texte reçu : ${open.row.titre} (${open.row.client})`, `${open.session.email} a déposé :\n\n${text}\n\n${SITE_URL}/espace-client/admin/${open.row.projet_id}`));
  return {};
}

/** À appeler quand tous les fichiers d'une demande sont arrivés. */
export async function finishDeposit(requestId: string, ids: string[]): Promise<Result> {
  const open = await openRequest(requestId);
  if (!open || open.session.admin || !Array.isArray(ids)) return REFUSED;
  const { sql, row, session } = open;
  const files = await sql`select nom from fichiers where demande_id = ${row.id} and complet and id = any(${ids.filter(isId).slice(0, 50)}::uuid[])`;
  if (files.length === 0) return REFUSED;
  await sql`update demandes set recue = true where id = ${row.id}`;
  refresh();
  after(() => sendMail(ADMIN_EMAIL, `Fichiers reçus : ${row.titre} (${row.client})`, `${session.email} a déposé :\n${files.map((f) => `- ${f.nom}`).join("\n")}\n\n${SITE_URL}/espace-client/admin/${row.projet_id}`));
  return {};
}

export async function removeFile(fileId: string): Promise<Result> {
  const session = await getSession();
  if (!session || !isId(fileId)) return REFUSED;
  const sql = await db();
  const [file] = await sql`select projet_id, demande_id, auteur from fichiers where id = ${fileId}`;
  if (!file || !(await canOpen(session, file.projet_id)) || (!session.admin && file.auteur !== "client")) return REFUSED;
  await sql`delete from fichiers where id = ${fileId}`;
  if (file.demande_id) {
    await sql`update demandes set recue = false where id = ${file.demande_id}
      and not exists (select 1 from fichiers where demande_id = ${file.demande_id} and complet)`;
  }
  refresh();
  return {};
}

/* ---------- Côté admin ---------- */

function readEmails(value: string) {
  const emails = [...new Set(value.split(/[\s,;]+/).map(cleanEmail).filter(Boolean))];
  return emails.length > 0 && emails.length <= 10 && emails.every(validEmail) && !emails.includes(ADMIN_EMAIL) ? emails : null;
}
const BAD_EMAILS: Result = { error: "Indiquez une ou plusieurs adresses e-mail valides, différentes de la vôtre." };

export async function createProject(form: FormData): Promise<Result> {
  if (!(await admin())) return REFUSED;
  const client = field(form, "client", 80);
  const title = field(form, "titre", 80);
  const emails = readEmails(field(form, "emails", 1000));
  if (!client || !title) return { error: "Indiquez le client et le nom du projet." };
  if (!emails) return BAD_EMAILS;
  const sql = await db();
  const id = await sql.begin(async (tx) => {
    const [project] = await tx`insert into projets (client, titre, planning, emails) values (${client}, ${title}, ${field(form, "planning", 80)}, ${emails}) returning id`;
    for (const [i, step] of DEFAULT_STEPS.entries()) {
      const [row] = await tx`insert into etapes (projet_id, position, nom, poids) values (${project.id}, ${i}, ${step.name}, ${step.weight}) returning id`;
      for (const label of step.items) await tx`insert into elements (etape_id, libelle) values (${row.id}, ${label})`;
    }
    await tx`insert into demandes (projet_id, titre, aide, type) values
      (${project.id}, 'Votre logo', 'PNG, SVG ou PDF', 'fichier'),
      (${project.id}, 'Votre texte de présentation', 'Qui vous êtes, depuis quand, ce qui vous rend différent', 'texte')`;
    return project.id as string;
  });
  redirect(`/espace-client/admin/${id}`);
}

export async function saveProject(id: string, form: FormData): Promise<Result> {
  if (!(await admin()) || !isId(id)) return REFUSED;
  const client = field(form, "client", 80);
  const title = field(form, "titre", 80);
  const emails = readEmails(field(form, "emails", 1000));
  if (!client || !title) return { error: "Indiquez le client et le nom du projet." };
  if (!emails) return BAD_EMAILS;
  const sql = await db();
  await sql`update projets set client = ${client}, titre = ${title}, planning = ${field(form, "planning", 80)}, emails = ${emails} where id = ${id}`;
  refresh();
  return { notice: "Enregistré." };
}

export async function setArchived(id: string, archived: boolean): Promise<Result> {
  if (!(await admin()) || !isId(id)) return REFUSED;
  const sql = await db();
  await sql`update projets set archive = ${Boolean(archived)} where id = ${id}`;
  refresh();
  return {};
}

export async function deleteProject(id: string): Promise<Result> {
  if (!(await admin()) || !isId(id)) return REFUSED;
  const sql = await db();
  await sql`delete from projets where id = ${id}`;
  redirect("/espace-client/admin");
}

export async function invite(id: string): Promise<Result> {
  if (!(await admin()) || !isId(id)) return REFUSED;
  const sql = await db();
  const [project] = await sql`select titre, emails from projets where id = ${id} and not archive`;
  if (!project) return REFUSED;
  const sent = await sendMail(
    project.emails,
    `Votre espace projet est ouvert : ${project.titre}`,
    `Bonjour,\n\nVotre espace est prêt. Vous y suivez l'avancement de « ${project.titre} », vous validez chaque étape et vous déposez vos fichiers.\n\nPour entrer, indiquez cette adresse e-mail ici :\n${SITE_URL}/espace-client\n\nVous recevrez un lien de connexion, sans mot de passe à retenir.\n\nÀ bientôt,\nJérémie Dardy, HeisenWeb`,
  );
  return sent ? { notice: `Invitation envoyée à ${project.emails.join(", ")}.` } : { error: "L’e-mail n’est pas parti. Réessayez dans un moment." };
}

export async function saveSteps(id: string, form: FormData): Promise<Result> {
  if (!(await admin()) || !isId(id)) return REFUSED;
  const sql = await db();
  const rows = await sql`select id from etapes where projet_id = ${id}`;
  const steps = rows.map((row) => ({ id: row.id as string, name: field(form, `nom-${row.id}`, 40), weight: Number(form.get(`poids-${row.id}`)) }));
  if (steps.some((s) => !s.name || !Number.isInteger(s.weight) || s.weight < 0)) return { error: "Vérifiez les noms et les pourcentages." };
  const total = steps.reduce((sum, s) => sum + s.weight, 0);
  if (total !== 100) return { error: `Le total doit faire 100. Il fait ${total}.` };
  await sql.begin(async (tx) => {
    for (const s of steps) await tx`update etapes set nom = ${s.name}, poids = ${s.weight} where id = ${s.id}`;
  });
  refresh();
  return { notice: "Enregistré." };
}

export async function addItem(stepId: string, form: FormData): Promise<Result> {
  if (!(await admin()) || !isId(stepId)) return REFUSED;
  const label = field(form, "libelle", 80);
  if (!label) return { error: "Donnez un nom à l’élément." };
  const sql = await db();
  await sql`insert into elements (etape_id, libelle) values (${stepId}, ${label})`;
  refresh();
  return {};
}

export async function setItemStatus(itemId: string, status: string): Promise<Result> {
  if (!(await admin()) || !isId(itemId) || !Object.hasOwn(STATUS_LABELS, status)) return REFUSED;
  const sql = await db();
  await sql`update elements set statut = ${status} where id = ${itemId}`;
  refresh();
  return {};
}

export async function deleteItem(itemId: string): Promise<Result> {
  if (!(await admin()) || !isId(itemId)) return REFUSED;
  const sql = await db();
  await sql`delete from elements where id = ${itemId}`;
  refresh();
  return {};
}

export async function publish(id: string, fileId: string | null, form: FormData): Promise<Result> {
  if (!(await admin()) || !isId(id)) return REFUSED;
  const title = field(form, "titre", 120);
  const text = field(form, "texte", 4000);
  if (!title) return { error: "Donnez un titre à cette avancée." };
  const sql = await db();
  const [project] = await sql`select titre, emails from projets where id = ${id}`;
  if (!project) return REFUSED;
  const wantsReview = form.get("validation") === "oui";
  const itemValue = form.get("element");
  const [item] = isId(itemValue)
    ? await sql`select l.id from elements l join etapes e on e.id = l.etape_id where l.id = ${itemValue} and e.projet_id = ${id}`
    : [];
  const [file] = isId(fileId) ? await sql`select id from fichiers where id = ${fileId} and projet_id = ${id} and complet` : [];
  await sql.begin(async (tx) => {
    await tx`insert into avancees (projet_id, element_id, fichier_id, titre, texte, avis)
      values (${id}, ${item?.id ?? null}, ${file?.id ?? null}, ${title}, ${text}, ${wantsReview ? "attente" : "aucun"})`;
    if (item && wantsReview) await tx`update elements set statut = 'a-valider' where id = ${item.id}`;
  });
  refresh();
  if (form.get("prevenir") !== "oui") return { notice: "Publié, sans e-mail au client." };
  const sent = await sendMail(
    project.emails,
    `Du nouveau sur votre projet : ${title}`,
    `Bonjour,\n\n${title}\n${text ? `\n${text}\n` : ""}\n${wantsReview ? "J'ai besoin de votre accord pour continuer." : "Rien à faire de votre côté, c'est pour vous tenir au courant."}\nVotre espace : ${SITE_URL}/espace-client/projets/${id}\n\nJérémie Dardy, HeisenWeb`,
  );
  return { notice: sent ? "Publié. Le client est prévenu par e-mail." : "Publié, mais l’e-mail au client n’est pas parti." };
}

export async function deleteUpdate(updateId: string): Promise<Result> {
  if (!(await admin()) || !isId(updateId)) return REFUSED;
  const sql = await db();
  await sql.begin(async (tx) => {
    const [row] = await tx`delete from avancees where id = ${updateId} returning fichier_id, element_id, avis`;
    if (row?.fichier_id) await tx`delete from fichiers where id = ${row.fichier_id}`;
    if (row?.element_id && row.avis === "attente") await tx`update elements set statut = 'en-cours' where id = ${row.element_id} and statut = 'a-valider'`;
  });
  refresh();
  return {};
}

export async function addRequest(id: string, form: FormData): Promise<Result> {
  if (!(await admin()) || !isId(id)) return REFUSED;
  const title = field(form, "titre", 120);
  if (!title) return { error: "Indiquez ce que vous attendez du client." };
  const kind = form.get("type") === "texte" ? "texte" : "fichier";
  const sql = await db();
  const [project] = await sql`select emails from projets where id = ${id}`;
  if (!project) return REFUSED;
  await sql`insert into demandes (projet_id, titre, aide, type) values (${id}, ${title}, ${field(form, "aide", 200)}, ${kind})`;
  refresh();
  if (form.get("prevenir") !== "oui") return { notice: "Demande ajoutée, sans e-mail au client." };
  const sent = await sendMail(project.emails, `J'ai besoin de vous : ${title}`, `Bonjour,\n\nPour continuer votre projet, il me faut : ${title}.\nVous pouvez le déposer dans votre espace :\n${SITE_URL}/espace-client/projets/${id}\n\nJérémie Dardy, HeisenWeb`);
  return { notice: sent ? "Demande ajoutée. Le client est prévenu par e-mail." : "Demande ajoutée, mais l’e-mail n’est pas parti." };
}

export async function setReceived(requestId: string, received: boolean): Promise<Result> {
  if (!(await admin()) || !isId(requestId)) return REFUSED;
  const sql = await db();
  await sql`update demandes set recue = ${Boolean(received)} where id = ${requestId}`;
  refresh();
  return {};
}

export async function deleteRequest(requestId: string): Promise<Result> {
  if (!(await admin()) || !isId(requestId)) return REFUSED;
  const sql = await db();
  await sql`delete from demandes where id = ${requestId}`;
  refresh();
  return {};
}

import "server-only";
import { db } from "@/lib/espace/db";
import type { ItemStatus, Step } from "@/lib/projet";

export type FileInfo = { id: string; name: string; mime: string; size: number };
export type Message = { id: string; author: "client" | "admin"; kind: "message" | "validation" | "correction"; text: string; date: string };
export type Update = {
  id: string;
  title: string;
  text: string;
  review: "aucun" | "attente" | "valide" | "correction";
  date: string;
  file: FileInfo | null;
  messages: Message[];
};
export type Request = { id: string; title: string; hint: string; kind: "fichier" | "texte"; text: string | null; received: boolean; files: FileInfo[] };
export type Project = {
  id: string;
  client: string;
  title: string;
  schedule: string;
  emails: string[];
  archived: boolean;
  steps: Step[];
  updates: Update[];
  requests: Request[];
};

const dates = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Paris" });
const when = (value: Date) => dates.format(value);

export const DEFAULT_STEPS: { name: string; weight: number; items: string[] }[] = [
  { name: "Cadrage", weight: 10, items: ["Besoin mis par écrit", "Devis signé"] },
  { name: "Maquettes", weight: 20, items: ["Maquette de l’accueil", "Maquette des autres pages"] },
  { name: "Création", weight: 45, items: ["Page d’accueil"] },
  { name: "Corrections", weight: 15, items: ["Vos essais", "Dernières retouches"] },
  { name: "En ligne", weight: 10, items: ["Nom de domaine branché", "Ouverture au public"] },
];

/** Charge les étapes de plusieurs projets, rangées par projet. */
async function loadSteps(ids: string[]) {
  const byProject = new Map<string, Step[]>(ids.map((id) => [id, []]));
  if (ids.length === 0) return byProject;
  const sql = await db();
  const rows = await sql`
    select e.projet_id, e.id, e.nom, e.poids, l.id as element_id, l.libelle, l.statut
    from etapes e left join elements l on l.etape_id = e.id
    where e.projet_id = any(${ids}::uuid[]) order by e.position, l.position`;
  for (const row of rows) {
    const steps = byProject.get(row.projet_id)!;
    let step = steps.find((s) => s.id === row.id);
    if (!step) steps.push((step = { id: row.id, name: row.nom, weight: row.poids, items: [] }));
    if (row.element_id) step.items.push({ id: row.element_id, label: row.libelle, status: row.statut as ItemStatus });
  }
  return byProject;
}

export async function listProjects(email: string | null) {
  const sql = await db();
  const rows = email
    ? await sql`select id, client, titre, planning, archive from projets where ${email} = any(emails) and not archive order by cree_le desc`
    : await sql`select id, client, titre, planning, archive from projets order by archive, cree_le desc`;
  const steps = await loadSteps(rows.map((row) => row.id));
  return rows.map((row) => ({
    id: row.id as string,
    client: row.client as string,
    title: row.titre as string,
    schedule: row.planning as string,
    archived: row.archive as boolean,
    steps: steps.get(row.id)!,
  }));
}

/** À appeler seulement après canOpen() ou requireAdmin(). */
export async function loadProject(id: string): Promise<Project | null> {
  const sql = await db();
  const [[project], steps, updates, messages, requests, files] = await Promise.all([
    sql`select * from projets where id = ${id}`,
    loadSteps([id]),
    sql`select * from avancees where projet_id = ${id} order by cree_le desc`,
    sql`select m.* from messages m join avancees a on a.id = m.avancee_id where a.projet_id = ${id} order by m.cree_le`,
    sql`select * from demandes where projet_id = ${id} order by recue, cree_le`,
    sql`select id, demande_id, nom, mime, taille from fichiers where projet_id = ${id} and complet order by cree_le`,
  ]);
  if (!project) return null;
  const toFile = (f: (typeof files)[number]): FileInfo => ({ id: f.id, name: f.nom, mime: f.mime, size: f.taille });

  return {
    id: project.id,
    client: project.client,
    title: project.titre,
    schedule: project.planning,
    emails: project.emails,
    archived: project.archive,
    steps: steps.get(id)!,
    updates: updates.map((u) => {
      const file = files.find((f) => f.id === u.fichier_id);
      return {
        id: u.id,
        title: u.titre,
        text: u.texte,
        review: u.avis,
        date: when(u.cree_le),
        file: file ? toFile(file) : null,
        messages: messages
          .filter((m) => m.avancee_id === u.id)
          .map((m) => ({ id: m.id, author: m.auteur, kind: m.type, text: m.texte, date: when(m.cree_le) })),
      };
    }),
    requests: requests.map((r) => ({
      id: r.id,
      title: r.titre,
      hint: r.aide,
      kind: r.type,
      text: r.texte,
      received: r.recue,
      files: files.filter((f) => f.demande_id === r.id).map(toFile),
    })),
  };
}

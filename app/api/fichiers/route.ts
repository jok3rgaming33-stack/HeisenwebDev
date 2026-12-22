import { canOpen, getSession } from "@/lib/espace/auth";
import { db, isId } from "@/lib/espace/db";
import { MAX_FILE_SIZE, MAX_PROJECT_SIZE } from "@/lib/fichiers";
import { sameOrigin } from "@/lib/origin";

const fail = (status: number, error: string) => Response.json({ error }, { status });

/** Annonce un fichier. Le contenu arrive ensuite par morceaux sur /api/fichiers/[id]. */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail(403, "Envoi refusé.");
  const session = await getSession();
  if (!session) return fail(401, "Votre session a expiré. Reconnectez-vous.");
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const projectId = body?.projet;
  if (!body || !isId(projectId) || !(await canOpen(session, projectId))) return fail(404, "Projet introuvable.");

  const name = String(body.nom ?? "").replace(/[\u0000-\u001f\u007f/\\]+/g, " ").trim().slice(0, 150) || "fichier";
  const type = String(body.type ?? "").toLowerCase();
  const mime = /^[\w.+-]+\/[\w.+-]+$/.test(type) ? type.slice(0, 100) : "application/octet-stream";
  const size = Number(body.taille);
  if (!Number.isInteger(size) || size <= 0) return fail(400, "Ce fichier est vide.");
  if (size > MAX_FILE_SIZE) return fail(413, "Ce fichier dépasse 25 Mo.");

  const sql = await db();
  await sql`delete from fichiers where not complet and cree_le < now() - interval '1 day'`;
  let requestId: string | null = null;
  if (!session.admin) {
    // Un client dépose toujours en réponse à une demande de son projet.
    const [row] = isId(body.demande)
      ? await sql`select id from demandes where id = ${body.demande} and projet_id = ${projectId} and type = 'fichier'`
      : [];
    if (!row) return fail(404, "Demande introuvable.");
    requestId = row.id;
  }
  const [used] = await sql`select coalesce(sum(taille), 0)::int as total from fichiers where projet_id = ${projectId}`;
  if (used.total + size > MAX_PROJECT_SIZE) return fail(413, "L’espace du projet est plein. Écrivez-moi pour libérer de la place.");
  const [file] = await sql`
    insert into fichiers (projet_id, demande_id, nom, mime, taille, auteur)
    values (${projectId}, ${requestId}, ${name}, ${mime}, ${size}, ${session.admin ? "admin" : "client"}) returning id`;
  return Response.json({ id: file.id });
}

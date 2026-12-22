import { canOpen, getSession } from "@/lib/espace/auth";
import { db, isId } from "@/lib/espace/db";
import { CHUNK_SIZE, INLINE_IMAGES } from "@/lib/fichiers";
import { sameOrigin } from "@/lib/origin";

type Context = { params: Promise<{ id: string }> };
const fail = (status: number, error: string) => Response.json({ error }, { status });

/** Reçoit un morceau du fichier. */
export async function PUT(request: Request, { params }: Context) {
  if (!sameOrigin(request)) return fail(403, "Envoi refusé.");
  const session = await getSession();
  if (!session) return fail(401, "Votre session a expiré. Reconnectez-vous.");
  const { id } = await params;
  if (!isId(id)) return fail(404, "Fichier introuvable.");
  const sql = await db();
  const [file] = await sql`select projet_id, taille, auteur from fichiers where id = ${id} and not complet`;
  if (!file || file.auteur !== (session.admin ? "admin" : "client") || !(await canOpen(session, file.projet_id))) return fail(404, "Fichier introuvable.");

  const n = Number(new URL(request.url).searchParams.get("n"));
  const count = Math.ceil(file.taille / CHUNK_SIZE);
  if (!Number.isInteger(n) || n < 0 || n >= count) return fail(400, "Morceau inconnu.");
  const expected = n === count - 1 ? file.taille - n * CHUNK_SIZE : CHUNK_SIZE;
  if (Number(request.headers.get("content-length") ?? 0) > CHUNK_SIZE) return fail(413, "Morceau trop grand.");
  const data = Buffer.from(await request.arrayBuffer());
  if (data.length !== expected) return fail(400, "Morceau incomplet.");

  await sql`insert into morceaux (fichier_id, n, data) values (${id}, ${n}, ${data}) on conflict (fichier_id, n) do update set data = excluded.data`;
  await sql`update fichiers set complet = true where id = ${id} and (select count(*) from morceaux where fichier_id = ${id}) = ${count}`;
  return Response.json({ ok: true });
}

/** Renvoie le fichier, seulement aux personnes du projet. */
export async function GET(request: Request, { params }: Context) {
  const session = await getSession();
  const { id } = await params;
  if (!session || !isId(id)) return fail(404, "Fichier introuvable.");
  const sql = await db();
  const [file] = await sql`select projet_id, nom, mime, taille from fichiers where id = ${id} and complet`;
  if (!file || !(await canOpen(session, file.projet_id))) return fail(404, "Fichier introuvable.");

  const inline = INLINE_IMAGES.includes(file.mime) && !new URL(request.url).searchParams.has("telecharger");
  const count = Math.ceil(file.taille / CHUNK_SIZE);
  let n = 0;
  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      if (n >= count) return controller.close();
      const [part] = await sql`select data from morceaux where fichier_id = ${id} and n = ${n++}`;
      if (!part) return controller.error(new Error("Morceau manquant"));
      controller.enqueue(new Uint8Array(part.data));
    },
  });
  return new Response(stream, {
    headers: {
      // Un fichier déposé ne s'exécute jamais sur le site : image simple, ou téléchargement.
      "Content-Type": inline ? file.mime : "application/octet-stream",
      "Content-Disposition": `${inline ? "inline" : "attachment"}; filename*=UTF-8''${encodeURIComponent(file.nom).replace(/['()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`)}`,
      "Content-Length": String(file.taille),
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "Cache-Control": "private, max-age=3600",
    },
  });
}

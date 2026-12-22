import { CHUNK_SIZE, MAX_FILE_SIZE } from "@/lib/fichiers";

async function check(response: Response) {
  const body = (await response.json().catch(() => null)) as { id?: string; error?: string } | null;
  if (!response.ok) throw new Error(body?.error ?? "L’envoi a échoué. Réessayez.");
  return body;
}

/** Envoie un fichier par morceaux et renvoie son identifiant. */
export async function uploadFile(file: File, projectId: string, requestId: string | null, onProgress: (ratio: number) => void) {
  if (file.size > MAX_FILE_SIZE) throw new Error(`« ${file.name} » dépasse 25 Mo.`);
  const created = await check(
    await fetch("/api/fichiers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projet: projectId, demande: requestId, nom: file.name, type: file.type, taille: file.size }),
    }),
  );
  const id = created!.id!;
  for (let n = 0; n * CHUNK_SIZE < file.size; n++) {
    const part = file.slice(n * CHUNK_SIZE, (n + 1) * CHUNK_SIZE);
    await check(await fetch(`/api/fichiers/${id}?n=${n}`, { method: "PUT", headers: { "Content-Type": "application/octet-stream" }, body: part }));
    onProgress(Math.min(1, ((n + 1) * CHUNK_SIZE) / file.size));
  }
  return id;
}

/** Règles communes au navigateur et au serveur pour l'envoi de fichiers. */
export const CHUNK_SIZE = 3 * 1024 * 1024; // Vercel refuse les envois de plus de 4,5 Mo : on découpe.
export const MAX_FILE_SIZE = 25 * 1024 * 1024;
export const MAX_PROJECT_SIZE = 150 * 1024 * 1024;

/** Images affichées dans la page. Tout le reste, SVG compris, est seulement téléchargeable. */
export const INLINE_IMAGES = ["image/png", "image/jpeg", "image/webp", "image/gif", "image/avif"];

export function readableSize(bytes: number) {
  return bytes < 1_000_000
    ? `${Math.max(1, Math.round(bytes / 1000))} Ko`
    : `${(bytes / 1_000_000).toFixed(1).replace(".", ",")} Mo`;
}

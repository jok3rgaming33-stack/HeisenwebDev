import type { MetadataRoute } from "next";

/** Ajouter une ligne à chaque nouvelle page. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://www.heisenweb.fr/", lastModified: "2026-12-24" },
    { url: "https://www.heisenweb.fr/commande-en-ligne", lastModified: "2026-12-24" },
    { url: "https://www.heisenweb.fr/site-vitrine-artisan-bordeaux", lastModified: "2026-12-24" },
    { url: "https://www.heisenweb.fr/application-sur-mesure-bordeaux", lastModified: "2026-12-24" },
    { url: "https://www.heisenweb.fr/automatisation-ia-bordeaux", lastModified: "2026-12-24" },
    { url: "https://www.heisenweb.fr/realisations/distributeur-connecte", lastModified: "2026-12-22" },
    { url: "https://www.heisenweb.fr/espace-client/demonstration", lastModified: "2026-12-22" },
    { url: "https://www.heisenweb.fr/confidentialite", lastModified: "2026-12-24" },
  ];
}

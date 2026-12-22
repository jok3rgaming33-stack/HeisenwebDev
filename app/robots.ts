import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: ["/", "/espace-client/demonstration"], disallow: ["/api/", "/espace-client/admin", "/espace-client/projets", "/espace-client/connexion"] },
    sitemap: "https://www.heisenweb.fr/sitemap.xml",
  };
}

/** Zone de travail, au même endroit pour toutes les pages d’offres. Les projets sur machine restent en région. */
export const REMOTE_FAQ = {
  q: "Et si je ne suis pas à Bordeaux\u00a0?",
  a: "On travaille ensemble de la même façon, partout en France. On échange en visio ou au téléphone, et vous suivez votre projet dans votre espace client\u00a0: images, validations et dépôt de fichiers. À Bordeaux et en Gironde, on peut aussi se rencontrer.",
};

export function ServiceArea() {
  return (
    <p className="mt-4 text-base font-semibold text-[#e4d7b0]">
      À Bordeaux et partout en France : tout peut se faire à distance.
    </p>
  );
}

/** Indique aux moteurs de recherche l’offre, son adresse et sa zone. */
export function ServiceData({ name, path }: { name: string; path: string }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name,
          url: `https://www.heisenweb.fr${path}`,
          provider: { "@type": "Organization", name: "HeisenWeb", url: "https://www.heisenweb.fr/" },
          areaServed: [
            { "@type": "City", name: "Bordeaux" },
            { "@type": "AdministrativeArea", name: "Nouvelle-Aquitaine" },
            { "@type": "Country", name: "France" },
          ],
        }),
      }}
    />
  );
}

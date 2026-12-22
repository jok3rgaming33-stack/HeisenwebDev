import type { Metadata } from "next";
import { OpenChatButton } from "@/components/open-chat-button";
import { ProjectDemo } from "@/components/project-demo";
import { SiteFooter, SiteHeader } from "@/components/site-frame";
import { HashLink } from "@/components/site-nav";

const PATH = "/espace-client/demonstration";
const TITLE = "Suivez votre projet web étape par étape";
const DESCRIPTION =
  "Essayez l’espace client HeisenWeb : avancement du projet, captures d’écran, validations et dépôt de vos logos, photos et textes.";

export const metadata: Metadata = {
  title: `${TITLE} | HeisenWeb`,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    siteName: "HeisenWeb",
    type: "website",
    locale: "fr_FR",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }],
  },
};

export default function EspaceClientDemoPage() {
  return (
    <>
      <div className="mesh" aria-hidden="true" />
      <div className="relative z-10 min-h-screen text-[#e6dcc4]">
        <SiteHeader />

        <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
          <HashLink href="#tarifs" className="text-sm font-medium text-[#c8c48a] hover:underline">
            <span aria-hidden="true">←</span> Retour aux tarifs
          </HashLink>

          <h1 className="mt-6 max-w-3xl text-balance font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Suivez votre projet, étape par étape
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#c4b896]">
            Vous voyez ce qui est prêt, ce qui reste et ce que j’attends de vous. Essayez : validez le
            catalogue ou déposez un logo.
          </p>
          <p className="mb-8 mt-4 max-w-2xl text-sm leading-relaxed text-[#b0a687]">
            Démonstration avec un client fictif. Rien n’est envoyé : vos fichiers et vos textes restent sur
            votre appareil.
          </p>

          <ProjectDemo />

          <section className="mt-16 border border-[#e4d7b0]/15 bg-[#12140f] px-6 py-10 sm:px-10">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Et si c’était votre projet ?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#c4b896]">
              Cet espace de suivi est compris dans chaque offre, sans supplément.
            </p>
            <OpenChatButton className="mt-6 rounded-sm bg-[#c43c2c] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#f4ead0]">
              Décrire mon projet
            </OpenChatButton>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}

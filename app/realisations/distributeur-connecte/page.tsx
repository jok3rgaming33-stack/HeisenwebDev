import type { Metadata } from "next";
import { OpenChatButton } from "@/components/open-chat-button";
import { SiteFooter, SiteHeader } from "@/components/site-frame";
import { HashLink } from "@/components/site-nav";

const PATH = "/realisations/distributeur-connecte";
const TITLE = "Distributeur automatique connecté : commande en ligne et retrait";
const DESCRIPTION =
  "Comment relier un distributeur automatique existant à une application web : commande en ligne, retrait depuis le téléphone, stock et pilotage à distance.";

export const metadata: Metadata = {
  title: `${TITLE} | HeisenWeb`,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
    siteName: "HeisenWeb",
    type: "article",
    locale: "fr_FR",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }],
  },
};

const CHAIN = [
  { title: "Le téléphone du client", text: "Il commande dans l’application, puis confirme qu’il est devant la machine." },
  { title: "Le serveur", text: "Il vérifie la commande, la position du téléphone et le stock, puis prépare la demande." },
  { title: "Le Raspberry Pi", text: "Installé dans la machine, il récupère la demande et la transmet au distributeur." },
  { title: "Le distributeur", text: "Il délivre le produit et confirme la vente. Le stock se met à jour." },
];

const FAQ = [
  {
    q: "Faut-il acheter un nouveau distributeur ?",
    a: "Pas forcément. Beaucoup d’automates utilisent le bus MDB, le standard qui relie la machine à ses moyens de paiement. C’est par là que passe la commande. La compatibilité se vérifie machine par machine.",
  },
  {
    q: "Que se passe-t-il si la connexion coupe ?",
    a: "Si la machine ne répond plus, l’application bloque les commandes et les retraits. Le résultat d’une distribution déjà lancée est gardé sur place, puis renvoyé au retour du réseau.",
  },
  {
    q: "Et si le produit ne tombe pas ?",
    a: "La machine signale l’échec et le client peut relancer la distribution. Il peut aussi signaler une pièce non reçue, et l’exploitant tranche depuis son espace.",
  },
  {
    q: "Peut-on gérer plusieurs machines ?",
    a: "Oui. Chaque distributeur a son stock et ses alertes, et l’exploitant suit l’ensemble dans un seul back-office.",
  },
];

const h2 = "font-display text-2xl font-bold tracking-tight text-white sm:text-3xl";
const body = "mt-4 max-w-2xl text-base leading-relaxed text-[#c4b896]";

export default function DistributeurConnectePage() {
  return (
    <>
      <div className="mesh" aria-hidden="true" />
      <div className="relative z-10 min-h-screen text-[#e6dcc4]">
        <SiteHeader />

        <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
          <HashLink href="#travail" className="text-sm font-medium text-[#c8c48a] hover:underline">
            <span aria-hidden="true">←</span> Toutes les réalisations
          </HashLink>

          <h1 className="mt-6 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Un distributeur automatique connecté, piloté depuis un téléphone
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#c4b896]">
            Pour le projet CBD H24, j’ai relié un distributeur existant à une application web. Le client
            commande en ligne, se place devant la machine et la fait distribuer depuis son téléphone,
            à toute heure.
          </p>
          <a
            href="https://cbd-h24-retrait.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#c8f54a] hover:underline"
          >
            Voir l’application <span aria-hidden="true">↗</span>
          </a>

          <section className="mt-16">
            <h2 className={h2}>Le besoin</h2>
            <p className={body}>
              Vendre 24h/24 sans personnel sur place, sans remplacer la machine, et savoir à distance ce
              qu’il reste dedans. Un distributeur classique encaisse et distribue, mais il ne prend pas
              de commande en ligne et n’avertit pas toujours quand une colonne se vide.
            </p>
          </section>

          <section className="mt-16">
            <h2 className={h2}>Comment ça marche</h2>
            <ol className="mt-8 grid gap-px border border-[#e4d7b0]/15 bg-[#e4d7b0]/15 sm:grid-cols-2 lg:grid-cols-4">
              {CHAIN.map((step, i) => (
                <li key={step.title} className="bg-[#0b0c09] p-6">
                  <span className="font-mono text-sm text-[#c8f54a]">{i + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b0a687]">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className={body}>
              Le Raspberry Pi appelle lui-même le serveur : aucun accès n’est ouvert vers la machine depuis
              Internet. Une seule distribution se fait à la fois, pour que chaque client reçoive bien sa
              commande.
            </p>
          </section>

          <section className="mt-16">
            <h2 className={h2}>Ce que gère l’exploitant</h2>
            <ul className="mt-6 max-w-2xl list-disc space-y-3 pl-5 text-base leading-relaxed text-[#c4b896] marker:text-[#c8f54a]">
              <li>Le stock de chaque machine, avec une liste de réassort prête à exporter.</li>
              <li>Des alertes sur son téléphone : machine hors ligne, incident, stock bas.</li>
              <li>Les ventes du jour et du mois, les réclamations et les codes promo.</li>
              <li>Le redémarrage à distance, sans se déplacer pour un simple blocage.</li>
              <li>Des accès séparés pour le propriétaire, le gérant et la personne qui recharge.</li>
            </ul>
          </section>

          <section className="mt-16">
            <h2 className={h2}>Où en est le projet</h2>
            <p className={body}>
              La chaîne complète fonctionne sur une machine de test : commande dans l’application, retrait,
              produit délivré. Le paiement en ligne est encore en mode démonstration, il sera branché avant
              l’ouverture au public.
            </p>
          </section>

          <section className="mt-16">
            <h2 className={h2}>Questions fréquentes</h2>
            <dl className="mt-6 max-w-2xl divide-y divide-[#e4d7b0]/12 border-y border-[#e4d7b0]/12">
              {FAQ.map((item) => (
                <div key={item.q} className="py-5">
                  <dt className="text-base font-semibold text-white">{item.q}</dt>
                  <dd className="mt-2 text-base leading-relaxed text-[#b0a687]">{item.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-16 border border-[#e4d7b0]/15 bg-[#12140f] px-6 py-10 sm:px-10">
            <h2 className={h2}>Vous exploitez un distributeur ?</h2>
            <p className={body}>
              Indiquez-moi le modèle de la machine et ce que vous vendez. Ce type de projet
              demande d’intervenir sur la machine : je me déplace à Bordeaux et dans toute la Nouvelle-Aquitaine.
            </p>
            <OpenChatButton className="mt-6 rounded-sm bg-[#c43c2c] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#fff6e0]">
              Décrire mon projet
            </OpenChatButton>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { OpenChatButton } from "@/components/open-chat-button";
import { REMOTE_FAQ, ServiceArea, ServiceData } from "@/components/service-area";
import { SiteFooter, SiteHeader } from "@/components/site-frame";
import { HashLink } from "@/components/site-nav";
import { euros, OPTION_GROUPS } from "@/lib/tarifs";

const PATH = "/automatisation-ia-bordeaux";
const options = OPTION_GROUPS.flatMap((group) => group.options);
const priceOf = (id: string) => options.find((option) => option.id === id)!.price;
const START = euros(priceOf("tache")!);
const TITLE = "Automatisation et IA pour petites entreprises à Bordeaux";
const DESCRIPTION = `Une tâche répétitive qui se fait seule, un assistant IA sur votre site ou un outil sur mesure. À Bordeaux et en Gironde, à partir de ${START}.`;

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

const EXAMPLES = [
  { before: "Vous recopiez chaque demande reçue par e-mail.", after: "Elle s’ajoute toute seule à votre tableau de suivi." },
  { before: "Vous oubliez de relancer un devis.", after: "La relance est prête au bout de sept jours. Vous la relisez, puis vous l’envoyez." },
  { before: "Vous faites le point le dimanche soir.", after: "Un résumé de la semaine vous attend le lundi matin." },
  { before: "On vous demande vos horaires dix fois par jour.", after: "L’assistant répond sur votre site, même la nuit." },
];

/** Limites à garder identiques au modèle de devis, partie « Automatisation et IA ». */
const OFFERS = [
  {
    id: "tache",
    name: "Une tâche automatisée",
    text: "Une suite d’actions qui se lance seule, à une date précise ou quand quelque chose arrive.",
    items: ["Deux outils reliés au plus, par exemple e-mail et tableur", "Essais avec vos vrais cas", "Un e-mail si quelque chose échoue"],
  },
  {
    id: "assistant",
    name: "Un assistant IA sur votre site",
    text: "Il répond à vos visiteurs à partir des informations que vous me donnez.",
    items: ["Vos horaires, services, tarifs et 30 questions fréquentes au plus", "Quand il ne sait pas, il vous transmet la demande", "Le visiteur sait qu’il parle à une IA"],
  },
  {
    id: "outilia",
    name: "Un outil IA sur mesure",
    text: "Pour un besoin qu’aucun outil du commerce ne couvre bien.",
    items: ["Lire des factures ou des bons", "Trier des e-mails, des photos ou des documents", "Un essai sur vos exemples avant de vous engager"],
  },
];

const FAQ = [
  {
    q: "L’IA peut-elle se tromper\u00a0?",
    a: "Oui, et il faut le prévoir. L’assistant s’appuie sur vos informations et vous passe la main quand il ne sait pas. Pour ce qui compte, comme un prix, une facture ou un message important, c’est vous qui validez.",
  },
  {
    q: "Où vont mes données\u00a0?",
    a: "Cela dépend de l’outil choisi, et on en décide ensemble avant de commencer. Seul le nécessaire est transmis. Pour des documents sensibles, l’IA peut parfois tourner directement sur votre ordinateur.",
  },
  {
    q: "Que reste-t-il à payer ensuite\u00a0?",
    a: "La consommation du service d’IA et les abonnements des outils reliés, s’il y en a. Vous les réglez directement à leurs fournisseurs, et le devis en donne une estimation.",
  },
  {
    q: "Dois-je changer mes outils\u00a0?",
    a: "Pas forcément. Je pars de ce que vous utilisez déjà : e-mail, agenda, tableur, logiciel de caisse. Je vérifie avant le devis qu’ils peuvent être reliés.",
  },
  {
    q: "Par quoi commencer\u00a0?",
    a: "Par une seule tâche, courte et répétée souvent. Si elle vous fait gagner du temps, on passe à la suivante. Si l’automatiser ne vaut pas le coup, je vous le dis.",
  },
  REMOTE_FAQ,
];

const h2 = "font-display text-2xl font-bold tracking-tight text-white sm:text-3xl";
const body = "mt-4 max-w-2xl text-base leading-relaxed text-[#c4b896]";
const redButton =
  "btn-glow min-h-11 rounded-sm bg-[#c43c2c] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#fff6e0] transition-colors hover:bg-[#a83224]";
const textLink = "mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline! underline-offset-4 hover:text-white";

export default function AutomatisationPage() {
  return (
    <>
      <ServiceData name="Automatisation et IA pour petites entreprises" path={PATH} />
      <div className="mesh" aria-hidden="true" />
      <div className="relative z-10 min-h-screen text-[#e6dcc4]">
        <SiteHeader />

        <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
          <HashLink href="#tarifs" className="text-sm font-medium hover:underline">
            <span aria-hidden="true">←</span> Toutes les offres
          </HashLink>

          <h1 className="mt-6 max-w-4xl text-balance font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Automatisation et IA pour les petites entreprises de Gironde
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#c4b896]">
            Recopier, relancer, trier, répondre aux mêmes questions : une partie peut se faire sans vous.
            Je construis l’outil qui s’en charge, à partir de {START}.
          </p>
          <ServiceArea />
          <OpenChatButton option="tache" className={`${redButton} mt-8`}>
            Demander un devis gratuit
          </OpenChatButton>

          <section className="mt-20">
            <h2 className={h2}>Ce que ça change dans une semaine</h2>
            <dl className="mt-8 max-w-4xl border-t border-[#e4d7b0]/15">
              {EXAMPLES.map((item) => (
                <div key={item.before} className="grid gap-x-10 gap-y-1.5 border-b border-[#e4d7b0]/15 py-5 sm:grid-cols-2">
                  <dt className="text-base leading-relaxed text-[#b0a687]">{item.before}</dt>
                  <dd className="text-base font-semibold leading-relaxed text-white">{item.after}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-16">
            <h2 className={h2}>Trois façons de commencer</h2>
            <div className="mt-8 grid gap-px border border-[#e4d7b0]/30 bg-[#e4d7b0]/30 lg:grid-cols-3">
              {OFFERS.map((offer) => {
                const price = priceOf(offer.id);
                return (
                  <article key={offer.id} className="flex flex-col bg-[#0b0c09] p-6 sm:p-8">
                    <h3 className="text-lg font-semibold text-white">{offer.name}</h3>
                    <p className="mt-4">
                      <span className="block text-sm text-[#b0a687]">{price === null ? "après étude de votre besoin" : "à partir de"}</span>
                      <span className="font-display text-4xl font-bold text-[#e4d7b0]">{price === null ? "Sur devis" : euros(price)}</span>
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#b0a687]">{offer.text}</p>
                    <ul className="mb-6 mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#d6cba9] marker:text-[#c43c2c]">
                      {offer.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <OpenChatButton
                      option={offer.id}
                      className="mt-auto min-h-11 w-full rounded-sm border border-[#e4d7b0]/30 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#e6dcc4] transition-colors hover:border-[#c43c2c] hover:bg-[#c43c2c] hover:text-[#fff6e0]"
                    >
                      Demander un devis<span className="sr-only"> : {offer.name}</span>
                    </OpenChatButton>
                  </article>
                );
              })}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#c4b896]">
              Votre projet est suivi dans un espace en ligne, comme pour un site.{" "}
              <Link href="/espace-client/demonstration" className="font-semibold text-[#e6dcc4] underline! underline-offset-4 hover:text-white">
                Essayer la démo
              </Link>
            </p>
          </section>

          <section className="mt-16">
            <h2 className={h2}>Ce que j’ai déjà automatisé</h2>
            <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
              <div>
                <h3 className="text-xl font-semibold text-white">Upscale 4000 : une IA sur votre PC</h3>
                <p className="mt-3 text-base leading-relaxed text-[#c4b896]">
                  Un logiciel qui agrandit photos et vidéos avec l’IA. Un dossier entier se traite d’un coup, sans
                  abonnement, et les fichiers ne quittent jamais l’ordinateur.
                </p>
                <HashLink href="#travail" className={textLink}>
                  Voir les réalisations
                </HashLink>
              </div>
              <figure>
                <img src="/images/upscale-4000-avant-apres.webp" width={1600} height={900} alt="Œil de chat, flou à gauche, net à droite après agrandissement par l’IA" loading="lazy" className="block h-auto w-full border border-[#e4d7b0]/20" />
                <figcaption className="mt-2 text-sm text-[#b0a687]">Avant à gauche, après à droite</figcaption>
              </figure>
            </div>
            <div className="mt-12 grid gap-10 border-t border-[#e4d7b0]/15 pt-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
              <div>
                <h3 className="text-xl font-semibold text-white">Wild Ohm : une série de morceaux prête d’un coup</h3>
                <p className="mt-3 text-base leading-relaxed text-[#c4b896]">
                  Avant de sortir un morceau, il faut régler son équilibre et son volume : c’est le mastering. J’ai
                  créé cet outil pour mes propres titres. Il mesure chacun d’eux, propose une correction adaptée, puis
                  exporte toute la série avec les titres et la pochette.
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#c4b896]">
                  Je compare l’avant et l’après à l’oreille, et l’original n’est jamais modifié. Ici, pas besoin d’IA :
                  des mesures et des règles précises suffisent. Tout se passe sur l’ordinateur, sans abonnement.
                </p>
              </div>
              <figure>
                <img src="/images/wild-ohm-mastering.webp" width={1440} height={790} alt="Outil de mastering Wild Ohm : diagnostic d’un morceau, forme d’onde avant et après, choix de l’intensité et de la couleur du son" loading="lazy" className="block h-auto w-full border border-[#e4d7b0]/20" />
                <figcaption className="mt-2 text-sm text-[#b0a687]">En bleu l’original, en doré la correction</figcaption>
              </figure>
            </div>
            <div className="mt-12 grid gap-10 border-t border-[#e4d7b0]/15 pt-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
              <div>
                <h3 className="text-xl font-semibold text-white">CBD H24 : un distributeur qui se gère à distance</h3>
                <p className="mt-3 text-base leading-relaxed text-[#c4b896]">
                  Le stock se met à jour à chaque vente, une alerte part quand il baisse, et le boîtier se redémarre
                  depuis un téléphone. La chaîne fonctionne aujourd’hui sur une machine de test.
                </p>
                <Link href="/realisations/distributeur-connecte" className={textLink}>
                  Voir comment ça marche
                </Link>
              </div>
              <figure>
                <img src="/images/cbd-h24-machine.webp" width={960} height={592} alt="Fiche d’un distributeur : en ligne, dernières distributions, stock par produit et boutons pour le relancer à distance" loading="lazy" className="block h-auto w-full border border-[#e4d7b0]/20" />
                <figcaption className="mt-2 text-sm text-[#b0a687]">La fiche d’une machine, avec des données fictives</figcaption>
              </figure>
            </div>
            <div className="mt-12 grid gap-10 border-t border-[#e4d7b0]/15 pt-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
              <div>
                <h3 className="text-xl font-semibold text-white">ApéroMaison : la tournée qui se trace seule</h3>
                <p className="mt-3 text-base leading-relaxed text-[#c4b896]">
                  Dans cette démonstration, les adresses du jour sont placées sur une carte et l’ordre des livraisons
                  est calculé sur les vraies routes, avec la distance et la durée.
                </p>
              </div>
              <figure>
                <img src="/images/aperomaison-tournee.webp" width={1136} height={679} alt="Carte de Bordeaux avec six livraisons numérotées, le trajet tracé sur les routes, la distance et la durée" loading="lazy" className="block h-auto w-full border border-[#e4d7b0]/20" />
                <figcaption className="mt-2 text-sm text-[#b0a687]">Six commandes fictives, carte © OpenStreetMap</figcaption>
              </figure>
            </div>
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
            <h2 className={h2}>Quelle tâche vous fait perdre du temps&nbsp;?</h2>
            <p className={body}>
              Décrivez-la en deux phrases : ce que vous faites, avec quels outils, et combien de fois par semaine. Je
              vous dis franchement si elle vaut la peine d’être automatisée. Je suis basé en
              Gironde et je travaille à distance, partout en France. Pour relier une
              machine ou un distributeur, je me déplace en Nouvelle-Aquitaine.
            </p>
            <OpenChatButton option="tache" className={`${redButton} mt-6`}>
              Décrire ma tâche
            </OpenChatButton>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}

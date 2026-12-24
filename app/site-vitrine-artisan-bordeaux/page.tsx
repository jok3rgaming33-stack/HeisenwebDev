import type { Metadata } from "next";
import Link from "next/link";
import { OpenChatButton } from "@/components/open-chat-button";
import { OpenOptionsButton } from "@/components/open-options-button";
import { REMOTE_FAQ, ServiceArea, ServiceData } from "@/components/service-area";
import { SiteFooter, SiteHeader } from "@/components/site-frame";
import { HashLink } from "@/components/site-nav";
import { euros, OFFERS, OPTION_GROUPS } from "@/lib/tarifs";

const PATH = "/site-vitrine-artisan-bordeaux";
const offer = OFFERS.find((o) => o.id === "vitrine")!;
const PRICE = euros(offer.price);
const TITLE = `Site vitrine pour artisan à Bordeaux, dès ${PRICE}`;
const DESCRIPTION = `Un site clair pour montrer votre travail et recevoir des demandes, à Bordeaux et en Gironde. 1 à 3 pages, à partir de ${PRICE}, prix fixé avant de commencer.`;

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

const ANSWERS = [
  { q: "Que faites-vous ?", a: "Vos services, présentés simplement, sans jargon." },
  { q: "Est-ce que vous venez chez moi ?", a: "Votre adresse, vos horaires et les communes où vous intervenez." },
  { q: "À quoi ressemble votre travail ?", a: "Vos photos de chantiers ou de créations, mises en valeur." },
  { q: "Comment vous joindre ?", a: "Un numéro à toucher pour appeler, et un formulaire quand vous êtes occupé." },
];

const STEPS = [
  { title: "On en parle", text: "Vous me décrivez votre métier, votre secteur et ce que vous voulez montrer." },
  { title: "Vous recevez un devis", text: "Il est gratuit et écrit. Le prix est fixé avant de commencer." },
  { title: "Je construis, vous suivez", text: "Vous voyez l’avancement en images dans votre espace en ligne et vous validez chaque étape." },
  { title: "Votre site est en ligne", text: "À votre nom de domaine, après deux séries de corrections comprises." },
];

/** À garder identique au modèle de devis, parties « Site vitrine » et « Compris dans toutes les offres ». */
const INCLUDED = [
  { name: "1 à 3 pages", text: "Par exemple : accueil, services et contact. Elles s’adaptent au téléphone, à la tablette et à l’ordinateur." },
  { name: "Vos contenus", text: "Mise en place de vos textes et de 15 photos au plus, avec vos couleurs et votre logo." },
  { name: "Le contact", text: "Formulaire reçu par e-mail, téléphone cliquable, adresse, horaires et plan d’accès." },
  { name: "La base pour Google", text: "Titres, descriptions et plan du site, pour que Google comprenne votre métier et votre secteur." },
  { name: "La mise en ligne", text: "Sur votre nom de domaine, avec connexion sécurisée et pages légales." },
  { name: "Le suivi de votre projet", text: "Un espace en ligne pour voir l’avancement, valider chaque étape et déposer vos photos." },
];

const USEFUL = ["local", "textes", "page", "rdv"];
const OPTIONS = OPTION_GROUPS.flatMap((group) => group.options).filter((option) => USEFUL.includes(option.id));

/** Test PageSpeed Insights de l'accueil, version ordinateur. Mettre à jour la date avec les notes. */
const SCORES = [
  { name: "Performances", value: 99 },
  { name: "Accessibilité", value: 96 },
  { name: "Bonnes pratiques", value: 100 },
  { name: "Référencement", value: 100 },
];

const FAQ = [
  {
    q: "Je n’ai ni textes ni belles photos, est-ce un problème ?",
    a: "Non. Je peux écrire vos textes après un échange avec vous, c’est une option. Pour les photos, un téléphone récent et une bonne lumière suffisent souvent.",
  },
  {
    q: "Est-ce que je serai premier sur Google ?",
    a: "Personne ne peut le promettre honnêtement. Je prépare le site pour que Google le comprenne, et l’option « Référencement local » ajoute votre fiche Google et des textes adaptés à votre ville.",
  },
  {
    q: "Comment changer un horaire ou ajouter une photo ?",
    a: "Vous me l’envoyez et je m’en occupe. Le suivi mensuel à 39 €, facultatif, comprend deux modifications par mois, de 30 minutes au plus chacune, faites sous 5 jours ouvrés. Sans suivi, je facture 45 € de l’heure.",
  },
  {
    q: "Le site est-il vraiment à moi ?",
    a: "Oui. Le nom de domaine est à votre nom. Une fois le site payé, vous pouvez l’utiliser, le modifier et le faire évoluer sans limite de durée.",
  },
  {
    q: "Que reste-t-il à payer ensuite ?",
    a: "Votre nom de domaine et votre hébergement, réglés directement à leurs fournisseurs.",
  },
  {
    q: "Combien de temps faut-il ?",
    a: "La date de livraison est écrite dans le devis. Elle dépend surtout du moment où je reçois vos textes et vos photos.",
  },
  REMOTE_FAQ,
];

const h2 = "font-display text-2xl font-bold tracking-tight text-white sm:text-3xl";
const body = "mt-4 max-w-2xl text-base leading-relaxed text-[#c4b896]";
const redButton =
  "btn-glow min-h-11 rounded-sm bg-[#c43c2c] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#fff6e0] transition-colors hover:bg-[#a83224]";

export default function SiteVitrineArtisanPage() {
  return (
    <>
      <ServiceData name="Site vitrine pour artisan" path={PATH} />
      <div className="mesh" aria-hidden="true" />
      <div className="relative z-10 min-h-screen text-[#e6dcc4]">
        <SiteHeader />

        <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
          <HashLink href="#tarifs" className="text-sm font-medium hover:underline">
            <span aria-hidden="true">←</span> Toutes les offres
          </HashLink>

          <h1 className="mt-6 max-w-4xl text-balance font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Un site vitrine pour les artisans de Bordeaux et de Gironde
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#c4b896]">
            Vos clients vous trouvent, voient votre travail et vous appellent. Je crée votre site à vos
            couleurs, à partir de {PRICE}.
          </p>
          <ServiceArea />
          <OpenChatButton offer={offer.id} className={`${redButton} mt-8`}>
            Demander un devis gratuit
          </OpenChatButton>

          <section className="mt-20">
            <h2 className={h2}>Le bouche-à-oreille ne suffit plus toujours</h2>
            <p className={body}>
              On vous recommande, puis la personne cherche votre nom sur son téléphone. Si elle ne trouve
              rien, elle hésite, et le suivant dans la liste décroche le chantier.
            </p>
            <p className={body}>
              Plombier, électricien, menuisier, peintre, paysagiste, coiffeur ou créateur : quel que soit
              votre métier, votre site doit répondre à quatre questions.
            </p>
            <dl className="mt-8 grid max-w-4xl gap-x-12 gap-y-7 sm:grid-cols-2">
              {ANSWERS.map((item) => (
                <div key={item.q} className="border-t border-[#e4d7b0]/20 pt-4">
                  <dt className="text-lg font-semibold text-white">{item.q}</dt>
                  <dd className="mt-1.5 text-base leading-relaxed text-[#b0a687]">{item.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-16">
            <h2 className={h2}>Comment ça se passe</h2>
            <ol className="mt-8 grid gap-px border border-[#e4d7b0]/15 bg-[#e4d7b0]/15 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => (
                <li key={step.title} className="bg-[#0b0c09] p-6">
                  <span className="font-mono text-sm text-[#e25c49]">{i + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b0a687]">{step.text}</p>
                </li>
              ))}
            </ol>
            <Link
              href="/espace-client/demonstration"
              className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold underline! underline-offset-4 hover:text-white"
            >
              Essayer l’espace de suivi
            </Link>
          </section>

          <section className="mt-16">
            <h2 className={h2}>Un exemple : le site que vous lisez</h2>
            <p className={body}>
              Je m’en suis occupé de bout en bout, du dessin à la mise en ligne. Voici les notes sur 100 que
              l’outil de mesure de Google, PageSpeed Insights, a données à sa page d’accueil.
            </p>
            <dl className="mt-8 grid max-w-4xl grid-cols-2 gap-px border border-[#e4d7b0]/15 bg-[#e4d7b0]/15 lg:grid-cols-4">
              {SCORES.map((score) => (
                <div key={score.name} className="flex flex-col-reverse justify-end bg-[#0b0c09] p-6">
                  <dt className="mt-1 text-sm text-[#b0a687]">{score.name}</dt>
                  <dd className="font-display text-4xl font-bold text-[#e4d7b0]">{score.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-[#b0a687]">Test du 23 décembre 2026, version ordinateur.</p>
            <p className={body}>
              Son univers sombre, c’est le mien. Le vôtre partira de votre métier, de votre logo et de vos
              photos.
            </p>
          </section>

          <section className="mt-16">
            <h2 className={h2}>Ce qui est compris, à partir de {PRICE}</h2>
            <dl className="mt-8 grid gap-x-12 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {INCLUDED.map((item) => (
                <div key={item.name}>
                  <dt className="text-base font-semibold text-white">{item.name}</dt>
                  <dd className="mt-1.5 text-base leading-relaxed text-[#b0a687]">{item.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-16">
            <h2 className={h2}>Les options les plus utiles</h2>
            <ul className="mt-6 max-w-3xl divide-y divide-[#e4d7b0]/12 border-y border-[#e4d7b0]/12">
              {OPTIONS.map((option) => (
                <li key={option.id} className="flex items-baseline justify-between gap-6 py-4">
                  <div>
                    <h3 className="text-base font-semibold text-white">{option.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#b0a687]">{option.detail}</p>
                  </div>
                  <p className="shrink-0 text-right text-base font-semibold text-[#e4d7b0]">
                    {option.price === null ? "Sur étude" : euros(option.price)}
                    {option.unit && <span className="block text-sm font-normal text-[#b0a687]">{option.unit}</span>}
                  </p>
                </li>
              ))}
            </ul>
            <OpenOptionsButton className="mt-6 min-h-11 rounded-sm border border-[#e4d7b0]/30 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] transition-colors hover:border-[#e4d7b0]/60 hover:text-white">
              Voir toutes les options
            </OpenOptionsButton>
            <p className={body}>
              Vous voulez aussi vendre ou prendre des commandes ?{" "}
              <Link href="/commande-en-ligne" className="font-semibold text-[#e6dcc4] underline! underline-offset-4 hover:text-white">
                Voir l’offre Commande en ligne
              </Link>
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
            <h2 className={h2}>Parlons de votre métier</h2>
            <p className={body}>
              Dites-moi ce que vous faites, où vous intervenez et si vous avez déjà un logo ou des photos.
              Je suis basé en
              Gironde et je travaille à distance, partout en France.
            </p>
            <OpenChatButton offer={offer.id} className={`${redButton} mt-6`}>
              Demander un devis gratuit
            </OpenChatButton>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}

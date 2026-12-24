import type { Metadata } from "next";
import Link from "next/link";
import { OpenChatButton } from "@/components/open-chat-button";
import { OpenOptionsButton } from "@/components/open-options-button";
import { REMOTE_FAQ, ServiceArea, ServiceData } from "@/components/service-area";
import { SiteFooter, SiteHeader } from "@/components/site-frame";
import { HashLink } from "@/components/site-nav";
import { euros, OFFERS, OPTION_GROUPS } from "@/lib/tarifs";

const PATH = "/application-sur-mesure-bordeaux";
const offer = OFFERS.find((o) => o.id === "application")!;
const PRICE = euros(offer.price);
const TITLE = "Application sur mesure à Bordeaux et en Gironde";
const DESCRIPTION = `Un outil conçu pour votre façon de travailler : suivi, planning, stock, équipe. Écrans validés avec vous avant le développement. À partir de ${PRICE}.`;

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

const SIGNS = [
  "Le même tableau circule en cinq versions, et personne ne sait laquelle est la bonne.",
  "Vous saisissez deux fois la même information, dans deux logiciels différents.",
  "Une seule personne sait où tout se trouve. Quand elle est absente, tout s’arrête.",
  "Votre logiciel fait mille choses, sauf celle dont vous avez besoin.",
];

const USES = [
  { name: "Suivre des chantiers ou des interventions", text: "Une fiche par adresse, les photos prises sur place et l’état des travaux, depuis le téléphone." },
  { name: "Organiser une équipe", text: "Qui fait quoi, quand et où, avec un accès différent pour le gérant et pour chaque salarié." },
  { name: "Gérer un stock ou du matériel", text: "Ce qui entre, ce qui sort, ce qui manque, avec une alerte avant la rupture." },
  { name: "Donner un accès à vos clients", text: "Un espace où ils suivent leur dossier, déposent un document et valident une étape." },
];

/** Parts du paiement, à garder identiques au modèle de devis, partie « Délais et paiement ». */
const STEPS = [
  { title: "On étudie votre besoin", text: "Un échange de deux heures au plus, puis un résumé écrit de ce que l’application doit faire.", part: 40, when: "à la commande" },
  { title: "Vous validez les écrans", text: "Vous voyez l’application dessinée avant que je la développe. Changer d’avis à ce moment-là est simple." },
  { title: "Vous essayez une vraie version", text: "Vous la testez avec vos propres cas et vous me dites ce qui coince.", part: 30, when: "à la première version" },
  { title: "On met en ligne", text: "Après deux séries de corrections comprises, votre équipe commence à s’en servir.", part: 30, when: "à la livraison" },
];

/** À garder identique au modèle de devis, partie « Application sur mesure ». */
const INCLUDED = [
  { name: "Jusqu’à 5 fonctions", text: "Par exemple : créer une fiche, ajouter des photos, attribuer une tâche. La liste est écrite dans le devis." },
  { name: "Jusqu’à 8 écrans dessinés", text: "Des maquettes que vous validez avant le développement." },
  { name: "Jusqu’à 3 rôles", text: "Par exemple : administrateur, équipe et client. Chacun ne voit que ce qui le concerne." },
  { name: "Des comptes protégés", text: "Connexion par e-mail et mot de passe, avec le mot de passe oublié." },
  { name: "Un espace administrateur", text: "Pour gérer les comptes et les données sans passer par moi." },
  { name: "Une version de test", text: "Vous essayez tout avant la mise en ligne, sans risque pour votre activité." },
  { name: "La mise en ligne", text: "Sur votre nom de domaine, avec connexion sécurisée et pages légales." },
  { name: "Téléphone et ordinateur", text: "La même application s’adapte à l’écran, sans rien installer." },
  { name: "Le suivi de votre projet", text: "Un espace en ligne pour voir l’avancement et valider chaque étape." },
];

const PRICE_FACTORS = [
  { name: "Le nombre de fonctions", text: "Au-delà de cinq, chacune est chiffrée à part." },
  { name: "La reprise de vos données", text: "Des fichiers Excel propres se reprennent vite. Dix ans de tableaux différents, beaucoup moins." },
  { name: "Les liaisons avec d’autres outils", text: "Un logiciel de caisse, un agenda : je vérifie avant le devis que c’est possible. Pour une machine, je me déplace en Nouvelle-Aquitaine." },
];

const USEFUL = ["tableau", "pdf", "installable", "formation"];
const OPTIONS = OPTION_GROUPS.flatMap((group) => group.options).filter((option) => USEFUL.includes(option.id));

const FAQ = [
  {
    q: "Et si un logiciel existant fait déjà l’affaire\u00a0?",
    a: "Je vous le dis. Un abonnement à quelques euros par mois est parfois le bon choix. Le sur mesure vaut le coup quand aucun outil ne colle à votre façon de travailler, ou quand vous en empilez plusieurs.",
  },
  {
    q: "Et si le projet dépasse le budget prévu\u00a0?",
    a: "Le prix est fixé dans le devis, avec la liste des fonctions. S’il manque quelque chose en route, je chiffre l’ajout et je n’avance qu’avec votre accord écrit.",
  },
  {
    q: "L’application m’appartient-elle\u00a0?",
    a: "Après le paiement complet, vous pouvez l’utiliser, la modifier et la faire évoluer sans limite de durée, avec moi ou avec quelqu’un d’autre.",
  },
  {
    q: "Mes données sont-elles protégées\u00a0?",
    a: "Les connexions sont chiffrées et chaque rôle a ses propres accès. Avec le suivi mensuel, une copie chiffrée est faite chaque semaine.",
  },
  {
    q: "Peut-on commencer petit\u00a0?",
    a: "Oui, et c’est souvent mieux. On démarre avec les fonctions qui vous servent tous les jours, puis on ajoute le reste quand votre équipe l’a prise en main.",
  },
  {
    q: "Que reste-t-il à payer ensuite\u00a0?",
    a: "Votre nom de domaine et votre hébergement, réglés directement à leurs fournisseurs. Le suivi mensuel à 39\u00a0€ est facultatif et sans engagement.",
  },
  {
    q: "Combien de temps faut-il\u00a0?",
    a: "Les dates de chaque étape sont écrites dans le devis. Elles dépendent des fonctions choisies et du temps que vous mettez à valider les écrans.",
  },
  REMOTE_FAQ,
];

const h2 = "font-display text-2xl font-bold tracking-tight text-white sm:text-3xl";
const body = "mt-4 max-w-2xl text-base leading-relaxed text-[#c4b896]";
const redButton =
  "btn-glow min-h-11 rounded-sm bg-[#c43c2c] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#fff6e0] transition-colors hover:bg-[#a83224]";
const textLink = "mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline! underline-offset-4 hover:text-white";

export default function ApplicationSurMesurePage() {
  return (
    <>
      <ServiceData name="Application sur mesure" path={PATH} />
      <div className="mesh" aria-hidden="true" />
      <div className="relative z-10 min-h-screen text-[#e6dcc4]">
        <SiteHeader />

        <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
          <HashLink href="#tarifs" className="text-sm font-medium hover:underline">
            <span aria-hidden="true">←</span> Toutes les offres
          </HashLink>

          <h1 className="mt-6 max-w-4xl text-balance font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Une application sur mesure, conçue pour votre façon de travailler
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#c4b896]">
            Un seul outil à la place des tableaux, des messages et des bouts de papier. Vous validez les écrans
            avant le développement et vous payez par étapes, à partir de {PRICE}.
          </p>
          <ServiceArea />
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <OpenChatButton offer={offer.id} className={redButton}>
              Demander un devis gratuit
            </OpenChatButton>
            <Link href="/espace-client/demonstration" className="inline-flex min-h-11 items-center text-sm font-semibold underline! underline-offset-4 hover:text-white">
              Essayer une application
            </Link>
          </div>

          <section className="mt-20">
            <h2 className={h2}>Quand un tableur ne suffit plus</h2>
            <ul className="mt-8 grid max-w-4xl gap-x-12 sm:grid-cols-2">
              {SIGNS.map((sign) => (
                <li key={sign} className="border-t border-[#e4d7b0]/20 py-5 text-base leading-relaxed text-[#e6dcc4]">{sign}</li>
              ))}
            </ul>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#c4b896]">
              Si vous vous reconnaissez dans une de ces phrases, un outil à vous peut vous faire gagner du temps
              chaque jour.
            </p>
          </section>

          <section className="mt-16">
            <h2 className={h2}>Ce qu’elle peut faire pour vous</h2>
            <dl className="mt-8 grid max-w-5xl gap-x-12 gap-y-8 sm:grid-cols-2">
              {USES.map((item) => (
                <div key={item.name}>
                  <dt className="text-lg font-semibold text-white">{item.name}</dt>
                  <dd className="mt-1.5 text-base leading-relaxed text-[#b0a687]">{item.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-16">
            <h2 className={h2}>Un exemple à essayer tout de suite</h2>
            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-12">
              <div>
                <h3 className="text-xl font-semibold text-white">L’espace client de HeisenWeb</h3>
                <p className="mt-3 text-base leading-relaxed text-[#c4b896]">
                  Je l’ai créé pour que chaque client suive son projet. Il voit l’avancement, valide les étapes et
                  dépose ses fichiers. De mon côté, je publie les captures et je gère les accès.
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#c4b896]">
                  Comptes, rôles, fichiers, e-mails automatiques : c’est exactement ce type d’application. La
                  démonstration utilise un client fictif et n’envoie rien.
                </p>
                <Link href="/espace-client/demonstration" className={textLink}>
                  Essayer la démonstration
                </Link>
              </div>
              <figure>
                <img src="/images/espace-client-suivi.webp" width={1358} height={977} alt="Espace client : barre d’avancement à 53 %, étapes du projet, captures à valider et fichiers à déposer" loading="lazy" className="block h-auto w-full border border-[#e4d7b0]/20" />
                <figcaption className="mt-2 text-sm text-[#b0a687]">Le projet d’un client fictif, vu par le client</figcaption>
              </figure>
            </div>
            <div className="mt-12 max-w-2xl border-t border-[#e4d7b0]/15 pt-10">
              <h3 className="text-xl font-semibold text-white">CBD H24 : une application qui pilote une machine</h3>
              <p className="mt-3 text-base leading-relaxed text-[#c4b896]">
                Commande sur téléphone, distribution, stock, alertes et accès séparés pour le propriétaire, le gérant et
                la personne qui recharge. La chaîne complète fonctionne sur une machine de test.
              </p>
              <Link href="/realisations/distributeur-connecte" className={textLink}>
                Voir comment ça marche
              </Link>
            </div>
          </section>

          <section className="mt-16">
            <h2 className={h2}>Vous avancez et vous payez par étapes</h2>
            <ol className="mt-8 grid gap-px border border-[#e4d7b0]/15 bg-[#e4d7b0]/15 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => (
                <li key={step.title} className="flex flex-col bg-[#0b0c09] p-6">
                  <span className="font-mono text-sm text-[#e25c49]">{i + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mb-5 mt-2 text-sm leading-relaxed text-[#b0a687]">{step.text}</p>
                  {step.part && (
                    <p className="mt-auto border-t border-[#e4d7b0]/15 pt-4 text-sm text-[#c4b896]">
                      <span className="text-base font-semibold text-[#e4d7b0]">{step.part}&nbsp;%</span> {step.when}
                    </p>
                  )}
                </li>
              ))}
            </ol>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#c4b896]">
              Pour une application à {PRICE}, cela fait {euros(offer.price * 0.4)}, puis deux fois {euros(offer.price * 0.3)}.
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
            <h2 className={h2}>Ce qui fait varier le prix</h2>
            <dl className="mt-6 max-w-3xl divide-y divide-[#e4d7b0]/12 border-y border-[#e4d7b0]/12">
              {PRICE_FACTORS.map((item) => (
                <div key={item.name} className="py-4">
                  <dt className="text-base font-semibold text-white">{item.name}</dt>
                  <dd className="mt-1 text-base leading-relaxed text-[#b0a687]">{item.text}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-10 text-xl font-semibold text-white">Les options les plus utiles</h3>
            <ul className="mt-4 max-w-3xl divide-y divide-[#e4d7b0]/12 border-y border-[#e4d7b0]/12">
              {OPTIONS.map((option) => (
                <li key={option.id} className="flex items-baseline justify-between gap-6 py-4">
                  <div>
                    <h4 className="text-base font-semibold text-white">{option.name}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#b0a687]">{option.detail}</p>
                  </div>
                  <p className="shrink-0 text-base font-semibold text-[#e4d7b0]">
                    {option.price === null ? "Sur étude" : euros(option.price)}
                  </p>
                </li>
              ))}
            </ul>
            <OpenOptionsButton className="mt-6 min-h-11 rounded-sm border border-[#e4d7b0]/30 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] transition-colors hover:border-[#e4d7b0]/60 hover:text-white">
              Voir toutes les options
            </OpenOptionsButton>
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
            <h2 className={h2}>Racontez-moi une journée de travail</h2>
            <p className={body}>
              Dites-moi ce que vous faites à la main aujourd’hui, avec quels outils, et combien de personnes sont
              concernées. Je vous réponds franchement sur ce qui est faisable. Je suis basé en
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

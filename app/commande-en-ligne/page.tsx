import type { Metadata } from "next";
import { OpenChatButton } from "@/components/open-chat-button";
import { OpenOptionsButton } from "@/components/open-options-button";
import { REMOTE_FAQ, ServiceArea, ServiceData } from "@/components/service-area";
import { SiteFooter, SiteHeader } from "@/components/site-frame";
import { HashLink } from "@/components/site-nav";
import { euros, OFFERS, OPTION_GROUPS } from "@/lib/tarifs";

const PATH = "/commande-en-ligne";
const TITLE = "Commande en ligne et retrait pour commerces en Gironde";
const offer = OFFERS.find((o) => o.id === "commande")!;
const PRICE = euros(offer.price);
const DESCRIPTION = `Vos clients commandent sur leur téléphone et passent récupérer. Site de commande pour commerces et producteurs, à Bordeaux et en Gironde, à partir de ${PRICE}.`;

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

const STEPS = [
  { title: "Le client choisit", text: "Il ouvre votre site sur son téléphone, remplit son panier et laisse ses coordonnées, sans créer de compte." },
  { title: "Vous êtes prévenu", text: "La commande arrive par e-mail et dans votre espace de gestion. Le stock baisse tout seul." },
  { title: "Vous préparez", text: "Vous passez la commande « en préparation », puis « prête ». Tout est écrit, rien ne se perd." },
  { title: "Il vient retirer", text: "Le client récupère sa commande et paie sur place. Vous pouvez aussi la livrer." },
];

/** À garder identique au modèle de devis, partie « Commande en ligne ». */
const INCLUDED = [
  { name: "Catalogue", text: "10 catégories au plus, avec photo, description, prix et variantes simples : taille, poids." },
  { name: "Mise en place", text: "Je saisis vos 20 premiers produits. Vous ajoutez les suivants vous-même." },
  { name: "Retrait ou livraison", text: "Retrait à une adresse, et livraison dans une zone avec un tarif unique." },
  { name: "Stock", text: "Une quantité par produit, mise à jour à chaque commande. Un produit épuisé est signalé." },
  { name: "Espace de gestion", text: "Un accès protégé pour modifier ou masquer un produit et suivre les commandes." },
  { name: "Suivi de votre projet", text: "Un espace en ligne pour voir l’avancement, valider chaque étape et déposer vos photos." },
];

const USEFUL = ["creneaux", "paiement", "zones", "alertes"];
const OPTIONS = OPTION_GROUPS.flatMap((group) => group.options).filter((option) => USEFUL.includes(option.id));

const FAQ = [
  {
    q: "Mes clients peuvent-ils payer en ligne ?",
    a: "Oui, avec l’option « Paiement en ligne ». Sans elle, ils paient sur place, au retrait ou à la livraison.",
  },
  {
    q: "Prenez-vous une commission sur mes ventes ?",
    a: "Non. Vous payez la création du site, vos ventes restent à vous. Si vous choisissez le paiement en ligne, le service de paiement prélève ses propres frais.",
  },
  {
    q: "Est-ce que je peux changer un prix ou un produit moi-même ?",
    a: "Oui, depuis votre espace de gestion, sans me demander. Vous pouvez aussi masquer un produit le temps d’une rupture.",
  },
  {
    q: "Combien de temps faut-il ?",
    a: "La date de livraison est écrite dans le devis. Elle dépend surtout du nombre de produits et du moment où je reçois vos textes et vos photos.",
  },
  {
    q: "Que reste-t-il à payer ensuite ?",
    a: "Votre nom de domaine et votre hébergement, réglés directement à leurs fournisseurs. Le suivi mensuel à 39 € est facultatif et sans engagement : mises à jour, sauvegardes et deux petites modifications par mois.",
  },
  REMOTE_FAQ,
];

const h2 = "font-display text-2xl font-bold tracking-tight text-white sm:text-3xl";
const body = "mt-4 max-w-2xl text-base leading-relaxed text-[#c4b896]";
const redButton =
  "btn-glow min-h-11 rounded-sm bg-[#c43c2c] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#fff6e0] transition-colors hover:bg-[#a83224]";
const siteLink = "mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline! underline-offset-4 hover:text-white";

export default function CommandeEnLignePage() {
  return (
    <>
      <ServiceData name="Commande en ligne et retrait" path={PATH} />
      <div className="mesh" aria-hidden="true" />
      <div className="relative z-10 min-h-screen text-[#e6dcc4]">
        <SiteHeader />

        <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
          <HashLink href="#tarifs" className="text-sm font-medium hover:underline">
            <span aria-hidden="true">←</span> Toutes les offres
          </HashLink>

          <h1 className="mt-6 max-w-4xl text-balance font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Commande en ligne et retrait, pour les commerces et producteurs de Gironde
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#c4b896]">
            Vos clients choisissent sur leur téléphone, vous préparez à l’avance, ils passent récupérer.
            Je crée votre site de commande à vos couleurs, à partir de {PRICE}.
          </p>
          <ServiceArea />
          <OpenChatButton offer={offer.id} className={`${redButton} mt-8`}>
            Demander un devis gratuit
          </OpenChatButton>

          <section className="mt-20">
            <h2 className={h2}>Fini les commandes sur un bout de papier</h2>
            <p className={body}>
              Le téléphone sonne en plein service. Une commande arrive par SMS, une autre par message, une
              troisième au comptoir. Il faut tout recopier, et un oubli suffit à perdre un client.
            </p>
            <p className={body}>
              Avec un site de commande, tout arrive au même endroit, déjà écrit, même quand vous êtes fermé.
              C’est utile à une boulangerie, un traiteur, un caviste ou un primeur, comme à une ferme qui
              vend en direct.
            </p>
          </section>

          <section className="mt-16">
            <h2 className={h2}>Comment ça marche</h2>
            <ol className="mt-8 grid gap-px border border-[#e4d7b0]/15 bg-[#e4d7b0]/15 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => (
                <li key={step.title} className="bg-[#0b0c09] p-6">
                  <span className="font-mono text-sm text-[#e25c49]">{i + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b0a687]">{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-16">
            <h2 className={h2}>Deux exemples à essayer</h2>
            <p className={body}>
              Ces deux projets sont des démonstrations que j’ai construites : les fermes, les
              produits et les chiffres affichés sont fictifs, les parcours sont à essayer librement.
            </p>

            <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
              <div>
                <h3 className="text-xl font-semibold text-white">MonProducteur33 : le retrait à la ferme</h3>
                <p className="mt-3 text-base leading-relaxed text-[#c4b896]">
                  Une carte des producteurs de Gironde, un panier commun à plusieurs fermes et un créneau de
                  retrait chez chacune. À la remise, le producteur scanne le QR code du client et la commande
                  s’affiche.
                </p>
                <a href="https://la-ferme-chez-vous-33.vercel.app" target="_blank" rel="noopener noreferrer" className={siteLink}>
                  Essayer MonProducteur33 <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <figure>
                  <img src="/images/monproducteur33-ferme.webp" width={1264} height={800} alt="Page d’une ferme fictive : produits, quantités disponibles et bouton Réserver" loading="lazy" className="block h-auto w-full border border-[#e4d7b0]/20" />
                  <figcaption className="mt-2 text-sm text-[#b0a687]">Le client réserve ses produits</figcaption>
                </figure>
                <figure>
                  <img src="/images/monproducteur33-carte.webp" width={960} height={600} alt="Carte de la Gironde avec les lieux de retrait de neuf fermes fictives" loading="lazy" className="block h-auto w-full border border-[#e4d7b0]/20" />
                  <figcaption className="mt-2 text-sm text-[#b0a687]">Il trouve le retrait le plus proche</figcaption>
                </figure>
              </div>
            </div>

            <div className="mt-12 max-w-2xl border-t border-[#e4d7b0]/15 pt-10">
              <h3 className="text-xl font-semibold text-white">ApéroMaison : la livraison à domicile</h3>
              <p className="mt-3 text-base leading-relaxed text-[#c4b896]">
                Le site reconnaît la zone de livraison dès l’adresse saisie. Côté livreur, une carte calcule
                l’ordre des arrêts sur les vraies routes.
              </p>
              <a href="https://apero-iota.vercel.app" target="_blank" rel="noopener noreferrer" className={siteLink}>
                Essayer ApéroMaison <span aria-hidden="true">↗</span>
              </a>
            </div>

            <p className={`${body} mt-10`}>
              Ces projets vont plus loin que l’offre de départ. Ils montrent ce que votre site peut devenir,
              option par option.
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
            <h2 className={h2}>Parlons de votre commerce</h2>
            <p className={body}>
              Dites-moi ce que vous vendez, combien de produits vous avez et comment vous prenez vos commandes
              aujourd’hui. Je suis basé en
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

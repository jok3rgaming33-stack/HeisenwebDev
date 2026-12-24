import Link from "next/link";
import { OpenChatButton } from "@/components/open-chat-button";
import { OpenOptionsButton } from "@/components/open-options-button";
import { euros, OFFERS, OPTION_GROUPS } from "@/lib/tarifs";

const automation = OPTION_GROUPS.flatMap((group) => group.options).find((option) => option.id === "tache")!;

const TERMS = [
  "Devis écrit et prix fixé avant de commencer",
  "Deux séries de corrections comprises",
  "Textes et photos fournis par vos soins",
  "Tout ajout est chiffré à part, avant d’être réalisé",
];

/** À garder identique au modèle de devis, partie « Suivi mensuel ». */
const FOLLOW_UP = [
  { name: "Une modification, c’est quoi ?", text: "Un seul sujet, envoyé en un seul message. Par exemple : changer vos horaires, remplacer des photos, corriger un prix, ajouter ou retirer un produit." },
  { name: "Et si c’est plus long que 30 minutes ?", text: "Je vous préviens avant de commencer. Vous utilisez vos deux modifications du mois, ou vous payez le temps en plus à 45 € de l’heure." },
  { name: "Et si je n’en ai pas besoin ce mois-ci ?", text: "Les modifications non utilisées ne se reportent pas au mois suivant." },
  { name: "À quel rythme mon site est-il sauvegardé ?", text: "Une fois par mois pour un site vitrine, une fois par semaine pour un site de commande ou une application. Les copies sont chiffrées et gardées 3 mois." },
  { name: "Et si le site a un défaut ?", text: "Si l’erreur vient de moi, je la corrige sans la compter." },
  { name: "Qu’est-ce qui n’est pas compris ?", text: "Une nouvelle page, une nouvelle fonction, un changement de design, la rédaction de textes ou la saisie d’un catalogue. Ce sont des options, ou un devis à part." },
  { name: "Comment arrêter ?", text: "Par simple e-mail, à la fin de n’importe quel mois." },
];

const button =
  "min-h-11 w-full rounded-sm border border-[#e4d7b0]/30 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#e6dcc4] transition-colors hover:border-[#c43c2c] hover:bg-[#c43c2c] hover:text-[#fff6e0]";

/** Même bouton pour « Plus d’options » et la démonstration. */
const redButton =
  "btn-glow min-h-11 w-full rounded-sm bg-[#c43c2c] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#fff6e0] transition-colors hover:bg-[#a83224]";

/** Encarts sous les offres : même fond et même contour que le cadre des tarifs. */
const panel =
  "flex flex-col gap-6 border border-[#e4d7b0]/30 bg-[#0b0c09] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between";

export function Pricing() {
  return (
    <section id="tarifs" className="scroll-mt-24 border-t border-white/[0.06] px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Tarifs
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#c4b896]">
          Des prix de départ pour situer votre budget. Le montant exact dépend de votre projet : il est
          fixé dans un devis gratuit, avant de commencer.
        </p>

        <div className="mt-10 grid gap-px border border-[#e4d7b0]/30 bg-[#e4d7b0]/30 lg:grid-cols-3">
          {OFFERS.map((offer) => (
            <article key={offer.name} className="flex flex-col bg-[#0b0c09] p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-white">{offer.name}</h3>
              <p className="mt-4">
                <span className="block text-sm text-[#b0a687]">à partir de</span>
                <span className="font-display text-4xl font-bold text-[#e4d7b0]">{euros(offer.price)}</span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#b0a687]">{offer.audience}</p>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#d6cba9] marker:text-[#c43c2c]">
                {offer.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {offer.page && (
                <Link href={offer.page} className="mt-3 inline-flex min-h-11 items-center self-start text-sm font-semibold underline! underline-offset-4 hover:text-white">
                  Voir cette offre en détail
                </Link>
              )}
              <div className="mb-6 mt-auto pt-6">
                <div className="border border-[#e4d7b0]/30 bg-[#e4d7b0]/[0.07] px-4 py-3">
                  <p className="flex gap-2.5 text-sm font-semibold text-[#f4ead0]">
                    <span aria-hidden="true" className="text-[#c8c48a]">✓</span>
                    Suivi personnalisé de votre projet, compris
                  </p>
                  <p className="mt-1 pl-6 text-sm leading-relaxed text-[#c4b896]">
                    Un espace en ligne pour voir l’avancement et valider chaque étape.
                  </p>
                </div>
              </div>
              <div>
                <OpenChatButton offer={offer.id} className={button}>
                  Demander un devis<span className="sr-only"> : {offer.name}</span>
                </OpenChatButton>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-[#c4b896]">
            Paiement en ligne, rendez-vous, référencement local : complétez votre offre selon vos besoins.
          </p>
          <div className="shrink-0 sm:w-56">
            <OpenOptionsButton className={redButton}>
              Plus d’options
            </OpenOptionsButton>
          </div>
        </div>

        <div className={`${panel} mt-6`}>
          <div className="max-w-2xl">
            <h3 className="text-lg font-semibold text-white">Automatisation et IA, avec ou sans nouveau site</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#b0a687]">
              Une tâche répétitive qui se fait toute seule, un assistant qui répond à vos visiteurs, ou un outil
              conçu pour votre métier. À partir de {euros(automation.price!)}.
            </p>
          </div>
          <Link
            href="/automatisation-ia-bordeaux"
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-sm border border-[#e4d7b0]/30 px-5 py-3 text-center text-xs font-bold uppercase tracking-[0.14em] transition-colors hover:border-[#e4d7b0]/60 hover:text-white sm:w-56"
          >
            Voir les exemples
          </Link>
        </div>

        <div className={`${panel} mt-4`}>
          <div className="max-w-2xl">
            <h3 className="text-lg font-semibold text-white">Suivi personnalisé de votre projet, compris dans chaque offre</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#b0a687]">
              Dès le début, vous avez votre espace client : vous voyez l’avancement en images, vous validez chaque étape et vous
              déposez vos logos, photos et textes.
            </p>
          </div>
          <Link
            href="/espace-client/demonstration"
            className={`${redButton} inline-flex shrink-0 items-center justify-center text-center text-[#fff6e0]! sm:w-56`}
          >
            Essayer la démo
          </Link>
        </div>

        <div className={`${panel} mt-4`}>
          <div className="max-w-2xl">
            <h3 className="text-lg font-semibold text-white">Suivi mensuel, après la mise en ligne</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#b0a687]">
              Votre site reste à jour et sauvegardé. Chaque mois, vous pouvez me confier deux
              modifications : un texte, des photos, un prix, des horaires. Je m’en occupe sous 5 jours
              ouvrés, jusqu’à 30 minutes chacune. Sans engagement.
            </p>
            <details className="mt-2 text-sm leading-relaxed text-[#b0a687]">
              <summary className="min-h-11 cursor-pointer content-center font-semibold text-[#e6dcc4] hover:text-white">
                Ce qui est compris, en détail
              </summary>
              <dl className="mt-2 space-y-4 pb-3">
                {FOLLOW_UP.map((item) => (
                  <div key={item.name}>
                    <dt className="font-semibold text-white">{item.name}</dt>
                    <dd className="mt-0.5">{item.text}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <p className="mt-3 text-sm font-semibold text-[#e4d7b0]">
              Offre de lancement : 3 mois de suivi offerts aux 5 premiers clients.
            </p>
          </div>
          <p className="shrink-0 font-display text-3xl font-bold text-[#e4d7b0]">
            39 € <span className="font-sans text-base font-normal text-[#b0a687]">par mois</span>
          </p>
        </div>

        <h3 className="mt-10 text-base font-semibold text-white">Ce qui est prévu à chaque projet</h3>
        <ul className="mt-4 grid list-disc gap-x-10 gap-y-2 pl-5 text-sm leading-relaxed text-[#c4b896] marker:text-[#c43c2c] sm:grid-cols-2">
          {TERMS.map((term) => (
            <li key={term}>{term}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";

/** Les options et leurs prix se modifient ici (à garder identiques au modèle de devis). */
const GROUPS = [
  {
    name: "Contenu et visibilité",
    options: [
      { name: "Page supplémentaire", detail: "Mise en page et adaptation au téléphone", price: "90 €", unit: "par page" },
      { name: "Rédaction des textes", detail: "Écrits à partir d’un échange avec vous", price: "60 €", unit: "par page" },
      { name: "Référencement local", detail: "Fiche Google et textes adaptés à votre ville et à votre métier", price: "150 €" },
      { name: "Actualités", detail: "Une rubrique que vous mettez à jour vous-même", price: "250 €" },
      { name: "Langue supplémentaire", detail: "Site traduit, jusqu’à 5 pages", price: "190 €", unit: "par langue" },
    ],
  },
  {
    name: "Vente et commandes",
    options: [
      { name: "Paiement en ligne", detail: "Paiement par carte avec confirmation automatique, hors frais du service de paiement", price: "350 €" },
      { name: "Créneaux de retrait", detail: "Choix du jour et de l’heure, nombre de commandes limité par créneau", price: "190 €" },
      { name: "Zones de livraison", detail: "Frais et minimum de commande selon la commune", price: "190 €" },
      { name: "Codes promo", detail: "Création, durée et limite d’utilisation", price: "150 €" },
      { name: "Alertes de commande", detail: "Un message Telegram à chaque nouvelle commande", price: "120 €" },
      { name: "Saisie du catalogue", detail: "À partir de vos produits, prix et photos", price: "90 €", unit: "les 50 produits" },
    ],
  },
  {
    name: "Fonctions avancées",
    options: [
      { name: "Application installable", detail: "Une icône sur l’écran d’accueil du téléphone", price: "190 €" },
      { name: "Prise de rendez-vous", detail: "Agenda, confirmation et annulation par e-mail", price: "350 €" },
      { name: "Comptes clients", detail: "Inscription et historique, déjà compris dans l’application sur mesure", price: "350 €" },
      { name: "Documents PDF", detail: "Un modèle de bon ou de récapitulatif, créé automatiquement", price: "250 €" },
      { name: "Tableau de bord", detail: "Chiffres clés par période et export vers Excel", price: "290 €" },
      { name: "Machine ou terminal connecté", detail: "Distributeur, terminal de paiement ou autre matériel", price: "Sur étude" },
    ],
  },
  {
    name: "Accompagnement",
    options: [
      { name: "Prise en main", detail: "Une heure en visio, avec un guide écrit", price: "60 €" },
      { name: "Corrections supplémentaires", detail: "En plus des deux séries comprises", price: "90 €", unit: "par série" },
      { name: "Intervention à l’heure", detail: "Petites demandes en dehors du suivi mensuel", price: "45 €", unit: "par heure" },
    ],
  },
];

export function PricingOptions({ className }: { className: string }) {
  const dialog = useRef<HTMLDialogElement>(null);

  const open = () => {
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
  };
  const close = () => dialog.current?.close();
  const askQuote = () => {
    close();
    window.dispatchEvent(new CustomEvent("heisenweb:open-chat", { detail: { offer: "Projet avec options" } }));
  };

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={open} className={className}>
        Plus d’options
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="options-title"
        onClose={() => {
          document.body.style.overflow = "";
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-sm border border-[#e4d7b0]/20 bg-[#0b0c09] p-0 text-left text-[#d6cba9] backdrop:bg-black/80"
      >
        <div className="flex max-h-[88dvh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-[#e4d7b0]/15 px-5 py-4 sm:px-8 sm:py-5">
            <div>
              <h3 id="options-title" className="font-display text-2xl font-bold text-white">
                Options
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#b0a687]">
                Elles s’ajoutent au prix de votre offre. Vous ne prenez que ce qui vous sert.
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Fermer"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#e4d7b0]/20 text-[#d6cba9] transition-colors hover:border-[#c43c2c] hover:text-white"
            >
              ✕
            </button>
          </div>

          <div tabIndex={0} role="region" aria-labelledby="options-title" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8">
            <div className="grid gap-x-12 gap-y-9 md:grid-cols-2">
              {GROUPS.map((group) => (
                <section key={group.name}>
                  <h4 className="text-base font-semibold text-white">{group.name}</h4>
                  <ul className="mt-2 divide-y divide-[#e4d7b0]/10">
                    {group.options.map((option) => (
                      <li key={option.name} className="flex items-start justify-between gap-5 py-3">
                        <div>
                          <p className="text-sm font-semibold text-[#e4d7b0]">{option.name}</p>
                          <p className="mt-0.5 text-sm leading-relaxed text-[#b0a687]">{option.detail}</p>
                        </div>
                        <p className="shrink-0 whitespace-nowrap text-right text-sm font-bold text-[#f4ead0]">
                          {option.price}
                          {option.unit && <span className="block text-xs font-normal text-[#b0a687]"> {option.unit}</span>}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>

          <div className="border-t border-[#e4d7b0]/15 px-5 py-4 sm:px-8">
            <button
              type="button"
              onClick={askQuote}
              className="min-h-11 w-full rounded-sm bg-[#c43c2c] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#fff6e0] transition-colors hover:bg-[#a83224] sm:w-auto"
            >
              Demander un devis
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

import type { Step } from "@/lib/projet";

/** Projet fictif affiché dans la démonstration publique. */
export const DEMO_PROJECT = {
  client: "La Cave aux Tommes",
  title: "Votre boutique en ligne",
  schedule: "Semaine 4 sur 7",
};

export const DEMO_STEPS: Step[] = [
  {
    id: "cadrage",
    name: "Cadrage",
    weight: 10,
    items: [
      { id: "besoin", label: "Votre besoin mis par écrit", status: "fait" },
      { id: "devis", label: "Devis signé", status: "fait" },
    ],
  },
  {
    id: "maquettes",
    name: "Maquettes",
    weight: 20,
    items: [
      { id: "m-accueil", label: "Maquette de l’accueil", status: "fait" },
      { id: "m-catalogue", label: "Maquette du catalogue", status: "fait" },
    ],
  },
  {
    id: "creation",
    name: "Création",
    weight: 45,
    items: [
      { id: "accueil", label: "Page d’accueil", status: "fait" },
      { id: "panier", label: "Panier", status: "fait" },
      { id: "gestion", label: "Gestion des commandes", status: "fait" },
      { id: "catalogue", label: "Catalogue", status: "a-valider" },
      { id: "paiement", label: "Paiement en ligne", status: "en-cours" },
      { id: "creneaux", label: "Créneaux de retrait", status: "a-faire" },
    ],
  },
  {
    id: "corrections",
    name: "Corrections",
    weight: 15,
    items: [
      { id: "essais", label: "Vos essais", status: "a-faire" },
      { id: "retouches", label: "Dernières retouches", status: "a-faire" },
    ],
  },
  {
    id: "en-ligne",
    name: "En ligne",
    weight: 10,
    items: [
      { id: "domaine", label: "Votre nom de domaine branché", status: "a-faire" },
      { id: "ouverture", label: "Ouverture au public", status: "a-faire" },
    ],
  },
];

export type ShotId = "catalogue" | "gestion" | "accueil";

export const DEMO_UPDATES: { id: ShotId; when: string; title: string; text: string }[] = [
  {
    id: "catalogue",
    when: "Hier",
    title: "Le catalogue est prêt à relire",
    text: "Vos fromages sont classés par lait, avec le prix au poids. Les photos sont provisoires en attendant les vôtres.",
  },
  {
    id: "gestion",
    when: "Semaine 3",
    title: "Votre espace pour préparer les commandes",
    text: "Chaque commande passe de « nouvelle » à « prête » en un clic. Le client reçoit un e-mail quand il peut venir.",
  },
  {
    id: "accueil",
    when: "Semaine 2",
    title: "La maquette de l’accueil, validée",
    text: "Version retenue après votre remarque sur les horaires, maintenant visibles dès l’arrivée sur le site.",
  },
];

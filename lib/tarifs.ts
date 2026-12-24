/**
 * Offres, options et prix du site : tout se modifie ici.
 * À garder identique au modèle de devis. Sert à la page, au calcul du total et à l'e-mail reçu.
 */
export const OFFERS: {
  id: string;
  name: string;
  price: number;
  audience: string;
  items: string[];
  /** Page qui détaille l'offre. */
  page?: string;
}[] = [
  {
    id: "vitrine",
    name: "Site vitrine",
    price: 790,
    audience: "Pour les artisans et les indépendants qui veulent être trouvés et contactés.",
    items: ["1 à 3 pages, adaptées au téléphone", "Formulaire de contact", "Mise en ligne sur votre nom de domaine"],
    page: "/site-vitrine-artisan-bordeaux",
  },
  {
    id: "commande",
    name: "Commande en ligne",
    price: 1900,
    audience: "Pour les commerces et les producteurs qui veulent vendre ou préparer à l’avance.",
    items: ["Catalogue et panier", "Retrait sur place ou livraison", "Espace de gestion des produits et des commandes"],
    page: "/commande-en-ligne",
  },
  {
    id: "application",
    name: "Application sur mesure",
    price: 3500,
    audience: "Pour un outil métier adapté à votre façon de travailler.",
    items: ["Étude de votre besoin", "Écrans validés avec vous avant le développement", "Comptes et accès selon les rôles"],
    page: "/application-sur-mesure-bordeaux",
  },
];

export type Option = {
  id: string;
  name: string;
  detail: string;
  /** null : prix sur étude. */
  price: number | null;
  /** Précisé quand l'option se compte (par page, par heure…) : une quantité est alors demandée. */
  unit?: string;
  /** Offres dans lesquelles l'option est déjà comprise. */
  includedIn?: string[];
};

export const OPTION_GROUPS: { name: string; options: Option[] }[] = [
  {
    name: "Contenu et visibilité",
    options: [
      { id: "page", name: "Page supplémentaire", detail: "Mise en page et adaptation au téléphone", price: 90, unit: "par page" },
      { id: "textes", name: "Rédaction des textes", detail: "Écrits à partir d’un échange avec vous", price: 60, unit: "par page" },
      { id: "local", name: "Référencement local", detail: "Fiche Google et textes adaptés à votre ville et à votre métier", price: 150 },
      { id: "actualites", name: "Actualités", detail: "Une rubrique que vous mettez à jour vous-même", price: 250 },
      { id: "langue", name: "Langue supplémentaire", detail: "Site traduit, jusqu’à 5 pages", price: 190, unit: "par langue" },
    ],
  },
  {
    name: "Vente et commandes",
    options: [
      { id: "paiement", name: "Paiement en ligne", detail: "Paiement par carte avec confirmation automatique, hors frais du service de paiement", price: 350 },
      { id: "creneaux", name: "Créneaux de retrait", detail: "Choix du jour et de l’heure, nombre de commandes limité par créneau", price: 190 },
      { id: "zones", name: "Zones de livraison", detail: "Frais et minimum de commande selon la commune", price: 190 },
      { id: "promo", name: "Codes promo", detail: "Création, durée et limite d’utilisation", price: 150 },
      { id: "alertes", name: "Alertes de commande", detail: "Un message Telegram à chaque nouvelle commande", price: 120 },
      { id: "catalogue", name: "Saisie du catalogue", detail: "À partir de vos produits, prix et photos", price: 90, unit: "les 50 produits" },
    ],
  },
  {
    name: "Fonctions avancées",
    options: [
      { id: "installable", name: "Application installable", detail: "Une icône sur l’écran d’accueil du téléphone", price: 190 },
      { id: "rdv", name: "Prise de rendez-vous", detail: "Agenda, confirmation et annulation par e-mail", price: 350 },
      { id: "comptes", name: "Comptes clients", detail: "Inscription et historique, déjà compris dans l’application sur mesure", price: 350, includedIn: ["application"] },
      { id: "pdf", name: "Documents PDF", detail: "Un modèle de bon ou de récapitulatif, créé automatiquement", price: 250 },
      { id: "tableau", name: "Tableau de bord", detail: "Chiffres clés par période et export vers Excel", price: 290 },
      { id: "machine", name: "Machine ou terminal connecté", detail: "Distributeur ou autre matériel, en Nouvelle-Aquitaine", price: null },
    ],
  },
  {
    name: "Automatisation et IA",
    options: [
      { id: "tache", name: "Tâche automatisée", detail: "Une suite d’actions entre deux outils au plus, avec un e-mail en cas d’échec", price: 350, unit: "par tâche" },
      { id: "assistant", name: "Assistant IA sur le site", detail: "Répond à partir de vos informations et vous transmet le reste, hors consommation du service d’IA", price: 490 },
      { id: "outilia", name: "Outil IA sur mesure", detail: "Lecture de documents, tri d’e-mails ou de photos", price: null },
    ],
  },
  {
    name: "Accompagnement",
    options: [
      { id: "formation", name: "Prise en main", detail: "Une heure en visio, avec un guide écrit", price: 60 },
      { id: "corrections", name: "Corrections supplémentaires", detail: "En plus des deux séries comprises", price: 90, unit: "par série" },
      { id: "panne", name: "Alerte de panne", detail: "Un e-mail automatique si votre site ne répond plus", price: 60 },
      { id: "heure", name: "Intervention à l’heure", detail: "Petites demandes en dehors du suivi mensuel", price: 45, unit: "par heure" },
    ],
  },
];

/** Options proposées dans le formulaire de devis, selon l'offre choisie (identifiants ci-dessus). */
export const SUGGESTED: Record<string, string[]> = {
  vitrine: ["local", "textes", "rdv"],
  commande: ["paiement", "creneaux", "alertes"],
  application: ["tableau", "pdf", "installable"],
};

export const MAX_QUANTITY = 20;

/** Choix du visiteur : une offre (facultative) et la quantité de chaque option cochée. */
export type Selection = { offer: string | null; options: Record<string, number> };

export const EMPTY_SELECTION: Selection = { offer: null, options: {} };

/** Change la quantité d'une option ; 0 la retire. */
export function withQuantity(selection: Selection, id: string, quantity: number): Selection {
  const options = { ...selection.options };
  if (quantity > 0) options[id] = Math.min(quantity, MAX_QUANTITY);
  else delete options[id];
  return { ...selection, options };
}

/** 1900 devient « 1 900 € », avec des espaces insécables. */
export const euros = (amount: number) =>
  `${String(amount).replace(/\B(?=(\d{3})+$)/g, "\u00a0")}\u00a0€`;

/** Calcule le récapitulatif. Utilisé par la page et par le serveur, qui ne fait pas confiance au total reçu. */
export function summarize(selection: Selection) {
  const offer = OFFERS.find((o) => o.id === selection.offer) ?? null;
  const lines: { id: string; name: string; quantity: number; unit?: string; price: number | null }[] = [];
  for (const option of OPTION_GROUPS.flatMap((group) => group.options)) {
    const asked = Object.hasOwn(selection.options, option.id) ? Math.floor(Number(selection.options[option.id])) : 0;
    if (!(asked >= 1) || (offer && option.includedIn?.includes(offer.id))) continue;
    const quantity = option.unit ? Math.min(asked, MAX_QUANTITY) : 1;
    lines.push({
      id: option.id,
      name: option.name,
      quantity,
      unit: option.unit,
      price: option.price === null ? null : option.price * quantity,
    });
  }
  return {
    offer,
    lines,
    total: (offer?.price ?? 0) + lines.reduce((sum, line) => sum + (line.price ?? 0), 0),
    onStudy: lines.some((line) => line.price === null),
  };
}

import { OpenChatButton } from "@/components/open-chat-button";
import { DiscoverProject, type ProjectDemo } from "@/components/discover-project";
import { HashLink, LogoLink, SiteNav } from "@/components/site-nav";

const CONTACT_EMAIL = "heisenweb33@protonmail.com";

const TECH = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Drizzle ORM",
  "Tailwind CSS",
  "Vercel",
  "PWA",
  "WebAuthn",
  "Stripe / Crypto",
  "Leaflet",
  "Push notifications",
  "API REST",
];

type Project = {
  tag: string
  title: string
  pitch: string
  stack: string[]
  accent: string
  /** Groupes de fonctionnalités exhaustives */
  features: { group: string; items: string[] }[]
  /** Démo live optionnelle (site + admin) */
  demo?: ProjectDemo
}

const PROJECTS: Project[] = [
  {
    tag: "Commerce local & livraison",
    title: "ApéroMaison — cave en ligne + tournée",
    pitch:
      "Site vitrine et commande pour une cave / apéro à domicile : catalogue par catégories, panier, suivi client, messagerie, et un admin centré sur la préparation des livraisons avec carte de tournée optimisée.",
    stack: ["Next.js", "TypeScript", "Leaflet", "OSRM", "Nominatim", "Vercel"],
    accent: "#d4a574",
    demo: {
      siteUrl: "https://apero-iota.vercel.app",
      adminUrl: "https://apero-iota.vercel.app/admin",
      adminUser: "admin",
      adminPassword: "admin1234.",
    },
    features: [
      {
        group: "Vitrine & conversion",
        items: [
          "Landing hero + sections valeurs / comment ça marche",
          "Contrôle d'âge (age gate) avant accès catalogue",
          "Catalogue par catégories (bières, vins, spiritueux, boxes…)",
          "Fiches produit avec variantes et ajout panier",
          "Panier persistant (contexte client)",
          "Parcours de commande guidé (adresse, créneaux, récap)",
          "Zones de livraison cartographiées (polygones, statuts actif / saturé / indispo)",
          "Détection de zone à partir de l'adresse saisie",
          "Page suivi de commande pour le client",
          "Widget contact / discussion sans friction",
          "Pages institutionnelles (nous, comment commander…)",
        ],
      },
      {
        group: "Espace client & messages",
        items: [
          "Compte client (espace dédié)",
          "Historique / statut des commandes",
          "Messagerie liée aux commandes",
          "Fils de discussion généraux (support)",
          "Pièces jointes sur les échanges",
          "Notifications d'activité côté admin (messages commandes / contact)",
        ],
      },
      {
        group: "Administration",
        items: [
          "Tableau de bord (visites, pages vues, top pages, appareils)",
          "Commandes en cours + archives",
          "Changement de statut commande en un clic",
          "Chat admin ↔ client par commande",
          "Messagerie contact + discussions archivées",
          "Tournée de livraison dédiée (écran plein admin)",
        ],
      },
      {
        group: "Tournée de livraison (carte)",
        items: [
          "Carte interactive OpenStreetMap (Leaflet)",
          "Point de départ définissable (clic carte ou marqueur glissable)",
          "Géocodage des adresses clients (Nominatim + cache)",
          "Codes couleur d'urgence (aujourd'hui / J+1 / J+2 / J+3+ / sans date)",
          "Sélection unitaire ou en masse des arrêts",
          "Masquage des commandes déjà livrées",
          "Itinéraire routier réel (OSRM), pas à vol d'oiseau",
          "Optimisation de l'ordre des arrêts (OSRM Trip / TSP)",
          "Distance km + durée estimée",
          "Liste latérale des arrêts numérotés (retirer un stop, mémoriser la tournée)",
          "Style carte adapté au branding sombre / or du site",
        ],
      },
    ],
  },
  {
    tag: "Circuit court · Gironde",
    title: "MonProducteur33 — de la ferme au hangar",
    pitch:
      "Mise en relation habitants / producteurs : on commande en ligne, on récupère à la ferme. Pas de tournée, pas de livraison. Le producteur fixe son prix net ; 10 % pour l’outil, déjà inclus. Paiement en ligne ou au hangar, remise par QR.",
    stack: ["Next.js", "TypeScript", "Leaflet", "QR Code", "PWA", "Vercel"],
    accent: "#7a9a4a",
    demo: {
      siteUrl: "https://la-ferme-chez-vous-33.vercel.app",
      adminUrl: "https://la-ferme-chez-vous-33.vercel.app/admin",
      adminUser: "admin@demo.fr",
      adminPassword: "demo",
    },
    features: [
      {
        group: "Vitrine & découverte",
        items: [
          "Landing circuit court (hero, valeurs, rayons)",
          "Annuaire de producteurs avec fiches ferme",
          "Carte interactive (Leaflet) : fermes près de chez soi",
          "Filtres par type de produit (légumes, viandes, vins…)",
          "Page vins dédiée",
          "Guide « Comment ça marche »",
        ],
      },
      {
        group: "Commande & retrait",
        items: [
          "Panier multi-fermes",
          "Créneau de retrait par producteur",
          "Paiement en ligne (A) ou à la ferme (B)",
          "Prix public = net producteur + 10 % plateforme",
          "Cagnotte / fidélité à la charge de la plateforme, jamais du producteur",
          "Page retrait par token + QR client",
          "Compte habitant (commandes, historique)",
        ],
      },
      {
        group: "Espace producteur",
        items: [
          "Dashboard ferme (commandes, net dû)",
          "Le producteur fixe son prix net",
          "Catalogue : ajout / édition produits, anti-gaspi",
          "Scan QR au hangar (pas de feuille papier)",
          "Statuts de remise (handover) en un scan",
        ],
      },
      {
        group: "Pilotage",
        items: [
          "Admin : volume, versé aux fermes, commission 10 %",
          "Comptabilité A (plateforme encaisse) / B (ferme encaisse)",
          "Liste producteurs, zones, créneaux",
          "Recettes girondines liées aux fermes (« cuisiner local »)",
          "Comptes démo habitant / producteur / admin",
        ],
      },
    ],
  },
  {
    tag: "Plateforme multi-boutiques",
    title: "Trois enseignes, un socle unique",
    pitch:
      "Regroupement de trois vitrines distinctes (marques et zones différentes) dans une même plateforme. Le client choisit son univers, y est renvoyé à chaque visite, et peut en changer sans recréer de compte. Meet-up et livraison en local sur deux verticales, colis et crypto sur la troisième — un seul back-office pour tout piloter.",
    stack: [
      "Next.js",
      "PostgreSQL",
      "Drizzle",
      "Multi-shop",
      "WebAuthn",
      "PWA",
      "Leaflet",
      "NOWPayments",
      "Vercel",
    ],
    accent: "#ffca28",
    features: [
      {
        group: "Architecture multi-sites",
        items: [
          "Hub d’entrée : choix d’univers parmi trois enseignes",
          "Identité visuelle et thème propres à chaque boutique",
          "Routage dédié (une URL / un univers par marque)",
          "Catalogue filtré par shop (visibilité exclusive ou croisée)",
          "Compte client unique : une auth, accès à toutes les enseignes liées",
          "Commandes, fils et stats tagués par boutique",
          "Back-office central, filtré par enseigne ou vue globale",
        ],
      },
      {
        group: "Choix & bascule d’univers",
        items: [
          "Écran de sélection d’enseigne à l’entrée",
          "Favori mémorisé (redirection auto à la prochaine visite)",
          "Changement d’univers à la demande, sans recréer de compte",
          "Contexte shop propagé au panier, checkout et suivi",
          "Modes de récupération selon la boutique : meet-up / livraison locale vs colis",
        ],
      },
      {
        group: "Boutique client",
        items: [
          "Auth par clé secrète ou biométrie (WebAuthn)",
          "Catalogue, variantes, stock, badges, médias",
          "Panier, codes promo, fidélité",
          "Checkout : meet-up, livraison domicile, ou colis selon l’enseigne",
          "Paiement crypto sur le flux colis",
          "Suivi de commande + messagerie client ↔ vendeur",
          "Notes vocales, pièces jointes, push + cloche in-app",
          "Chat communautaire entre membres",
          "Avis / notes produits, news popup, PWA",
          "Partenaires (bandeau) et réglages WhatsApp côté ops",
        ],
      },
      {
        group: "Confiance, accès & journal",
        items: [
          "KYC selfie (photo + vidéo) à l’onboarding sensible",
          "Récupération de compte (clé perdue) + rétablissement admin",
          "Onboarding staff par invitation",
          "Captcha / protections anti-abus",
          "Journal des connexions : IP, géoloc ville/région, appareil, déconnexion",
        ],
      },
      {
        group: "Ops & back-office",
        items: [
          "Panel multi-onglets : commandes, users, vérifs, staff, profits",
          "Carte des tournées (Leaflet / OSRM) par zone",
          "Création de commande manuelle, produits multi-shops",
          "Promos, news, crypto, colis, feedback client",
          "Notifications broadcast + API WhatsApp",
          "Récap commandes, multi-admins, journal de connexions",
          "Déploiement cloud (Vercel) + base managée",
        ],
      },
    ],
  },
  {
    tag: "E-commerce opérationnel",
    title: "Boutique anonyme + cockpit vendeur",
    pitch:
      "Plateforme de vente complète pensée pour un usage réel : clients anonymes par clé secrète, commandes multi-modes, messagerie, fidélité, paiements crypto, et un panel admin ultra-dense pour piloter l'activité au quotidien.",
    stack: ["Next.js", "PostgreSQL", "Drizzle", "WebAuthn", "PWA", "Web Push", "Monero / NOWPayments"],
    accent: "#8ec5ff",
    features: [
      {
        group: "Espace client",
        items: [
          "Création de compte anonyme (pseudo + token générés, sans email obligatoire)",
          "Connexion par clé secrète ou biométrie (Face ID / empreinte — WebAuthn)",
          "Reconnexion multi-appareils via le même token",
          "Catalogue produits multi-catégories, stock temps réel, badges (arrivage, promo, rupture…)",
          "Fiches produit : variantes de quantités/prix, médias image & vidéo, notes clients",
          "Panier, codes promo globaux et codes fidélité à usage unique",
          "Commande : livraison domicile, meet-up, ou Locker Mondial Relay",
          "Créneaux horaires & dates de livraison / rendez-vous",
          "Suivi de commande (timeline de statuts) et historique",
          "Messagerie par commande + discussions générales avec le vendeur",
          "Messages multimédias (image, vidéo, notes vocales)",
          "Notifications push (navigateurs + iOS via PWA / écran d'accueil)",
          "Cloche d'alertes in-app + deep-links vers le bon fil",
          "Espace fidélité : points, paliers Bronze→Platine, bons échangeables",
          "Parrainage (code filleul / parrain, bonus à la 1ʳᵉ livraison)",
          "Programme de notation produits post-livraison (qualité, quantité, packaging, livraison)",
          "Popup news / annonces avec codes promo intégrés",
          "Guide « Comment ça marche » (sections obligatoires à la 1ʳᵉ création)",
          "Mode application (PWA) + badge d'icône pour messages non lus",
        ],
      },
      {
        group: "Paiement & logistique locker",
        items: [
          "Paiement Monero (XMR) via passerelle (adresses, suivi de dépôt)",
          "Option Paysafecard pour certains flux locker",
          "Token de suivi TRK_ dédié locker (sécurisé, rappelable)",
          "Rappels automatiques de retrait locker (cron)",
          "Confirmation dépôt client / validation réception vendeur",
        ],
      },
      {
        group: "Sécurité & conformité d'accès",
        items: [
          "Vérification d'identité 1ʳᵉ commande (selfie photo + vidéo + anti-bypass)",
          "Choix / bascule de caméra si selfie HS + import galerie",
          "Validation / refus KYC côté admin (avec justification client)",
          "Validation KYC manuelle même sans pièces jointes",
          "Récupération de compte (clé perdue) + fusion de dossiers",
          "Rétablissement d'accès admin (lien one-time, obligation de nouveau mdp)",
          "Captcha anti-robot (Turnstile) à la création / login",
          "Limite de création de comptes par IP + blocage VPN/proxy",
          "Journal des connexions (IP, géoloc, appareil, heure de déconnexion)",
        ],
      },
      {
        group: "Panel administrateur",
        items: [
          "Dashboard (KPIs, dernières connexions, dernières commandes)",
          "Commandes en cours, Locker MR, clôturées",
          "Messagerie vendeur (inbox, statuts discussion, pièces jointes)",
          "Notifications broadcast (ciblage all / sélection d'utilisateurs)",
          "Gestion produits (catégories, ordre, stock, badges, promos article, médias)",
          "Codes promo globaux (%, € fixe, produit offert, minimum d'achat)",
          "Fidélité admin (soldes, codes générés, anomalies, ajustements)",
          "Notations : relance d'avis, rattachement rétroactif product_ids archives",
          "Carte interactive de tournée (départ glissable, OSRM, optimisation d'ordre)",
          "Logistique & réglages panier (frais, seuils, créneaux)",
          "Paiement crypto (paramétrage XMR)",
          "Récap commandes (recherche, période, points fidélité, détail fil)",
          "Utilisateurs (flags, surnoms, points, fiche 360°, validation KYC)",
          "Vérifications d'identité, récupérations de compte",
          "News multi-slides, staff / whitelist, multi-admins, profits",
          "Deep-links admin (ouvrir un fil depuis une notif)",
        ],
      },
    ],
  },
]

const SKILLS = [
  {
    title: "Front-end",
    items: ["Interfaces React / Next.js", "Design system & responsive", "Animations & micro-interactions", "Accessibilité & perf"],
  },
  {
    title: "Back-end",
    items: ["API & logique métier", "PostgreSQL / ORM", "Auth & sessions sécurisées", "Fichiers, push, cron"],
  },
  {
    title: "Produit",
    items: ["Architecture simple & scalable", "Admin opérationnel", "Paiements & messagerie", "Mise en prod Vercel"],
  },
  {
    title: "Livraison",
    items: ["Délais tenus", "Code maintenable", "Docs & handoff", "Support post-lancement"],
  },
];

const STEPS = [
  { n: "01", title: "Brief", text: "Objectifs, utilisateurs, contraintes. On clarifie avant d'écrire une ligne de code." },
  { n: "02", title: "Conception", text: "Parcours, écrans clés, stack adaptée. Une base saine pour aller vite ensuite." },
  { n: "03", title: "Build", text: "Itérations courtes, features visibles, tests sur le vrai usage — pas seulement sur la maquette." },
  { n: "04", title: "Mise en ligne", text: "Déploiement, monitoring basique, corrections rapides. Vous repartez avec un outil qui tourne." },
];

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <div className="mesh" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />

      <div className="relative z-10 min-h-screen text-[#eef2ff]">
        {/* Nav — CTA Discutons + Install gérés par SiteInteractive (overlay droite) */}
        <header className="site-nav fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#05070d]/85 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:h-[4.25rem] sm:px-8">
            <LogoLink>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#8ec5ff] to-[#5ba8f5] text-[11px] font-black tracking-tighter text-[#0a0f18] shadow-[0_0_24px_rgba(142,197,255,0.35)]">
                HW
              </span>
              <span className="font-display text-[15px] font-semibold tracking-tight">
                HeisenWeb
              </span>
            </LogoLink>

            <SiteNav />

            {/* Espace réservé aux boutons flottants (Installer + Discutons) */}
            <div className="w-[9.5rem] shrink-0 sm:w-[13.5rem]" aria-hidden="true" />
          </div>
        </header>

        <main id="top">
          {/* Hero */}
          <section className="relative px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-36">
            <div className="mx-auto max-w-6xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#8ec5ff]" />
                Développeur full-stack · France
              </div>

              <h1 className="font-display max-w-4xl text-[clamp(2.5rem,7vw,5.25rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-white">
                Des produits web
                <br />
                <span className="bg-gradient-to-r from-[#8ec5ff] via-[#b8dcff] to-[#d4a574] bg-clip-text text-transparent">
                  solides & élégants.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
                Je conçois et développe des applications sur mesure — boutiques, back-offices,
                messagerie, paiements, PWA — pour des équipes qui veulent un outil pro, pas un
                bricolage.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
                <HashLink
                  href="#travail"
                  className="btn-glow rounded-full bg-[#8ec5ff] px-6 py-3.5 text-sm font-bold text-[#0a0f18] transition-transform hover:scale-[1.02]"
                >
                  Voir les réalisations
                </HashLink>
                <OpenChatButton className="rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.06]">
                  Me contacter
                </OpenChatButton>
              </div>

              <div className="mt-16 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/[0.06] pt-8 sm:gap-8">
                {[
                  { k: "Full-stack", v: "Front → prod" },
                  { k: "Sur mesure", v: "Pas de template" },
                  { k: "Propre", v: "Code maintenable" },
                ].map((s) => (
                  <div key={s.k}>
                    <p className="font-display text-sm font-semibold text-white sm:text-base">{s.k}</p>
                    <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{s.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Marquee tech */}
          <section className="border-y border-white/[0.06] bg-white/[0.015] py-4" aria-label="Stack">
            <div className="overflow-hidden">
              <div className="marquee-track flex gap-10 px-4">
                {[...TECH, ...TECH].map((t, i) => (
                  <span
                    key={`${t}-${i}`}
                    className="shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-slate-500"
                  >
                    <span className="mr-10 text-[#8ec5ff]/45">✦</span>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* About */}
          <section className="px-5 py-20 sm:px-8 sm:py-28">
            <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#8ec5ff]">
                  À propos
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Un interlocuteur unique.
                  <br />
                  <span className="text-slate-500">Du pixel à la base de données.</span>
                </h2>
              </div>
              <div className="space-y-5 text-[15px] leading-relaxed text-slate-400 sm:text-base">
                <p>
                  Je suis développeur full-stack. J&apos;interviens quand un projet a besoin
                  d&apos;être conçu, construit et mis en ligne sans multiplier les prestataires —
                  design d&apos;interface, logique métier, admin, déploiement.
                </p>
                <p>
                  Mon terrain : des produits qui doivent vraiment tourner au quotidien (commandes,
                  clients, staff, paiements). Pas de slides creux : du code, des écrans, et un outil
                  que vous pouvez montrer à vos utilisateurs.
                </p>
                <p className="text-slate-300">
                  Vous démarchez un client, un associé, un investisseur&nbsp;? Cette page est faite
                  pour ça — claire, sérieuse, à la hauteur de ce que je livre.
                </p>
              </div>
            </div>
          </section>

          {/* Work */}
          <section id="travail" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <div className="mb-5 flex flex-col gap-1 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mb-1 font-mono text-[11px] uppercase tracking-[0.22em] text-[#8ec5ff]">
                    Réalisations
                  </p>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Ce que je construis
                  </h2>
                </div>
                <p className="max-w-xs text-xs text-slate-500 sm:text-right">
                  Quatre projets distincts — détail fonctionnel.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {PROJECTS.map((p, i) => {
                  const totalFeatures = p.features.reduce((n, g) => n + g.items.length, 0)
                  return (
                    <article
                      key={p.title}
                      className="card-shine relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b0f18] px-4 py-3.5 sm:px-5 sm:py-4"
                    >
                      {/* En-tête : une seule colonne, stack sous le pitch */}
                      <header className="relative border-b border-white/[0.06] pb-2.5">
                        <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="font-mono text-[10px] tabular-nums text-slate-600">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span
                            className="rounded px-1.5 py-px text-[9px] font-bold uppercase tracking-wider"
                            style={{
                              background: `${p.accent}18`,
                              color: p.accent,
                              border: `1px solid ${p.accent}40`,
                            }}
                          >
                            {p.tag}
                          </span>
                          <span className="font-mono text-[10px] text-slate-600">
                            {totalFeatures} fonctionnalités
                          </span>
                        </div>
                        <h3 className="font-display text-base font-bold leading-tight tracking-tight text-white sm:text-lg">
                          {p.title}
                        </h3>
                        <p className="mt-1 max-w-4xl text-[12px] leading-snug text-slate-400 sm:text-[12.5px]">
                          {p.pitch}
                        </p>
                        <ul className="mt-2 flex flex-wrap gap-1">
                          {p.stack.map((s) => (
                            <li
                              key={s}
                              className="rounded border border-white/[0.08] bg-white/[0.02] px-1.5 py-px font-mono text-[9px] text-slate-500"
                            >
                              {s}
                            </li>
                          ))}
                        </ul>
                        {p.demo?.siteUrl && (
                          <a
                            href={p.demo.siteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold transition-colors hover:underline"
                            style={{ color: p.accent }}
                          >
                            Voir le site
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </header>

                      {/*
                        Flux multi-colonnes : les blocs se tassent les uns sous les autres
                        (plus de grand vide à droite d’une longue liste).
                      */}
                      <div className="relative mt-2.5 columns-1 gap-x-6 sm:columns-2 lg:columns-3">
                        {p.features.map((block) => (
                          <div
                            key={block.group}
                            className="mb-2.5 break-inside-avoid"
                          >
                            <h4
                              className="mb-0.5 text-[10px] font-bold uppercase tracking-wide"
                              style={{ color: p.accent }}
                            >
                              {block.group}
                              <span className="ml-1 font-mono text-[9px] font-normal normal-case tracking-normal text-slate-600">
                                ({block.items.length})
                              </span>
                            </h4>
                            <ul className="text-[11.5px] leading-[1.4] text-slate-400">
                              {block.items.map((item) => (
                                <li key={item} className="flex gap-1.5 py-[1px]">
                                  <span
                                    className="mt-[0.45em] h-1 w-1 shrink-0 rounded-full opacity-70"
                                    style={{ background: p.accent }}
                                    aria-hidden="true"
                                  />
                                  <span className="min-w-0">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      {p.demo && (
                        <DiscoverProject
                          projectTitle={p.title}
                          accent={p.accent}
                          demo={p.demo}
                        />
                      )}
                    </article>
                  )
                })}
              </div>
            </div>
          </section>

          {/* Skills */}
          <section
            id="competences"
            className="scroll-mt-24 border-t border-white/[0.06] px-5 py-20 sm:px-8 sm:py-28"
          >
            <div className="mx-auto max-w-6xl">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#8ec5ff]">
                Compétences
              </p>
              <h2 className="font-display mb-12 max-w-lg text-3xl font-bold tracking-tight text-white sm:mb-16 sm:text-4xl">
                Une stack moderne.
                <span className="text-slate-500"> Des livrables concrets.</span>
              </h2>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {SKILLS.map((block) => (
                  <div
                    key={block.title}
                    className="rounded-3xl border border-white/[0.07] bg-gradient-to-b from-white/[0.04] to-transparent p-6"
                  >
                    <h3 className="font-display mb-4 text-lg font-bold text-white">{block.title}</h3>
                    <ul className="space-y-2.5">
                      {block.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-400">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#8ec5ff]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Method */}
          <section id="methode" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
            <div className="mx-auto max-w-6xl">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#8ec5ff]">
                Méthode
              </p>
              <h2 className="font-display mb-12 text-3xl font-bold tracking-tight text-white sm:mb-16 sm:text-4xl">
                Simple. Cadré. Efficace.
              </h2>

              <div className="grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
                {STEPS.map((step) => (
                  <div
                    key={step.n}
                    className="bg-[#05070d] p-6 transition-colors hover:bg-[#0b0f18] sm:p-8"
                  >
                    <span className="font-mono text-xs text-[#8ec5ff]">{step.n}</span>
                    <h3 className="font-display mt-3 text-xl font-bold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-500">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact CTA */}
          <section id="contact" className="scroll-mt-24 px-5 pb-24 sm:px-8 sm:pb-32">
            <div className="mx-auto max-w-6xl">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b0f18] px-6 py-14 sm:px-12 sm:py-20">
                <div
                  className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#8ec5ff]/15 blur-3xl"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-[#d4a574]/12 blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative mx-auto max-w-2xl text-center">
                  <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#8ec5ff]">
                    Contact
                  </p>
                  <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                    Un projet en tête&nbsp;?
                  </h2>
                  <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
                    Ouvrez le chat pour décrire votre besoin, activez les notifications, ou
                    écrivez-moi directement.
                  </p>

                  <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <OpenChatButton className="btn-glow inline-flex w-full items-center justify-center rounded-full bg-[#8ec5ff] px-8 py-4 text-sm font-bold text-[#0a0f18] sm:w-auto">
                      Ouvrir le chat
                    </OpenChatButton>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="inline-flex w-full items-center justify-center rounded-full border border-white/15 px-8 py-4 text-sm font-semibold text-white transition-colors hover:border-white/30 sm:w-auto"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/[0.06] px-5 py-8 sm:px-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#8ec5ff] to-[#5ba8f5] text-[10px] font-black text-[#0a0f18]">
                HW
              </span>
              <span className="font-display text-sm font-semibold">HeisenWeb</span>
              <span className="text-xs text-slate-600">© {year}</span>
            </div>
            <p className="text-center text-xs text-slate-600 sm:text-right">
              Conception & développement web full-stack
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}

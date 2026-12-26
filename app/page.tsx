import { OpenChatButton } from "@/components/open-chat-button";
import { DiscoverProject, type ProjectDemo } from "@/components/discover-project";
import Link from "next/link";
import { HashLink } from "@/components/site-nav";
import { BrandWordmark } from "@/components/brand-mark";
import { SiteFooter, SiteHeader } from "@/components/site-frame";
import { FoldCard, FoldMore } from "@/components/phone-fold";
import { Pricing } from "@/components/pricing";

const CONTACT_EMAIL = "contact@heisenweb.fr";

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
  "Paiement en ligne",
  "Leaflet",
  "Push notifications",
  "API REST",
  "Python",
  "Raspberry Pi",
  "IA locale",
];

type Project = {
  tag: string
  name: string
  title: string
  /** L'histoire du projet. N'écrire que ce qui est vrai aujourd'hui. */
  need: string
  answer: string
  change: string
  stack: string[]
  accent: string
  /** Groupes de fonctionnalités exhaustives */
  features: { group: string; items: string[] }[]
  /** Exemples affichés à côté du texte */
  images?: { src: string; width: number; height: number; alt: string; caption: string }[]
  /** Page détaillée du projet */
  page?: string
  /** Démo live optionnelle (site, et admin seulement si un compte de démo existe) */
  demo?: ProjectDemo
}

const PROJECTS: Project[] = [
  {
    tag: "Click & collect automatisé · 24h/24",
    name: "CBD H24",
    title: "Un distributeur automatique piloté depuis un téléphone",
    need: "Vendre jour et nuit, sans vendeur et sans remplacer la machine.",
    answer:
      "J’ai relié un distributeur classique à une application. Le client commande en ligne, se place devant la machine et la fait distribuer d’un geste, sans code à saisir.",
    change:
      "Le stock se met à jour tout seul, une alerte prévient quand il baisse, et le boîtier se redémarre à distance. La chaîne complète fonctionne sur une machine de test ; le paiement en ligne sera branché avant l’ouverture au public.",
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL (Neon)",
      "Python",
      "Raspberry Pi",
      "MDB / Qibixx",
      "PWA",
      "Web Push",
      "Vercel",
    ],
    accent: "#c8f54a",
    page: "/realisations/distributeur-connecte",
    demo: {
      siteUrl: "https://cbd-h24-retrait.vercel.app",
    },
    features: [
      {
        group: "Boutique & commande",
        items: [
          "Contrôle d’âge (+18 ans) avant accès au catalogue",
          "Choix du distributeur, catalogue et stock propres à chaque machine",
          "Fiches produit avec photos et formats",
          "Guide d’aide au choix (goût, format, budget)",
          "Panier, codes promo et tunnel de commande (paiement en mode démo)",
          "Stock réservé 24 h après la commande",
          "Suivi de commande et messagerie avec l’exploitant",
          "Mode application (PWA) installable",
        ],
      },
      {
        group: "Retrait au distributeur",
        items: [
          "Bouton « Je suis devant l’armoire » : pas de code à saisir",
          "Position du téléphone vérifiée par le serveur, non conservée",
          "Distribution pièce par pièce, suivie en direct à l’écran",
          "Une seule session de retrait à la fois par machine",
          "Échec de distribution détecté : la pièce peut être relancée",
          "Signalement « Je n’ai pas reçu cette pièce »",
        ],
      },
      {
        group: "Liaison machine (IoT)",
        items: [
          "Agent Python sur Raspberry Pi, relié au bus MDB de l’automate",
          "Aucun port ouvert : c’est le Pi qui interroge le serveur en HTTPS",
          "Clé secrète propre à chaque machine",
          "Résultats conservés en cas de coupure réseau, puis renvoyés",
          "Commandes bloquées automatiquement si la machine est hors ligne",
          "Redémarrage automatique en cas de blocage (watchdog)",
        ],
      },
      {
        group: "Back-office exploitant",
        items: [
          "Tableau de bord : ventes du jour et du mois, retraits, réclamations",
          "Parc multi-machines : ajout et retrait de distributeurs",
          "Commandes à distance : relancer l’agent, réinitialiser le lecteur, redémarrer",
          "Stock par machine : capacité, seuils, réassort, historique",
          "Alertes push : machine hors ligne, incident, stock bas",
          "Codes promo (% ou €, dates, quota, panier minimum)",
          "Récap des ventes et liste de réassort en export CSV",
          "Équipe à 3 rôles (propriétaire, gérant, réassort) + journal des connexions",
        ],
      },
    ],
  },
  {
    tag: "Logiciel Windows et IA",
    name: "Upscale 4000",
    title: "Une IA qui agrandit photos et vidéos, sans rien envoyer en ligne",
    need: "On m’a demandé une solution gratuite et complète, pour ne plus dépendre des outils en ligne à abonnement.",
    answer:
      "Un logiciel Windows qui fait travailler l’IA directement sur le PC. Une petite photo monte à 4 000 pixels, une vidéo 720p passe en 4K.",
    change:
      "Pas d’abonnement, et les fichiers ne quittent jamais l’ordinateur. Un dossier entier se traite d’un coup, avec une comparaison avant / après pour juger du résultat.",
    stack: ["Python", "Real-ESRGAN", "Vulkan", "ffmpeg", "Tkinter"],
    accent: "#ffa62b",
    images: [
      {
        src: "/images/upscale-4000-avant-apres.webp",
        width: 1600,
        height: 900,
        alt: "Œil de chat, flou à gauche, net à droite après agrandissement ×4",
        caption: "Avant à gauche, après à droite : agrandissement ×4",
      },
      {
        src: "/images/upscale-4000-interface.webp",
        width: 1160,
        height: 720,
        alt: "Interface d’Upscale 4000 avec la comparaison avant / après",
        caption: "L’interface du logiciel",
      },
    ],
    features: [
      {
        group: "Photo",
        items: [
          "Carré 4000×4000 recadré",
          "Carré 4000×4000, photo entière",
          "Proportions d’origine",
          "Modèles photo et dessin",
          "Rendu net ou naturel",
          "Transparence conservée",
        ],
      },
      {
        group: "Vidéo",
        items: ["Sortie 4K ou ×2", "Modèle rapide pour la vidéo réelle", "Son d’origine conservé", "Formats verticaux gérés"],
      },
      { group: "Conversion", items: ["RAW Canon vers PNG 16 bits", "TIF vers JPG"] },
      {
        group: "Confort",
        items: [
          "Comparaison avant / après à 100 %",
          "Traitement d’un dossier entier",
          "Barre de progression et bouton d’arrêt",
          "Traitement 100 % local",
        ],
      },
    ],
  },
  {
    tag: "Commerce local & livraison",
    name: "ApéroMaison",
    title: "La tournée de livraison qui se trace toute seule",
    need: "Livrer à domicile sans passer sa journée à chercher le bon trajet.",
    answer:
      "Le site reconnaît la zone de livraison dès l’adresse saisie. Côté livreur, une carte calcule un ordre de passage optimisé, sur les vraies routes.",
    change:
      "La journée s’organise en un écran : arrêts numérotés, distance, durée, commandes urgentes en couleur. Pendant ce temps, le client suit sa commande en ligne.",
    stack: ["Next.js", "TypeScript", "Leaflet", "OSRM", "Nominatim", "Vercel"],
    accent: "#d4a574",
    demo: {
      siteUrl: "https://apero-iota.vercel.app",
      admin: {
        url: "https://apero-iota.vercel.app/admin",
        user: "admin",
        password: "admin1234.",
      },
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
    name: "MonProducteur33",
    title: "Les fermes de Gironde dans un seul panier",
    need: "Acheter local sans courir d’un site, d’un prix et d’un horaire à l’autre.",
    answer:
      "Une carte des producteurs, un panier commun à plusieurs fermes et un créneau de retrait chez chacun.",
    change:
      "Le producteur garde la main sur son prix net. À la remise, il scanne le QR code du client et la commande s’affiche, sans feuille papier.",
    stack: ["Next.js", "TypeScript", "Leaflet", "QR Code", "PWA", "Vercel"],
    accent: "#7a9a4a",
    demo: {
      siteUrl: "https://la-ferme-chez-vous-33.vercel.app",
      admin: {
        url: "https://la-ferme-chez-vous-33.vercel.app/admin",
        user: "admin@demo.fr",
        password: "demo",
      },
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
          "Paiement en ligne uniquement, à la commande",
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
          "Comptabilité : encaissement par la plateforme, net reversé aux fermes",
          "Liste producteurs, zones, créneaux",
          "Recettes girondines liées aux fermes (« cuisiner local »)",
          "Comptes démo habitant / producteur / admin",
        ],
      },
    ],
  },
  {
    tag: "Vente en ligne, livraison et colis",
    name: "Plateforme multi-boutiques",
    title: "Trois enseignes, un seul moteur",
    need: "Faire vivre trois marques sans tripler le travail.",
    answer:
      "Une plateforme qui change de visage selon l’enseigne : ses couleurs, ses produits, sa façon de livrer.",
    change:
      "Un seul compte pour le client, qui peut se connecter avec son empreinte ou son visage. Un seul tableau de bord pour l’équipe, tournées de livraison comprises.",
    stack: [
      "Next.js",
      "PostgreSQL",
      "Drizzle",
      "Multi-shop",
      "WebAuthn",
      "PWA",
      "Leaflet",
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
          "Livraison propre à chaque boutique : locale ou par colis",
        ],
      },
      {
        group: "Boutique client",
        items: [
          "Connexion par clé personnelle ou biométrie",
          "Catalogue, variantes, stock, badges, médias",
          "Panier, codes promo, fidélité",
          "Commande : livraison à domicile ou colis selon l’enseigne",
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
          "Vérification d’identité à l’inscription si besoin",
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
          "Promos, actualités, colis, avis clients",
          "Notifications broadcast + API WhatsApp",
          "Récap commandes, multi-admins, journal de connexions",
          "Déploiement cloud (Vercel) + base managée",
        ],
      },
    ],
  },
  {
    tag: "Vente en ligne",
    name: "Boutique et gestion",
    title: "Une boutique pensée pour faire revenir ses clients",
    need: "Vendre en ligne et garder le lien, sans jongler entre cinq outils.",
    answer:
      "Commande, messagerie avec photos et messages vocaux, points de fidélité, parrainage : tout se passe dans la même application.",
    change:
      "Le client reçoit les nouvelles de sa commande sur son téléphone. Le commerçant pilote stock, promotions et livraisons depuis un seul espace.",
    stack: ["Next.js", "PostgreSQL", "Drizzle", "WebAuthn", "PWA", "Web Push"],
    accent: "#c8c48a",
    features: [
      {
        group: "Espace client",
        items: [
          "Création de compte simplifiée, sans e-mail obligatoire",
          "Connexion par clé personnelle ou biométrie (Face ID, empreinte)",
          "Reconnexion sur plusieurs appareils avec la même clé",
          "Catalogue produits multi-catégories, stock temps réel, badges (arrivage, promo, rupture…)",
          "Fiches produit : variantes de quantités/prix, médias image & vidéo, notes clients",
          "Panier, codes promo globaux et codes fidélité à usage unique",
          "Commande : livraison à domicile ou Locker Mondial Relay",
          "Créneaux horaires et dates de livraison",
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
        group: "Livraison en locker",
        items: [
          "Numéro de suivi dédié, retrouvable à tout moment",
          "Rappels automatiques de retrait locker (cron)",
          "Confirmation dépôt client / validation réception vendeur",
        ],
      },
      {
        group: "Sécurité & conformité d'accès",
        items: [
          "Vérification d’identité à la première commande",
          "Prise de photo guidée ou import depuis la galerie",
          "Validation ou refus motivé par l’équipe",
          "Récupération de compte (clé perdue) + fusion de dossiers",
          "Rétablissement d'accès admin (lien one-time, obligation de nouveau mdp)",
          "Captcha anti-robot (Turnstile) à la création / login",
          "Protection contre les créations de comptes abusives",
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
          "Récap commandes (recherche, période, points fidélité, détail fil)",
          "Fiches clients complètes (historique, points, vérifications)",
          "Vérifications d'identité, récupérations de compte",
          "News multi-slides, staff / whitelist, multi-admins, profits",
          "Deep-links admin (ouvrir un fil depuis une notif)",
        ],
      },
    ],
  },
]

/** Le trajet d'une commande, affiché à côté du premier projet. */
const CHAIN = [
  { title: "Le téléphone", text: "Le client commande et confirme qu’il est devant la machine." },
  { title: "Le serveur", text: "Il vérifie la commande et le stock." },
  { title: "Le boîtier", text: "Un Raspberry Pi, dans la machine, transmet la demande." },
  { title: "Le distributeur", text: "Il délivre le produit. Le stock se met à jour." },
];

const SKILLS = [
  {
    title: "Développement web",
    icon: "</>",
    items: ["Des pages claires, sur téléphone comme sur ordinateur", "Une identité visuelle qui vous ressemble", "Des textes lisibles et des boutons évidents", "Un site installable comme une application"],
  },
  {
    title: "Applications",
    icon: "▣",
    items: ["Des outils calés sur votre façon de travailler", "Commandes, stock et clients au même endroit", "Notifications sur le téléphone", "Du logiciel relié à une machine, si besoin"],
  },
  {
    title: "Performance",
    icon: "▦",
    items: ["Des images allégées, des pages rapides à ouvrir", "Un espace de gestion simple à prendre en main", "Les tâches répétitives automatisées", "Une base prête à évoluer avec vous"],
  },
  {
    title: "Sécurité",
    icon: "▣",
    items: ["Connexion protégée", "Accès selon le rôle de chacun", "Données de chaque client cloisonnées", "Échanges chiffrés (HTTPS)"],
  },
];

const STEPS = [
  { n: "01", title: "Brief", text: "Objectifs, utilisateurs, contraintes. On clarifie avant d'écrire une ligne de code." },
  { n: "02", title: "Conception", text: "Parcours, écrans clés, stack adaptée. Une base saine pour aller vite ensuite." },
  { n: "03", title: "Build", text: "Itérations courtes, features visibles, tests sur le vrai usage — pas seulement sur la maquette." },
  { n: "04", title: "Mise en ligne", text: "Mise en ligne, vérifications, corrections rapides. Vous repartez avec un outil qui tourne." },
];

/** Partie d’une carte masquée sur téléphone tant que « Voir ce projet » n’est pas touché (voir components/phone-fold). */
const FOLDED = "max-sm:group-data-[open=false]/fold:hidden";

function Story({ story }: { story: { label: string; text: string }[] }) {
  return (
    <dl className="mt-6 space-y-4 first:mt-0 max-sm:mt-4!">
      {story.map((part, i) => (
        <div key={part.label} className={i > 0 ? FOLDED : undefined}>
          <dt className="text-sm font-semibold text-[#e4d7b0]">{part.label}</dt>
          <dd className="mt-0.5 text-base leading-relaxed text-[#c4b896]">{part.text}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.page && !project.demo) return null;
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
      {project.demo && <DiscoverProject projectTitle={project.name} accent={project.accent} demo={project.demo} />}
      {project.page && (
        <Link
          href={project.page}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
          style={{ color: project.accent }}
        >
          Voir comment ça marche <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "HeisenWeb",
            url: "https://www.heisenweb.fr/",
            inLanguage: "fr-FR",
          }),
        }}
      />
      <div className="mesh" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />

      <div className="relative z-10 min-h-screen text-[#e6dcc4]">
        <SiteHeader />

        <main id="top">
          {/* Hero — visuel labo */}
          <section className="relative min-h-[88vh] overflow-hidden px-5 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28">
            <picture>
              <source media="(max-width: 640px)" srcSet="/images/heisenweb-poster-mobile.webp" type="image/webp" />
              <img
                src="/images/heisenweb-poster.webp"
                alt=""
                fetchPriority="high"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_20%] opacity-[0.42]"
              />
            </picture>
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b0c09] via-[#0b0c09]/80 to-[#0b0c09]/35"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0c09] via-transparent to-[#0b0c09]/50"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-6xl">
              <BrandWordmark size="lg" />

              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.42em] text-[#c8c48a] sm:text-xs">
                Web solutions
              </p>
              <p className="mt-2 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#e25c49] sm:text-[11px]">
                <span className="h-px w-8 bg-[#c43c2c]" />
                I am the one who codes
                <span className="h-px w-8 bg-[#c43c2c]" />
              </p>

              <p className="font-script mt-8 max-w-md text-3xl leading-tight text-[#c8c48a] sm:text-4xl">
                Chemistry. Code. Control.
              </p>

              <h1 className="mt-6 max-w-2xl text-balance text-2xl font-semibold leading-snug text-[#f4ead0] sm:text-3xl">
                Applications web et outils sur mesure, à Bordeaux et{" "}
                <span className="whitespace-nowrap">partout en France</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#c4b896] sm:text-lg">
                Une boutique en ligne qui trace ses tournées de livraison. Un distributeur piloté depuis un
                téléphone. Une IA qui travaille sur votre PC, sans abonnement. Quand l’outil qu’il vous faut
                n’existe pas, je le fabrique.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
                <HashLink
                  href="#travail"
                  className="btn-glow rounded-sm bg-[#c43c2c] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#fff6e0]! transition-transform hover:scale-[1.02]"
                >
                  Voir les réalisations
                </HashLink>
                <HashLink
                  href="#tarifs"
                  className="rounded-sm border border-[#e4d7b0]/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#e6dcc4]! sm:hidden"
                >
                  Voir les tarifs
                </HashLink>
                <OpenChatButton className="rounded-sm border border-[#e4d7b0]/25 bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#e6dcc4] transition-colors hover:border-[#e4d7b0]/50 max-sm:hidden">
                  Me contacter
                </OpenChatButton>
              </div>

              <div className="mt-16 grid max-w-3xl grid-cols-2 gap-px border border-[#e4d7b0]/15 bg-[#e4d7b0]/15 sm:grid-cols-4">
                {SKILLS.map((s) => (
                  <div key={s.title} className="bg-[#0b0c09]/80 px-3 py-4 text-center sm:px-4">
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#c8c48a]">
                      {s.title}
                    </p>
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
                    className="shrink-0 font-mono text-xs uppercase tracking-[0.2em] text-slate-400"
                  >
                    <span className="mr-10 text-[#c8c48a]/65">✦</span>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* About */}
          <section className="px-5 py-12 sm:px-8 sm:py-28">
            <div className="mx-auto grid max-w-6xl gap-6 sm:gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#c8c48a]">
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
                  Je suis développeur full-stack. On m&apos;appelle quand un projet a besoin
                  d&apos;être conçu, construit et mis en ligne sans multiplier les prestataires —
                  design d&apos;interface, logique métier, admin, déploiement. Basé en Gironde, je
                  travaille à distance, partout en France. Pour un projet lié à une machine, comme un
                  distributeur, je me déplace à Bordeaux et en Nouvelle-Aquitaine.
                </p>
                <p className="max-sm:hidden">
                  Mon terrain : des produits qui doivent vraiment tourner au quotidien (commandes,
                  clients, staff, paiements). Pas de slides creux : du code, des écrans, et un outil
                  que vous pouvez montrer à vos utilisateurs.
                </p>
                <p className="text-slate-300">
                  Vous avez une idée, ou un problème que personne n&apos;a su régler&nbsp;?
                  Racontez-moi, je vous dis franchement ce qui est faisable.
                </p>
              </div>
            </div>
          </section>

          {/* Work */}
          <section id="travail" className="scroll-mt-24 px-5 pb-12 pt-4 sm:px-8 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#c8c48a]">
                Réalisations
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ce que je construis
              </h2>

              <div className="mt-6 flex flex-col gap-4 sm:mt-10 sm:gap-5">
                {(() => {
                  const cards = PROJECTS.map((p, i) => {
                  const featured = i === 0
                  const wide = featured || Boolean(p.images)
                  const total = p.features.reduce((n, g) => n + g.items.length, 0)
                  const story = [
                    { label: "Le besoin", text: p.need },
                    { label: "La réponse", text: p.answer },
                    { label: "Ce que ça change", text: p.change },
                  ]
                  return (
                    <FoldCard
                      key={p.name}
                      name={p.name}
                      className="card-shine rounded-sm border border-[#e4d7b0]/20 bg-[#0b0c09] p-5 sm:px-8 sm:py-9"
                    >
                      <div className={wide ? "grid sm:gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14" : "grid sm:gap-6 lg:grid-cols-[1fr_1.35fr] lg:gap-14"}>
                        <header>
                          <p className="text-sm font-semibold" style={{ color: p.accent }}>
                            {p.name}
                          </p>
                          <h3
                            className={`mt-2 text-balance font-display font-bold leading-tight tracking-tight text-white ${
                              wide ? "text-2xl sm:text-4xl" : "text-2xl sm:text-[1.75rem]"
                            }`}
                          >
                            {p.title}
                          </h3>
                          {!wide && <p className="mt-3 text-sm text-[#b0a687] max-sm:hidden">{p.tag}</p>}
                          {wide && <Story story={story} />}
                          {wide && <div className={FOLDED}><ProjectLinks project={p} /></div>}
                        </header>

                        {featured ? (
                          <ol className={`self-center border-l-2 border-[#c8f54a]/40 pl-6 max-sm:mt-8 ${FOLDED}`} aria-label="Le trajet d’une commande">
                            {CHAIN.map((step, n) => (
                              <li key={step.title} className="relative py-3.5">
                                <span
                                  aria-hidden="true"
                                  className="absolute -left-[2.35rem] top-4 flex h-6 w-6 items-center justify-center rounded-full bg-[#c8f54a] text-xs font-bold text-[#0b0c09]"
                                >
                                  {n + 1}
                                </span>
                                <p className="font-semibold text-[#f4ead0]">{step.title}</p>
                                <p className="mt-0.5 text-sm leading-relaxed text-[#b0a687]">{step.text}</p>
                              </li>
                            ))}
                          </ol>
                        ) : p.images ? (
                          <div className={`space-y-6 self-center max-sm:mt-8 ${FOLDED}`}>
                            {p.images.map((image) => (
                              <figure key={image.src}>
                                <a href={image.src} target="_blank" rel="noopener noreferrer" className="block border border-[#e4d7b0]/20 transition-colors hover:border-[#e4d7b0]/60">
                                  <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" className="block h-auto w-full" />
                                </a>
                                <figcaption className="mt-2 text-sm text-[#b0a687]">{image.caption}</figcaption>
                              </figure>
                            ))}
                          </div>
                        ) : (
                          <div>
                            <Story story={story} />
                            <div className={FOLDED}><ProjectLinks project={p} /></div>
                          </div>
                        )}
                      </div>

                      <details className={`group mt-6 border-t border-[#e4d7b0]/12 ${FOLDED}`}>
                        <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 pt-3 text-sm text-[#b0a687] hover:text-white [&::-webkit-details-marker]:hidden">
                          <span aria-hidden="true" className="transition-transform group-open:rotate-90">
                            ›
                          </span>
                          Le détail technique : {total} fonctionnalités
                        </summary>
                        <p className="mt-2 text-sm text-[#b0a687]">{p.stack.join(" · ")}</p>
                        <div className="mt-5 columns-1 gap-x-8 sm:columns-2 lg:columns-3">
                          {p.features.map((block) => (
                            <div key={block.group} className="mb-6 break-inside-avoid">
                              <h4 className="mb-1.5 text-sm font-semibold" style={{ color: p.accent }}>
                                {block.group}
                              </h4>
                              <ul className="space-y-1 text-sm leading-snug text-[#c4b896]">
                                {block.items.map((item) => (
                                  <li key={item} className="flex gap-2">
                                    <span
                                      className="mt-[0.5em] h-1 w-1 shrink-0 rounded-full"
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
                      </details>
                    </FoldCard>
                  )
                  })
                  return (
                    <>
                      {cards.slice(0, 3)}
                      <FoldMore label={`Voir les ${cards.length - 3} autres réalisations`} className="flex flex-col gap-4 sm:gap-5">
                        {cards.slice(3)}
                      </FoldMore>
                    </>
                  )
                })()}
              </div>
            </div>
          </section>

          <Pricing />

          {/* Skills */}
          <section
            id="competences"
            className="scroll-mt-24 border-t border-white/[0.06] px-5 py-12 sm:px-8 sm:py-28"
          >
            <div className="mx-auto max-w-6xl">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#c8c48a]">
                Compétences
              </p>
              <h2 className="font-display mb-6 max-w-lg text-3xl font-bold tracking-tight text-white sm:mb-16 sm:text-4xl">
                Une stack moderne.
                <span className="text-slate-500"> Des livrables concrets.</span>
              </h2>

              <FoldMore label="Voir mes compétences en détail" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {SKILLS.map((block) => (
                  <div
                    key={block.title}
                    className="rounded-sm border border-[#e4d7b0]/12 bg-[#12140f] p-6"
                  >
                    <p className="mb-1 font-mono text-[10px] text-[#c8c48a]">{block.icon}</p>
                    <h3 className="font-display mb-4 text-lg font-bold uppercase tracking-wide text-[#e4d7b0]">
                      {block.title}
                    </h3>
                    <ul className="space-y-2.5">
                      {block.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-400">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#c8c48a]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </FoldMore>
            </div>
          </section>

          {/* Method */}
          <section id="methode" className="scroll-mt-24 px-5 py-12 sm:px-8 sm:py-28">
            <div className="mx-auto max-w-6xl">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#c8c48a]">
                Méthode
              </p>
              <h2 className="font-display mb-6 text-3xl font-bold tracking-tight text-white sm:mb-16 sm:text-4xl">
                Simple. Cadré. Efficace.
              </h2>

              <div className="grid gap-px overflow-hidden rounded-sm border border-[#e4d7b0]/15 bg-[#e4d7b0]/15 sm:grid-cols-2 lg:grid-cols-4">
                {STEPS.map((step) => (
                  <div
                    key={step.n}
                    className="bg-[#0b0c09] p-5 transition-colors hover:bg-[#12140f] sm:p-8"
                  >
                    <span className="font-mono text-xs text-[#e25c49]">{step.n}</span>
                    <h3 className="font-display mt-3 text-xl font-bold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact CTA */}
          <section id="contact" className="scroll-mt-24 px-5 pb-16 sm:px-8 sm:pb-32">
            <div className="mx-auto max-w-6xl">
              <div className="relative overflow-hidden rounded-sm border border-[#e4d7b0]/15 bg-[#12140f] px-6 py-14 sm:px-12 sm:py-20">
                <div
                  className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#9aaa62]/15 blur-3xl"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-[#d4a574]/12 blur-3xl"
                  aria-hidden="true"
                />

                <div className="relative mx-auto max-w-2xl text-center">
                  <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#c8c48a]">
                    Contact
                  </p>
                  <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                    Un projet en tête&nbsp;?
                  </h2>
                  <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
                    Décrivez votre besoin en deux minutes avec le formulaire, ou écrivez-moi
                    directement.
                  </p>

                  <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <OpenChatButton className="btn-glow inline-flex w-full items-center justify-center rounded-sm bg-[#c43c2c] px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#fff6e0] sm:w-auto">
                      Écrire un message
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

        <SiteFooter />
      </div>
    </>
  );
}

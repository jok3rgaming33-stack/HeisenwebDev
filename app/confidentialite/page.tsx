import type { Metadata } from "next";
import { EspaceShell } from "@/components/espace/shell";

export const metadata: Metadata = {
  title: "Confidentialité | HeisenWeb",
  description: "Les données recueillies par le site HeisenWeb, leur usage, leur durée de conservation et vos droits.",
  alternates: { canonical: "/confidentialite" },
};

const h2 = "font-display text-2xl font-bold tracking-tight text-white";
const p = "mt-3 max-w-2xl text-base leading-relaxed text-[#c4b896]";
const mail = (
  <a href="mailto:contact@heisenweb.fr" className="text-[#e4d7b0] underline underline-offset-4 hover:text-white">
    contact@heisenweb.fr
  </a>
);

export default function ConfidentialitePage() {
  return (
    <EspaceShell>
      <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">Confidentialité</h1>
      <p className={`${p} text-lg`}>
        Vos données servent à vous répondre et à mener votre projet. Elles ne sont ni vendues, ni utilisées pour de la publicité.
      </p>

      <div className="mt-12 space-y-11">
        <section>
          <h2 className={h2}>Qui est responsable</h2>
          <p className={p}>Jérémie Dardy, pour HeisenWeb. Pour toute question sur vos données, écrivez à {mail}.</p>
        </section>

        <section>
          <h2 className={h2}>Le formulaire de contact</h2>
          <p className={p}>
            Je reçois par e-mail votre nom si vous l’indiquez, votre adresse, votre message et les options choisies. J’en ai besoin pour répondre à votre demande et préparer un devis. Ces messages sont gardés 12 mois après notre dernier échange, ou plus longtemps si vous devenez client et que la loi l’exige, par exemple pour les factures.
          </p>
        </section>

        <section>
          <h2 className={h2}>L’espace client</h2>
          <p className={p}>
            Il contient votre adresse e-mail, vos fichiers, vos textes, vos commentaires et la date de vos validations. Ces données sont nécessaires pour réaliser le projet que vous m’avez confié. Seuls vous, les personnes que vous m’avez désignées et moi y avons accès. L’espace est supprimé au plus tard 12 mois après la fin du projet, ou plus tôt si vous le demandez.
          </p>
          <p className={p}>
            À la connexion, votre adresse IP est enregistrée pour bloquer les tentatives abusives, puis effacée automatiquement lors des connexions des jours suivants. Un seul cookie est déposé : il vous garde connecté 30 jours et disparaît quand vous vous déconnectez.
          </p>
        </section>

        <section>
          <h2 className={h2}>Les copies de sauvegarde</h2>
          <p className={p}>
            Pour pouvoir remettre l’espace client en état après un incident, j’en garde des copies chiffrées, que je suis seul à pouvoir ouvrir. Elles sont supprimées au bout de 3 mois. Une donnée effacée de l’espace client disparaît donc aussi des copies dans ce délai.
          </p>
        </section>

        <section>
          <h2 className={h2}>La démonstration</h2>
          <p className={p}>Les fichiers et les textes que vous y essayez restent sur votre appareil. Rien n’est envoyé.</p>
        </section>

        <section>
          <h2 className={h2}>Les prestataires techniques</h2>
          <ul className={`${p} list-disc space-y-2 pl-5 marker:text-[#c43c2c]`}>
            <li>Vercel, pour l’hébergement du site.</li>
            <li>Neon, pour la base de données et les fichiers de l’espace client.</li>
            <li>OVHcloud, pour les e-mails et le nom de domaine.</li>
          </ul>
          <p className={p}>
            Vercel et Neon sont des sociétés américaines. Des données peuvent donc être traitées hors de l’Union européenne, dans le cadre des garanties prévues par leurs contrats.
          </p>
        </section>

        <section>
          <h2 className={h2}>Vos droits</h2>
          <p className={p}>
            Vous pouvez demander à consulter, corriger, récupérer ou effacer vos données, en limiter l’usage ou vous y opposer. Écrivez à {mail}, je réponds sous un mois. Si la réponse ne vous convient pas, vous pouvez saisir la{" "}
            <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener noreferrer" className="text-[#e4d7b0] underline underline-offset-4 hover:text-white">
              CNIL
            </a>
            .
          </p>
        </section>
      </div>
      <p className="mt-12 text-sm text-[#b0a687]">Dernière mise à jour : 24 décembre 2026</p>
    </EspaceShell>
  );
}

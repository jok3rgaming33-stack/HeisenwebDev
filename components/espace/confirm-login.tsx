"use client";

import { login } from "@/app/espace-client/actions";
import { ActionButton } from "@/components/espace/action-form";
import { primary } from "@/components/project-parts";

/** La connexion attend un clic : un antivirus qui visite le lien de l'e-mail ne le consomme donc pas. */
export function ConfirmLogin() {
  return (
    <div className="mt-8">
      <ActionButton action={() => login(window.location.hash.slice(1))} className={primary}>
        Ouvrir mon espace
      </ActionButton>
    </div>
  );
}

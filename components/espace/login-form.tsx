"use client";

import { requestLink } from "@/app/espace-client/actions";
import { ActionForm } from "@/components/espace/action-form";
import { field, primary } from "@/components/project-parts";

export function LoginForm() {
  return (
    <ActionForm action={requestLink} className="mt-8 max-w-md">
      <label htmlFor="connexion-email" className="text-sm font-semibold text-[#f4ead0]">
        Votre e-mail
      </label>
      <input id="connexion-email" name="email" type="email" required autoComplete="email" maxLength={160} className={`${field} mt-2 min-h-12`} />
      <button type="submit" className={`${primary} mt-4 w-full sm:w-auto`}>
        Recevoir mon lien
      </button>
    </ActionForm>
  );
}

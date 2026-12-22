import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/espace/login-form";
import { EspaceShell } from "@/components/espace/shell";
import { getSession } from "@/lib/espace/auth";
import { espaceReady } from "@/lib/espace/db";

export const metadata: Metadata = {
  title: "Espace client | HeisenWeb",
  description: "Suivez votre projet, validez les étapes et déposez vos fichiers.",
  alternates: { canonical: "/espace-client" },
  robots: { index: false },
};
export const dynamic = "force-dynamic";

export default async function EspaceClientPage() {
  const session = await getSession();
  if (session) redirect(session.admin ? "/espace-client/admin" : "/espace-client/projets");
  return (
    <EspaceShell>
      <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">Votre espace projet</h1>
      {espaceReady() ? (
        <>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#c4b896]">
            Indiquez l’adresse e-mail que vous m’avez donnée. Vous recevez un lien de connexion, sans mot de passe.
          </p>
          <LoginForm />
        </>
      ) : (
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#c4b896]">L’espace client ouvre bientôt.</p>
      )}
      <p className="mt-12 text-sm text-[#b0a687]">
        Pas encore client ?{" "}
        <Link href="/espace-client/demonstration" className="text-[#c8c48a] underline underline-offset-4 hover:text-white">
          Essayez la démonstration
        </Link>
      </p>
    </EspaceShell>
  );
}

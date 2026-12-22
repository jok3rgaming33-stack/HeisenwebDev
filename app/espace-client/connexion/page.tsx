import type { Metadata } from "next";
import Link from "next/link";
import { ConfirmLogin } from "@/components/espace/confirm-login";
import { EspaceShell } from "@/components/espace/shell";

export const metadata: Metadata = { title: "Connexion | HeisenWeb", robots: { index: false }, referrer: "no-referrer" };

export default function ConnexionPage() {
  return (
    <EspaceShell>
      <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">Votre espace vous attend</h1>
      <ConfirmLogin />
      <p className="mt-10 text-sm text-[#b0a687]">
        Le lien ne marche plus ?{" "}
        <Link href="/espace-client" className="text-[#c8c48a] underline underline-offset-4 hover:text-white">
          Recevoir un nouveau lien
        </Link>
      </p>
    </EspaceShell>
  );
}

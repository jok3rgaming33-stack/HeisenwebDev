import type { ReactNode } from "react";
import { logout } from "@/app/espace-client/actions";
import { SiteFooter, SiteHeader } from "@/components/site-frame";
import type { Session } from "@/lib/espace/auth";

/** Cadre commun aux pages de l'espace client. */
export function EspaceShell({ session, children }: { session?: Session; children: ReactNode }) {
  return (
    <>
      <div className="mesh" aria-hidden="true" />
      <div className="relative z-10 flex min-h-screen flex-col text-[#e6dcc4]">
        <SiteHeader />
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-24 pt-24 sm:px-8 sm:pt-28">
          {session && (
            <div className="mb-8 flex flex-wrap items-center justify-between gap-x-6 text-sm text-[#b0a687]">
              <p className="break-all">{session.email}</p>
              <form action={logout}>
                <button type="submit" className="min-h-11 text-[#c8c48a] underline underline-offset-4 hover:text-white">
                  Se déconnecter
                </button>
              </form>
            </div>
          )}
          {children}
        </main>
        <SiteFooter />
      </div>
    </>
  );
}

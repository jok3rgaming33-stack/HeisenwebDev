"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode, type MouseEvent } from "react";

const NAV = [
  { href: "#travail", label: "Réalisations" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#competences", label: "Compétences" },
  { href: "#methode", label: "Méthode" },
  { href: "#contact", label: "Contact" },
] as const;

/** Défile vers la section si elle est sur la page. Sinon, renvoie false : le lien ouvre l’accueil. */
function scrollToId(hash: string) {
  const id = hash.startsWith("#") ? hash.slice(1) : hash;
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", `#${id}`);
  return true;
}

export function HashLink({
  href,
  className,
  children,
  onNavigate,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
}) {
  return (
    <a
      href={`/${href}`}
      className={className}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onNavigate?.();
        if (scrollToId(href)) e.preventDefault();
      }}
    >
      {children}
    </a>
  );
}

export function SiteNav() {
  return (
    <nav
      className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex"
      aria-label="Navigation principale"
    >
      {NAV.map((item) => (
        <HashLink
          key={item.href}
          href={item.href}
          className="text-[13px] font-medium uppercase tracking-[0.14em] text-[#9a9178] transition-colors hover:text-[#e4d7b0]"
        >
          {item.label}
        </HashLink>
      ))}
    </nav>
  );
}

/** Menu mobile : bouton ☰ et panneau sous l’en-tête (masqué à partir de 1024 px). */
export function MobileMenu({ installLabel, onInstall }: { installLabel: string; onInstall: () => void }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#e4d7b0]/20 text-[#e4d7b0]"
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {open && (
        <div className="fixed inset-x-0 bottom-0 top-16 sm:top-[4.25rem]">
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full cursor-default bg-black/60"
            onClick={() => setOpen(false)}
          />
          <nav
            id="menu-mobile"
            aria-label="Navigation principale"
            className="relative border-b border-[#e4d7b0]/15 bg-[#0b0c09] px-5 pb-5 pt-1 shadow-2xl sm:px-8"
          >
            {NAV.map((item) => (
              <HashLink
                key={item.href}
                href={item.href}
                onNavigate={() => setOpen(false)}
                className="block border-b border-[#e4d7b0]/10 py-4 text-base font-medium text-[#e6dcc4]"
              >
                {item.label}
              </HashLink>
            ))}
            <Link
              href="/espace-client"
              onClick={() => setOpen(false)}
              className="block border-b border-[#e4d7b0]/10 py-4 text-base font-medium text-[#e4d7b0]"
            >
              Espace client
            </Link>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onInstall();
              }}
              className="mt-4 min-h-11 text-sm font-semibold text-[#c8c48a]"
            >
              {installLabel}
            </button>
          </nav>
        </div>
      )}
    </div>
  );
}

export function LogoLink({ children }: { children: ReactNode }) {
  return (
    <HashLink href="#top" className="flex shrink-0 items-center gap-2.5">
      {children}
    </HashLink>
  );
}

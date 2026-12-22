import { BrandWordmark, PeriodicH } from "@/components/brand-mark";
import { LogoLink, SiteNav } from "@/components/site-nav";

export function SiteHeader() {
  return (
    <header className="site-nav fixed inset-x-0 top-0 z-50 border-b border-[#e4d7b0]/10 bg-[#0b0c09]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:h-[4.25rem] sm:px-8">
        <LogoLink>
          <BrandWordmark size="sm" />
        </LogoLink>

        <SiteNav />

        <div className="w-[9.5rem] shrink-0 sm:w-[13.5rem]" aria-hidden="true" />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <PeriodicH size="sm" />
          <span className="sr-only">HeisenWeb</span>
          <span aria-hidden="true" className="font-display text-sm font-semibold uppercase tracking-[0.08em] text-[#e4d7b0]">
            eisenweb
          </span>
          <span className="text-xs text-[#6e6854]">© {new Date().getFullYear()}</span>
        </div>
        <p className="text-center text-xs text-slate-600 sm:text-right">
          Applications web sur mesure · Bordeaux et Nouvelle-Aquitaine
        </p>
      </div>
    </footer>
  );
}

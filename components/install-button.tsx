"use client";

/** Propose d'installer le site en application (événement écouté par SiteInteractive). */
export function InstallButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("heisenweb:install"))}>
      Installer l’application
    </button>
  );
}

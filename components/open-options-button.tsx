"use client";

/** Ouvre la fenêtre des options (événement écouté par SiteInteractive). */
export function OpenOptionsButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={className}
      onClick={() => window.dispatchEvent(new Event("heisenweb:open-options"))}
    >
      {children}
    </button>
  );
}

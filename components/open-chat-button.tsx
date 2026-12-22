"use client";

/** Ouvre le formulaire de contact (événement écouté par SiteInteractive), avec une offre (identifiant de lib/tarifs) si précisée. */
export function OpenChatButton({
  children,
  className,
  offer,
}: {
  children: React.ReactNode;
  className?: string;
  offer?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent("heisenweb:open-chat", { detail: { offer } }))}
    >
      {children}
    </button>
  );
}

"use client";

/** Ouvre le formulaire de contact (événement écouté par SiteInteractive), avec une offre ou une option (identifiants de lib/tarifs) si précisée. */
export function OpenChatButton({
  children,
  className,
  offer,
  option,
}: {
  children: React.ReactNode;
  className?: string;
  offer?: string;
  option?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent("heisenweb:open-chat", { detail: { offer, option } }))}
    >
      {children}
    </button>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { ContactForm } from "@/components/contact-form";

const CONTACT_EMAIL = "contact@heisenweb.fr";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function SiteInteractive({ children }: { children: React.ReactNode }) {
  const [chatOpen, setChatOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [installHint, setInstallHint] = useState<string | null>(null);
  // Register SW + install prompt + display mode
  useEffect(() => {
    if (typeof window === "undefined") return;

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      // iOS Safari
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    setInstalled(standalone);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const onBip = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onBip);
    window.addEventListener("appinstalled", () => {
      setInstalled(true);
      setInstallPrompt(null);
      setInstallHint(null);
    });

    return () => {
      window.removeEventListener("beforeinstallprompt", onBip);
    };
  }, []);

  const openChat = useCallback(() => setChatOpen(true), []);
  const closeChat = useCallback(() => setChatOpen(false), []);

  // Expose openChat via custom event so server page links can open modal
  useEffect(() => {
    const onOpen = () => openChat();
    window.addEventListener("heisenweb:open-chat", onOpen);
    return () => window.removeEventListener("heisenweb:open-chat", onOpen);
  }, [openChat]);

  const handleInstall = async () => {
    setInstallHint(null);
    if (installed) {
      setInstallHint("Déjà en mode application sur cet appareil.");
      return;
    }
    if (installPrompt) {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setInstalled(true);
        setInstallPrompt(null);
      }
      return;
    }

    // Fallback instructions
    const ua = navigator.userAgent;
    const isIOS = /iPad|iPhone|iPod/.test(ua);
    const isAndroid = /Android/i.test(ua);
    if (isIOS) {
      setInstallHint(
        "Sur iPhone / iPad : Safari → bouton Partager → « Sur l’écran d’accueil ».",
      );
    } else if (isAndroid) {
      setInstallHint(
        "Sur Android : menu ⋮ du navigateur → « Installer l’application » ou « Ajouter à l’écran d’accueil ».",
      );
    } else {
      setInstallHint(
        "Sur ordinateur : icône d’installation dans la barre d’adresse (Chrome / Edge), ou menu → Installer HeisenWeb.",
      );
    }
  };

  return (
    <>
      {/* Clone children is not needed — we inject nav actions via portal-like fixed UI */}
      {children}

      {/* Floating nav actions — pointer-events only on the right cluster so center nav links stay clickable */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-16 sm:h-[4.25rem]">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-end px-5 sm:px-8">
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => void handleInstall()}
              className="hidden items-center gap-1.5 rounded-full border border-white/12 bg-[#12140f]/90 px-3 py-1.5 text-[11px] font-semibold text-slate-200 backdrop-blur-md transition-colors hover:border-[#c43c2c]/40 hover:text-white sm:inline-flex"
              title="Installer en application"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {installed ? "Mode appli" : "Installer l’app"}
            </button>
            <button
              type="button"
              onClick={() => void handleInstall()}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#12140f]/90 text-slate-200 backdrop-blur-md hover:border-[#c43c2c]/40 sm:hidden"
              aria-label="Installer en application"
              title="Installer en application"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={openChat}
              className="btn-glow rounded-full bg-[#c43c2c] px-4 py-2 text-[12px] font-bold tracking-wide text-[#f4ead0] transition-transform hover:scale-[1.02] sm:px-5 sm:text-[13px]"
            >
              Discutons
            </button>
          </div>
        </div>
      </div>

      {installHint && (
        <div className="fixed bottom-4 left-1/2 z-[70] w-[min(92vw,28rem)] -translate-x-1/2 rounded-2xl border border-[#c43c2c]/25 bg-[#12140f] px-4 py-3 text-center text-xs text-slate-300 shadow-2xl">
          {installHint}
          <button
            type="button"
            className="mt-2 block w-full text-[11px] font-semibold text-[#c43c2c]"
            onClick={() => setInstallHint(null)}
          >
            Fermer
          </button>
        </div>
      )}

      {chatOpen && <ContactForm email={CONTACT_EMAIL} onClose={closeChat} />}
    </>
  );
}

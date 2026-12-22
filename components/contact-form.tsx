"use client";

import { useEffect, useState, type FormEvent } from "react";
import { euros, summarize, type Selection } from "@/lib/tarifs";

type Status = "idle" | "sending" | "sent";

const field =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-base text-white outline-none placeholder:text-slate-500 focus:border-[#c43c2c]/60 sm:text-sm";
const label = "mb-1.5 block text-xs font-semibold text-slate-300";

/** Formulaire de contact en fenêtre : envoi direct par /api/contact. */
export function ContactForm({
  email: contactEmail,
  offer,
  selection,
  onClose,
}: {
  email: string;
  offer: string | null;
  selection: Selection | null;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const quote = selection ? summarize(selection) : null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website, offer: offer ?? "", selection }),
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (response.ok && result?.ok) {
        setStatus("sent");
        return;
      }
      setError(result?.error ?? "L'envoi a échoué.");
    } catch {
      setError("Connexion impossible. Vérifiez votre réseau.");
    }
    setStatus("idle");
  };

  return (
    <div
      className="chat-backdrop fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-title"
    >
      <div className="chat-panel flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#12140f] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span
              className="flex h-10 w-10 items-center justify-center border border-[#e4d7b0] font-serif text-lg font-bold text-[#e4d7b0]"
              aria-hidden="true"
            >
              H
            </span>
            <div>
              <h2 id="contact-title" className="font-display text-sm font-bold uppercase tracking-wide text-[#e4d7b0]">
                Parlons de votre projet
              </h2>
              <p className="text-[11px] text-slate-400">Réponse par e-mail sous 24–48 h</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-slate-400 hover:bg-white/5 hover:text-white"
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>

        {status === "sent" ? (
          <div className="px-5 py-10 text-center" role="status">
            <p className="font-display text-xl font-bold text-white">Message envoyé</p>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              Merci. Je vous réponds à <span className="break-all text-slate-200">{email.trim()}</span> sous 24 à 48 h.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-sm border border-[#e4d7b0]/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#e6dcc4] hover:border-[#e4d7b0]/50"
            >
              Fermer
            </button>
          </div>
        ) : (
          <form onSubmit={(e) => void submit(e)} className="space-y-4 overflow-y-auto px-5 py-5">
            {offer && (
              <p className="border border-[#e4d7b0]/20 bg-[#0b0c09] px-3 py-2.5 text-sm text-[#c4b896]">
                Devis pour : <strong className="font-semibold text-[#f4ead0]">{offer}</strong>
              </p>
            )}
            {quote && (
              <div className="border border-[#e4d7b0]/20 bg-[#0b0c09] px-3 py-2.5 text-sm text-[#c4b896]">
                <p className="font-semibold text-[#f4ead0]">Votre sélection</p>
                <ul className="mt-1.5 space-y-1">
                  {quote.offer && (
                    <li className="flex justify-between gap-4">
                      <span>{quote.offer.name}</span>
                      <span className="shrink-0">{euros(quote.offer.price)}</span>
                    </li>
                  )}
                  {quote.lines.map((line) => (
                    <li key={line.id} className="flex justify-between gap-4">
                      <span>
                        {line.name}
                        {line.quantity > 1 && ` × ${line.quantity}`}
                      </span>
                      <span className="shrink-0">{line.price === null ? "sur étude" : euros(line.price)}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 flex justify-between gap-4 border-t border-[#e4d7b0]/15 pt-2 font-semibold text-[#f4ead0]">
                  <span>Total estimé</span>
                  <span className="shrink-0">{euros(quote.total)}</span>
                </p>
              </div>
            )}
            <div>
              <label htmlFor="contact-name" className={label}>
                Nom <span className="font-normal text-slate-500">(facultatif)</span>
              </label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                maxLength={80}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={field}
              />
            </div>
            <div>
              <label htmlFor="contact-email" className={label}>
                Votre e-mail
              </label>
              <input
                id="contact-email"
                type="email"
                required
                autoComplete="email"
                maxLength={160}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={field}
              />
            </div>
            <div>
              <label htmlFor="contact-message" className={label}>
                Votre projet
              </label>
              <textarea
                id="contact-message"
                required
                minLength={10}
                maxLength={4000}
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Objectif, délai, budget approximatif si vous le souhaitez"
                className={`${field} resize-y`}
              />
            </div>
            {/* Champ piège pour les robots, invisible pour les visiteurs */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label>
                Ne pas remplir
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </label>
            </div>

            {error && (
              <p role="alert" className="rounded-xl border border-[#c43c2c]/40 bg-[#c43c2c]/10 px-3 py-2.5 text-xs leading-relaxed text-[#f4ead0]">
                {error} Vous pouvez aussi écrire à{" "}
                <a href={`mailto:${contactEmail}`} className="font-semibold underline underline-offset-2">
                  {contactEmail}
                </a>
                .
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-sm bg-[#c43c2c] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#f4ead0] disabled:opacity-50"
            >
              {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
            </button>
            <p className="text-center text-[11px] leading-relaxed text-slate-500">
              Vos informations servent uniquement à vous répondre.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

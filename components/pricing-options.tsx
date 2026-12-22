"use client";

import { useRef, useState } from "react";
import { euros, MAX_QUANTITY, OFFERS, OPTION_GROUPS, summarize, type Selection } from "@/lib/tarifs";

const stepper =
  "flex h-11 w-11 items-center justify-center text-lg text-[#e4d7b0] transition-colors hover:bg-white/5 disabled:opacity-30";

export function PricingOptions({ className }: { className: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selection, setSelection] = useState<Selection>({ offer: null, options: {} });
  const summary = summarize(selection);
  const count = summary.lines.length;
  const empty = !summary.offer && count === 0;

  const setQuantity = (id: string, quantity: number) =>
    setSelection((current) => {
      const options = { ...current.options };
      if (quantity > 0) options[id] = Math.min(quantity, MAX_QUANTITY);
      else delete options[id];
      return { ...current, options };
    });

  const open = () => {
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
  };
  const close = () => dialog.current?.close();
  const askQuote = () => {
    close();
    window.dispatchEvent(
      new CustomEvent("heisenweb:open-chat", { detail: empty ? {} : { selection } }),
    );
  };

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={open} className={className}>
        Plus d’options
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="options-title"
        onClose={() => {
          document.body.style.overflow = "";
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-4xl overflow-hidden rounded-sm border border-[#e4d7b0]/20 bg-[#0b0c09] p-0 text-left text-[#d6cba9] backdrop:bg-black/80"
      >
        <div className="flex max-h-[92dvh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-[#e4d7b0]/15 px-5 py-4 sm:px-8">
            <div>
              <h3 id="options-title" className="font-display text-2xl font-bold text-white">
                Options
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#b0a687]">
                Cochez ce qui vous intéresse : le total s’affiche en bas.
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Fermer"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#e4d7b0]/20 text-[#d6cba9] transition-colors hover:border-[#c43c2c] hover:text-white"
            >
              ✕
            </button>
          </div>

          <div tabIndex={0} role="region" aria-labelledby="options-title" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8">
            <fieldset>
              <legend className="text-base font-semibold text-white">Votre offre de départ</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {OFFERS.map((offer) => (
                  <label
                    key={offer.id}
                    className="flex min-h-11 cursor-pointer items-center gap-3 rounded-sm border border-[#e4d7b0]/20 px-3 py-2.5 transition-colors hover:border-[#e4d7b0]/45 has-checked:border-[#c43c2c] has-checked:bg-[#c43c2c]/10"
                  >
                    <input
                      type="radio"
                      name="offre"
                      checked={selection.offer === offer.id}
                      onChange={() => setSelection((current) => ({ ...current, offer: offer.id }))}
                      className="h-5 w-5 shrink-0 accent-[#c43c2c]"
                    />
                    <span className="text-sm">
                      <span className="block font-semibold text-[#e4d7b0]">{offer.name}</span>
                      <span className="text-[#b0a687]">à partir de {euros(offer.price)}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-9 grid gap-x-12 gap-y-9 md:grid-cols-2">
              {OPTION_GROUPS.map((group) => (
                <fieldset key={group.name} className="min-w-0">
                  <legend className="text-base font-semibold text-white">{group.name}</legend>
                  <ul className="mt-2 divide-y divide-[#e4d7b0]/10">
                    {group.options.map((option) => {
                      const included = Boolean(selection.offer && option.includedIn?.includes(selection.offer));
                      const quantity = included ? 0 : (selection.options[option.id] ?? 0);
                      return (
                        <li key={option.id}>
                          <label className={`flex items-start gap-3 py-3 ${included ? "" : "cursor-pointer"}`}>
                            <input
                              type="checkbox"
                              checked={included || quantity > 0}
                              disabled={included}
                              onChange={(e) => setQuantity(option.id, e.target.checked ? 1 : 0)}
                              className="mt-0.5 h-5 w-5 shrink-0 accent-[#c43c2c]"
                            />
                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-semibold text-[#e4d7b0]">{option.name}</span>
                              <span className="mt-0.5 block text-sm leading-relaxed text-[#b0a687]">{option.detail}</span>
                            </span>
                            <span className="shrink-0 whitespace-nowrap text-right text-sm font-bold text-[#f4ead0]">
                              {included ? "Compris" : option.price === null ? "Sur étude" : euros(option.price)}
                              {option.unit && (
                                <span className="block text-xs font-normal text-[#b0a687]"> {option.unit}</span>
                              )}
                            </span>
                          </label>
                          {option.unit && quantity > 0 && (
                            <div className="mb-3 ml-8 flex items-center gap-3 text-sm">
                              <span className="text-[#b0a687]">Quantité</span>
                              <div className="flex items-center rounded-sm border border-[#e4d7b0]/20">
                                <button
                                  type="button"
                                  disabled={quantity <= 1}
                                  onClick={() => setQuantity(option.id, quantity - 1)}
                                  aria-label={`Diminuer : ${option.name}`}
                                  className={stepper}
                                >
                                  −
                                </button>
                                <span aria-live="polite" className="w-8 text-center font-bold text-white">
                                  {quantity}
                                </span>
                                <button
                                  type="button"
                                  disabled={quantity >= MAX_QUANTITY}
                                  onClick={() => setQuantity(option.id, quantity + 1)}
                                  aria-label={`Augmenter : ${option.name}`}
                                  className={stepper}
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </fieldset>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-[#e4d7b0]/15 bg-[#12140f] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div aria-live="polite">
              <p className="text-sm text-[#b0a687]">
                {summary.offer ? "Total estimé" : "Options seules, sans offre de départ"}
                {count > 0 && ` · ${count} option${count > 1 ? "s" : ""}`}
              </p>
              <p className="font-display text-2xl font-bold text-[#e4d7b0]">
                {euros(summary.total)}
                {summary.onStudy && (
                  <span className="font-sans text-sm font-normal text-[#b0a687]"> + matériel sur étude</span>
                )}
              </p>
              <p className="text-xs text-[#b0a687]">Estimation : le prix exact est fixé dans le devis.</p>
            </div>
            <button
              type="button"
              onClick={askQuote}
              className="min-h-11 w-full shrink-0 rounded-sm bg-[#c43c2c] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#fff6e0] transition-colors hover:bg-[#a83224] sm:w-auto"
            >
              Demander un devis
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

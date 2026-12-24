"use client";

import { EMPTY_SELECTION, euros, OPTION_GROUPS, SUGGESTED, summarize, withQuantity, type Selection } from "@/lib/tarifs";

const link =
  "min-h-11 text-left text-sm font-semibold text-[#e4d7b0] underline decoration-[#c43c2c] decoration-2 underline-offset-4 hover:text-white";

/** Rappel de l'offre et des options dans le formulaire de contact, avec quelques options à cocher sur place. */
export function QuoteBox({
  selection,
  onChange,
  onShowOptions,
}: {
  selection: Selection;
  onChange: (selection: Selection) => void;
  onShowOptions: () => void;
}) {
  const quote = summarize(selection);
  if (!quote.offer && quote.lines.length === 0) {
    return (
      <button type="button" onClick={onShowOptions} className={link}>
        Voir les offres et les options
      </button>
    );
  }

  const suggestedIds = quote.offer ? (SUGGESTED[quote.offer.id] ?? []) : [];
  const suggested = OPTION_GROUPS.flatMap((group) => group.options).filter((option) => suggestedIds.includes(option.id));
  const others = quote.lines.filter((line) => !suggestedIds.includes(line.id));

  return (
    <div className="border border-[#e4d7b0]/20 bg-[#0b0c09] px-3 py-3 text-sm text-[#c4b896]">
      <p className="flex justify-between gap-4 font-semibold text-[#f4ead0]">
        <span>{quote.offer ? quote.offer.name : "Options choisies"}</span>
        {quote.offer && <span className="shrink-0">{euros(quote.offer.price)}</span>}
      </p>

      {others.length > 0 && (
        <ul className="mt-1">
          {others.map((line) => (
            <li key={line.id} className="flex items-center gap-2">
              <span className="min-w-0 flex-1">
                {line.name}
                {line.quantity > 1 && ` × ${line.quantity}`}
              </span>
              <span className="shrink-0">{line.price === null ? "sur étude" : euros(line.price)}</span>
              <button
                type="button"
                onClick={() => onChange(withQuantity(selection, line.id, 0))}
                aria-label={`Retirer : ${line.name}`}
                className="-mr-2 flex h-9 w-9 shrink-0 items-center justify-center text-[#b0a687] hover:text-white"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      {suggested.length > 0 && (
        <fieldset className="mt-3 border-t border-[#e4d7b0]/15 pt-3">
          <legend className="sr-only">Options à ajouter</legend>
          <p aria-hidden="true" className="font-semibold text-[#e4d7b0]">
            Ajoutez ce qui vous sera utile
          </p>
          {suggested.map((option) => {
            const quantity = selection.options[option.id] ?? 0;
            return (
              <label key={option.id} className="flex min-h-10 cursor-pointer items-center gap-3 py-1 hover:text-[#f4ead0]">
                <input
                  type="checkbox"
                  checked={quantity > 0}
                  onChange={(e) => onChange(withQuantity(selection, option.id, e.target.checked ? 1 : 0))}
                  className="h-5 w-5 shrink-0 accent-[#c43c2c]"
                />
                <span className="min-w-0 flex-1">
                  {option.name}
                  {quantity > 1 && ` × ${quantity}`}
                </span>
                <span className="shrink-0 text-right">
                  {option.price === null ? "sur étude" : `+ ${euros(option.price * Math.max(quantity, 1))}`}
                  {option.unit && quantity <= 1 && <span className="block text-xs text-[#b0a687]">{option.unit}</span>}
                </span>
              </label>
            );
          })}
        </fieldset>
      )}

      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <button type="button" onClick={onShowOptions} className={link}>
          Voir toutes les options
        </button>
        <button
          type="button"
          onClick={() => onChange(EMPTY_SELECTION)}
          className="min-h-11 text-xs text-[#b0a687] underline underline-offset-4 hover:text-white"
        >
          Tout retirer
        </button>
      </div>

      <div aria-live="polite" className="flex justify-between gap-4 border-t border-[#e4d7b0]/15 pt-2.5 font-semibold text-[#f4ead0]">
        <span>
          Total estimé
          {quote.onStudy && <span className="block text-xs font-normal text-[#b0a687]">+ une partie sur étude</span>}
        </span>
        <span className="shrink-0">{euros(quote.total)}</span>
      </div>
    </div>
  );
}

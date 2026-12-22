import { currentStep, progress, STATUS_LABELS, type ItemStatus, type Step } from "@/lib/projet";

/* Blocs communs à la démonstration et au vrai espace client. */

export const primary =
  "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-sm bg-[#c43c2c] px-5 py-2.5 text-sm font-bold text-[#fff6e0] transition-colors hover:bg-[#a83224]";
export const secondary =
  "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-sm border border-[#e4d7b0]/30 px-5 py-2.5 text-sm font-semibold text-[#e6dcc4] transition-colors hover:border-[#e4d7b0]/60";
export const field =
  "w-full rounded-sm border border-[#e4d7b0]/25 bg-[#0b0c09] px-3 py-2.5 text-base text-white placeholder:text-[#8d8468] sm:text-sm";
export const h3 = "text-lg font-semibold text-white";

const MARK: Record<ItemStatus, { sign: string; className: string }> = {
  fait: { sign: "✓", className: "border-[#e4d7b0] bg-[#e4d7b0] text-[#0b0c09]" },
  "a-valider": { sign: "!", className: "border-[#c43c2c] bg-[#c43c2c] text-[#fff6e0]" },
  "en-cours": { sign: "•", className: "border-[#e4d7b0] text-[#e4d7b0]" },
  "a-faire": { sign: "", className: "border-[#e4d7b0]/35" },
};

/** Titre, pourcentage, barre et étapes. */
export function ProgressHeader({ title, schedule, steps }: { title: string; schedule: string; steps: Step[] }) {
  const percent = progress(steps);
  const current = currentStep(steps);
  return (
    <section aria-labelledby="avancement" className="px-5 py-7 sm:px-8 sm:py-9">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h2 id="avancement" className="font-display text-2xl font-bold text-white sm:text-3xl">
            {title}
          </h2>
          {schedule && <p className="mt-1 text-sm text-[#b0a687]">{schedule}</p>}
        </div>
        <p aria-live="polite" className="shrink-0 font-display text-4xl font-bold leading-none text-[#e4d7b0] sm:text-6xl">
          {percent}&nbsp;%
        </p>
      </div>
      <div
        role="progressbar"
        aria-label="Avancement du projet"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-5 h-2.5 bg-[#e4d7b0]/12"
      >
        <div className="h-full bg-[#c43c2c] transition-[width] duration-700 motion-reduce:transition-none" style={{ width: `${percent}%` }} />
      </div>
      <ol className="mt-5 grid gap-2 sm:auto-cols-fr sm:grid-flow-col">
        {steps.map((step, i) => {
          const state = current === -1 || i < current ? "terminée" : i === current ? "en cours" : "à venir";
          return (
            <li
              key={step.id}
              aria-current={i === current ? "step" : undefined}
              className={`flex justify-between gap-2 border-l-2 py-1 pl-3 text-sm sm:block sm:border-l-0 sm:border-t-2 sm:pl-0 sm:pt-2 ${
                state === "en cours"
                  ? "border-[#c43c2c] font-semibold text-white"
                  : state === "terminée"
                    ? "border-[#e4d7b0] text-[#e4d7b0]"
                    : "border-[#e4d7b0]/25 text-[#b0a687]"
              }`}
            >
              {i + 1}. {step.name}
              <span className="text-xs font-normal text-[#b0a687] sm:block">{state}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** Liste de tous les éléments, étape par étape. */
export function StepList({ steps }: { steps: Step[] }) {
  return (
    <>
      {steps.map((step) => (
        <div key={step.id} className="mt-5">
          <h4 className="text-sm font-semibold text-[#e4d7b0]">{step.name}</h4>
          <ul className="mt-1.5 space-y-1.5 text-sm">
            {step.items.map((item) => (
              <li key={item.id} className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={`flex h-[1.125rem] w-[1.125rem] shrink-0 items-center justify-center rounded-full border text-[11px] font-bold leading-none ${MARK[item.status].className}`}
                >
                  {MARK[item.status].sign}
                </span>
                <span className={`flex-1 ${item.status === "a-faire" ? "text-[#b0a687]" : "text-[#e6dcc4]"}`}>{item.label}</span>
                <span className={`text-xs ${item.status === "a-valider" ? "font-semibold text-[#f0a093]" : "text-[#b0a687]"}`}>
                  {STATUS_LABELS[item.status]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

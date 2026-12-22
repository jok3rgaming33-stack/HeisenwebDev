"use client";

import { useRef, useState, type FormEvent } from "react";
import { DemoShot } from "@/components/demo-shot";
import { currentStep, progress, STATUS_LABELS, type ItemStatus } from "@/lib/projet";
import { DEMO_PROJECT, DEMO_STEPS, DEMO_UPDATES, type ShotId } from "@/lib/projet-demo";

type Review = "attente" | "commentaire" | "corrige" | "valide";

const primary =
  "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-sm bg-[#c43c2c] px-5 py-2.5 text-sm font-bold text-[#fff6e0] transition-colors hover:bg-[#a83224]";
const secondary =
  "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-sm border border-[#e4d7b0]/30 px-5 py-2.5 text-sm font-semibold text-[#e6dcc4] transition-colors hover:border-[#e4d7b0]/60";
const field =
  "w-full rounded-sm border border-[#e4d7b0]/25 bg-[#0b0c09] px-3 py-2.5 text-base text-white placeholder:text-[#8d8468] sm:text-sm";
const h3 = "text-lg font-semibold text-white";

const MARK: Record<ItemStatus, { sign: string; className: string }> = {
  fait: { sign: "✓", className: "border-[#e4d7b0] bg-[#e4d7b0] text-[#0b0c09]" },
  "a-valider": { sign: "!", className: "border-[#c43c2c] bg-[#c43c2c] text-[#fff6e0]" },
  "en-cours": { sign: "•", className: "border-[#e4d7b0] text-[#e4d7b0]" },
  "a-faire": { sign: "", className: "border-[#e4d7b0]/35" },
};

function readableSize(bytes: number) {
  return bytes < 1_000_000
    ? `${Math.max(1, Math.round(bytes / 1000))} Ko`
    : `${(bytes / 1_000_000).toFixed(1).replace(".", ",")} Mo`;
}

function FileRequest({ id, title, hint, multiple, sample }: { id: string; title: string; hint: string; multiple?: boolean; sample: string }) {
  const [files, setFiles] = useState<string[]>([]);
  return (
    <li className="py-5 first:pt-0 last:pb-0">
      <p className="font-semibold text-[#f4ead0]">{title}</p>
      <div aria-live="polite">
        {files.length > 0 ? (
          <ul className="mt-1 text-sm text-[#c4b896]">
            {files.map((file, i) => (
              <li key={`${file}-${i}`} className="break-all">
                <span aria-hidden="true">✓</span> {file}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-1 text-sm text-[#b0a687]">{hint}</p>
        )}
      </div>
      {files.length > 0 ? (
        <button type="button" onClick={() => setFiles([])} className="mt-1 min-h-11 text-sm text-[#c8c48a] underline underline-offset-4">
          Remplacer
        </button>
      ) : (
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
          <label htmlFor={id} className={`${secondary} focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#e4d7b0]`}>
            {multiple ? "Choisir des fichiers" : "Choisir un fichier"}
            <span className="sr-only"> : {title}</span>
            <input
              id={id}
              type="file"
              multiple={multiple}
              accept="image/*,.pdf,.svg,.zip"
              className="sr-only"
              onChange={(e) => setFiles(Array.from(e.target.files ?? [], (f) => `${f.name} (${readableSize(f.size)})`))}
            />
          </label>
          <button type="button" onClick={() => setFiles([sample])} className="min-h-11 text-sm text-[#c8c48a] underline underline-offset-4">
            Essayer avec un exemple
          </button>
        </div>
      )}
    </li>
  );
}

function TextRequest() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <li className="py-5 first:pt-0 last:pb-0">
      {sent ? (
        <div aria-live="polite">
          <p className="font-semibold text-[#f4ead0]">Votre texte de présentation</p>
          <p className="mt-1 whitespace-pre-line break-words text-sm text-[#c4b896]">
            <span aria-hidden="true">✓</span> {text.trim()}
          </p>
          <button type="button" onClick={() => setSent(false)} className="mt-1 min-h-11 text-sm text-[#c8c48a] underline underline-offset-4">
            Modifier
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            if (text.trim()) setSent(true);
          }}
        >
          <label htmlFor="demo-texte" className="font-semibold text-[#f4ead0]">
            Votre texte de présentation
          </label>
          <textarea
            id="demo-texte"
            required
            rows={3}
            maxLength={600}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Qui vous êtes, depuis quand, ce qui vous rend différent"
            className={`${field} mt-2 resize-y`}
          />
          <button type="submit" className={`${secondary} mt-2`}>
            Déposer ce texte
          </button>
        </form>
      )}
    </li>
  );
}

function Workspace({ onReset }: { onReset: () => void }) {
  const [review, setReview] = useState<Review>("attente");
  const [comment, setComment] = useState("");
  const [zoom, setZoom] = useState<ShotId | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const steps = DEMO_STEPS.map((step) => ({
    ...step,
    items: step.items.map((item) =>
      item.id !== "catalogue"
        ? item
        : { ...item, status: (review === "valide" ? "fait" : review === "corrige" ? "en-cours" : "a-valider") as ItemStatus },
    ),
  }));
  const percent = progress(steps);
  const current = currentStep(steps);
  const zoomed = DEMO_UPDATES.find((update) => update.id === zoom);

  const enlarge = (id: ShotId) => {
    setZoom(id);
    dialog.current?.showModal();
  };

  return (
    <div className="border border-[#e4d7b0]/20 bg-[#0b0c09]">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-[#e4d7b0]/15 bg-[#12140f] px-5 py-3 text-sm sm:px-8">
        <p>
          <span className="font-semibold text-[#e4d7b0]">Espace client</span>
          <span className="text-[#b0a687]"> · {DEMO_PROJECT.client}</span>
        </p>
        <button type="button" onClick={onReset} className="min-h-11 text-[#c8c48a] underline underline-offset-4">
          Recommencer la démonstration
        </button>
      </div>

      <section aria-labelledby="demo-avancement" className="px-5 py-7 sm:px-8 sm:py-9">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 id="demo-avancement" className="font-display text-2xl font-bold text-white sm:text-3xl">
              {DEMO_PROJECT.title}
            </h2>
            <p className="mt-1 text-sm text-[#b0a687]">{DEMO_PROJECT.schedule}</p>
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
        <ol className="mt-5 grid gap-2 sm:grid-cols-5">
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

      <div className="grid border-t border-[#e4d7b0]/15 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section aria-labelledby="demo-captures" className="px-5 py-7 sm:px-8 lg:border-r lg:border-[#e4d7b0]/15">
          <h3 id="demo-captures" className={h3}>
            Les avancées en images
          </h3>
          <ul className="mt-5 space-y-9">
            {DEMO_UPDATES.map((update, i) => (
              <li key={update.id} className={i === 0 ? "" : "grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]"}>
                <button
                  type="button"
                  onClick={() => enlarge(update.id)}
                  aria-label={`Agrandir la capture : ${update.title}`}
                  className="block w-full self-start border border-[#e4d7b0]/20 transition-colors hover:border-[#e4d7b0]/60"
                >
                  <DemoShot id={update.id} title={update.title} />
                </button>
                <div className={i === 0 ? "mt-4" : ""}>
                  <p className="text-sm text-[#b0a687]">{update.when}</p>
                  <h4 className="mt-0.5 font-semibold text-[#f4ead0]">{update.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#c4b896]">{update.text}</p>

                  {i === 0 && (
                    <div className="mt-4">
                      {review === "attente" && (
                        <div className="flex flex-wrap gap-3">
                          <button type="button" onClick={() => setReview("valide")} className={primary}>
                            Je valide
                          </button>
                          <button type="button" onClick={() => setReview("commentaire")} className={secondary}>
                            Demander une correction
                          </button>
                        </div>
                      )}
                      {review === "commentaire" && (
                        <form
                          onSubmit={(e: FormEvent) => {
                            e.preventDefault();
                            if (comment.trim()) setReview("corrige");
                          }}
                        >
                          <label htmlFor="demo-correction" className="text-sm font-semibold text-[#f4ead0]">
                            Que faut-il changer ?
                          </label>
                          <textarea
                            id="demo-correction"
                            autoFocus
                            required
                            rows={3}
                            maxLength={600}
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Par exemple : afficher le prix au kilo"
                            className={`${field} mt-2 resize-y`}
                          />
                          <div className="mt-2 flex flex-wrap gap-3">
                            <button type="submit" className={primary}>
                              Envoyer ma remarque
                            </button>
                            <button type="button" onClick={() => setReview("attente")} className={secondary}>
                              Annuler
                            </button>
                          </div>
                        </form>
                      )}
                      <div aria-live="polite">
                        {review === "valide" && (
                          <p className="border-l-2 border-[#e4d7b0] pl-3 text-sm text-[#e4d7b0]">
                            Catalogue validé. Votre accord est daté et le projet avance à {percent}&nbsp;%.
                          </p>
                        )}
                        {review === "corrige" && (
                          <div className="border-l-2 border-[#c43c2c] pl-3 text-sm text-[#c4b896]">
                            <p className="font-semibold text-[#f4ead0]">Votre remarque</p>
                            <p className="mt-1 whitespace-pre-line break-words">{comment.trim()}</p>
                            <p className="mt-2 text-[#b0a687]">
                              Dans un vrai projet, je la reçois aussitôt et vous êtes prévenu dès que la nouvelle version est prête.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="border-t border-[#e4d7b0]/15 lg:border-t-0">
          <section aria-labelledby="demo-attente" className="border-b border-[#e4d7b0]/15 bg-[#c43c2c]/[0.09] px-5 py-7 sm:px-8">
            <h3 id="demo-attente" className={h3}>
              À vous de jouer
            </h3>
            <p className="mb-5 mt-1 text-sm text-[#c4b896]">Ce que j’attends de vous pour continuer.</p>
            <ul className="divide-y divide-[#e4d7b0]/12">
              <FileRequest id="demo-logo" title="Votre logo" hint="PNG, SVG ou PDF" sample="logo-cave-aux-tommes.svg (24 Ko)" />
              <FileRequest id="demo-photos" title="Les photos de vos fromages" hint="6 photos, même prises au téléphone" multiple sample="6-photos-fromages.zip (18,2 Mo)" />
              <TextRequest />
            </ul>
          </section>

          <section aria-labelledby="demo-liste" className="px-5 py-7 sm:px-8">
            <h3 id="demo-liste" className={h3}>
              Ce qui est prêt, ce qui reste
            </h3>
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
          </section>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label={zoomed ? `Capture : ${zoomed.title}` : "Capture"}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        className="m-auto w-[calc(100%-1.5rem)] max-w-4xl border border-[#e4d7b0]/20 bg-[#0b0c09] p-0 text-[#e6dcc4] backdrop:bg-black/85"
      >
        <div className="flex items-center justify-between gap-4 px-4 py-2">
          <p className="text-sm font-semibold">{zoomed?.title}</p>
          <button
            type="button"
            aria-label="Fermer"
            onClick={() => dialog.current?.close()}
            className="flex h-11 w-11 shrink-0 items-center justify-center text-[#d6cba9] hover:text-white"
          >
            ✕
          </button>
        </div>
        {zoomed && <DemoShot id={zoomed.id} title={zoomed.title} />}
      </dialog>
    </div>
  );
}

/** Espace client de démonstration : tout reste dans le navigateur du visiteur, rien n'est envoyé. */
export function ProjectDemo() {
  const [round, setRound] = useState(0);
  return <Workspace key={round} onReset={() => setRound((n) => n + 1)} />;
}

"use client";

import { useRef, useState } from "react";
import { comment, finishDeposit, removeFile, review, sendText } from "@/app/espace-client/actions";
import { ActionButton, ActionForm } from "@/components/espace/action-form";
import { uploadFile } from "@/components/espace/upload";
import { field, h3, primary, ProgressHeader, secondary, StepList } from "@/components/project-parts";
import type { FileInfo, Message, Project, Request, Update } from "@/lib/espace/projets";
import { INLINE_IMAGES, readableSize } from "@/lib/fichiers";

const link = "min-h-11 text-sm text-[#c8c48a] underline underline-offset-4 hover:text-white";

export function FileLink({ file }: { file: FileInfo }) {
  return (
    <a href={`/api/fichiers/${file.id}?telecharger`} download={file.name} className="break-all text-[#e6dcc4] underline underline-offset-4 hover:text-white">
      {file.name} <span className="text-[#b0a687]">({readableSize(file.size)})</span>
    </a>
  );
}

const KIND = { message: "", validation: " a validé", correction: " a demandé une correction" };

export function Messages({ messages, clientName }: { messages: Message[]; clientName: string }) {
  if (messages.length === 0) return null;
  return (
    <ul className="mt-4 space-y-3">
      {messages.map((m) => (
        <li key={m.id} className={`border-l-2 pl-3 text-sm ${m.kind === "correction" ? "border-[#c43c2c]" : m.author === "admin" ? "border-[#c8c48a]" : "border-[#e4d7b0]"}`}>
          <p>
            <span className="font-semibold text-[#f4ead0]">
              {m.author === "admin" ? "Jérémie, HeisenWeb" : clientName}
              {KIND[m.kind]}
            </span>{" "}
            <span className="text-[#b0a687]">{m.date}</span>
          </p>
          {m.text && <p className="mt-0.5 whitespace-pre-line break-words leading-relaxed text-[#c4b896]">{m.text}</p>}
        </li>
      ))}
    </ul>
  );
}

function UpdateCard({ update, clientName, readOnly, onEnlarge }: { update: Update; clientName: string; readOnly: boolean; onEnlarge: (u: Update) => void }) {
  const [form, setForm] = useState<"correction" | "message" | null>(null);
  const image = update.file && INLINE_IMAGES.includes(update.file.mime) ? update.file : null;
  return (
    <li>
      {image && (
        <button
          type="button"
          onClick={() => onEnlarge(update)}
          aria-label={`Agrandir la capture : ${update.title}`}
          className="mb-4 block w-full border border-[#e4d7b0]/20 transition-colors hover:border-[#e4d7b0]/60"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- fichier privé, servi avec la session */}
          <img src={`/api/fichiers/${image.id}`} alt={`Capture : ${update.title}`} loading="lazy" className="mx-auto block max-h-[32rem] w-auto max-w-full" />
        </button>
      )}
      <p className="text-sm text-[#b0a687]">{update.date}</p>
      <h4 className="mt-0.5 break-words font-semibold text-[#f4ead0]">{update.title}</h4>
      {update.text && <p className="mt-1 whitespace-pre-line break-words text-sm leading-relaxed text-[#c4b896]">{update.text}</p>}
      {update.file && !image && (
        <p className="mt-2 text-sm">
          <FileLink file={update.file} />
        </p>
      )}
      <Messages messages={update.messages} clientName={clientName} />

      {update.review === "attente" && form === null && (
        <>
          {readOnly ? (
            <p className="mt-4 text-sm text-[#f0a093]">En attente de l’accord du client</p>
          ) : (
            <ActionForm action={review.bind(null, update.id)} className="mt-4 flex flex-wrap gap-3">
              <button type="submit" name="avis" value="valide" className={primary}>
                Je valide
              </button>
              <button type="button" onClick={() => setForm("correction")} className={secondary}>
                Demander une correction
              </button>
            </ActionForm>
          )}
        </>
      )}
      {form && (
        <ActionForm action={form === "correction" ? review.bind(null, update.id) : comment.bind(null, update.id)} onDone={() => setForm(null)} className="mt-4">
          <label htmlFor={`texte-${update.id}`} className="text-sm font-semibold text-[#f4ead0]">
            {form === "correction" ? "Que faut-il changer ?" : "Votre commentaire"}
          </label>
          <textarea id={`texte-${update.id}`} name="texte" required autoFocus rows={3} maxLength={2000} className={`${field} mt-2 resize-y`} />
          <div className="mt-2 flex flex-wrap gap-3">
            <button type="submit" name="avis" value="correction" className={primary}>
              {form === "correction" ? "Envoyer ma remarque" : "Envoyer"}
            </button>
            <button type="button" onClick={() => setForm(null)} className={secondary}>
              Annuler
            </button>
          </div>
        </ActionForm>
      )}
      {!readOnly && !form && update.review !== "attente" && (
        <button type="button" onClick={() => setForm("message")} className={`${link} mt-2`}>
          Écrire un commentaire
        </button>
      )}
    </li>
  );
}

function FileRequest({ request, projectId, readOnly }: { request: Request; projectId: string; readOnly: boolean }) {
  const [state, setState] = useState<{ percent: number | null; error: string | null }>({ percent: null, error: null });
  const id = `fichier-${request.id}`;

  const send = async (input: HTMLInputElement) => {
    const files = Array.from(input.files ?? []);
    if (files.length === 0) return;
    const total = files.reduce((sum, f) => sum + f.size, 0) || 1;
    const ids: string[] = [];
    let error: string | null = null;
    let sent = 0;
    setState({ percent: 0, error: null });
    try {
      for (const file of files) {
        ids.push(await uploadFile(file, projectId, request.id, (ratio) => setState({ percent: Math.round(((sent + ratio * file.size) / total) * 100), error: null })));
        sent += file.size;
      }
    } catch (e) {
      error = e instanceof Error ? e.message : "L’envoi a échoué. Réessayez.";
    }
    // Même si un fichier a échoué, ceux qui sont arrivés sont pris en compte.
    if (ids.length > 0) {
      const answer = await finishDeposit(request.id, ids).catch(() => ({ error: "La connexion a échoué. Rechargez la page." }));
      error ??= answer.error ?? null;
    }
    input.value = "";
    setState({ percent: null, error });
  };

  return (
    <>
      {request.files.length > 0 && (
        <ul className="mt-1 text-sm">
          {request.files.map((file) => (
            <li key={file.id} className="flex flex-wrap items-center gap-x-3 py-0.5">
              <FileLink file={file} />
              {!readOnly && (
                <ActionButton action={() => removeFile(file.id)} confirm={`Retirer « ${file.name} » ?`} className="min-h-9 text-xs text-[#b0a687] underline underline-offset-4 hover:text-white">
                  Retirer
                </ActionButton>
              )}
            </li>
          ))}
        </ul>
      )}
      {!readOnly && (
        <div className="mt-3">
          <label
            htmlFor={id}
            className={`${request.received ? "inline-flex cursor-pointer items-center text-[#c8c48a] underline underline-offset-4 min-h-11 text-sm" : secondary} focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#e4d7b0] ${state.percent !== null ? "pointer-events-none opacity-60" : ""}`}
          >
            {state.percent !== null ? `Envoi en cours : ${state.percent} %` : request.received ? "Ajouter un fichier" : "Choisir des fichiers"}
            <span className="sr-only"> : {request.title}</span>
            <input id={id} type="file" multiple disabled={state.percent !== null} className="sr-only" onChange={(e) => void send(e.currentTarget)} />
          </label>
          {!request.received && <p className="mt-1.5 text-xs text-[#b0a687]">25 Mo au plus par fichier</p>}
        </div>
      )}
      <div aria-live="polite">{state.error && <p className="mt-3 border-l-2 border-[#c43c2c] pl-3 text-sm text-[#f4ead0]">{state.error}</p>}</div>
    </>
  );
}

function TextRequest({ request, readOnly }: { request: Request; readOnly: boolean }) {
  const [editing, setEditing] = useState(false);
  if (request.received && !editing) {
    return (
      <>
        <p className="mt-1 whitespace-pre-line break-words text-sm text-[#c4b896]">{request.text}</p>
        {!readOnly && (
          <button type="button" onClick={() => setEditing(true)} className={link}>
            Modifier
          </button>
        )}
      </>
    );
  }
  if (readOnly) return null;
  return (
    <ActionForm action={sendText.bind(null, request.id)} onDone={() => setEditing(false)} className="mt-2">
      <label htmlFor={`demande-${request.id}`} className="sr-only">
        {request.title}
      </label>
      <textarea id={`demande-${request.id}`} name="texte" required rows={4} maxLength={20000} defaultValue={request.text ?? ""} className={`${field} resize-y`} />
      <button type="submit" className={`${secondary} mt-2`}>
        Déposer ce texte
      </button>
    </ActionForm>
  );
}

/** L'espace vu par le client. En lecture seule quand c'est l'admin qui regarde. */
export function ProjectSpace({ project, readOnly }: { project: Project; readOnly: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState<Update | null>(null);
  const open = project.requests.filter((r) => !r.received);
  const received = project.requests.filter((r) => r.received);

  const requestItem = (request: Request) => (
    <li key={request.id} className="py-5 first:pt-0 last:pb-0">
      <p className="break-words font-semibold text-[#f4ead0]">{request.title}</p>
      {!request.received && request.hint && <p className="mt-1 text-sm text-[#b0a687]">{request.hint}</p>}
      {request.kind === "fichier" ? <FileRequest request={request} projectId={project.id} readOnly={readOnly} /> : <TextRequest request={request} readOnly={readOnly} />}
    </li>
  );

  return (
    <div className="border border-[#e4d7b0]/20 bg-[#0b0c09]">
      <ProgressHeader title={project.title} schedule={project.schedule} steps={project.steps} />

      <div className="grid border-t border-[#e4d7b0]/15 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section aria-labelledby="avancees" className="order-2 border-t border-[#e4d7b0]/15 px-5 py-7 sm:px-8 lg:order-1 lg:border-r lg:border-t-0">
          <h3 id="avancees" className={h3}>
            Les avancées en images
          </h3>
          {project.updates.length === 0 ? (
            <p className="mt-3 text-sm leading-relaxed text-[#b0a687]">Les premières captures apparaîtront ici. Vous serez prévenu par e-mail.</p>
          ) : (
            <ul className="mt-5 space-y-10">
              {project.updates.map((update) => (
                <UpdateCard
                  key={update.id}
                  update={update}
                  clientName={project.client}
                  readOnly={readOnly}
                  onEnlarge={(u) => {
                    setZoomed(u);
                    dialog.current?.showModal();
                  }}
                />
              ))}
            </ul>
          )}
        </section>

        <div className="order-1 lg:order-2">
          {open.length > 0 && (
            <section aria-labelledby="attente" className="border-b border-[#e4d7b0]/15 bg-[#c43c2c]/[0.09] px-5 py-7 sm:px-8">
              <h3 id="attente" className={h3}>
                À vous de jouer
              </h3>
              <p className="mb-5 mt-1 text-sm text-[#c4b896]">Ce que j’attends de vous pour continuer.</p>
              <ul className="divide-y divide-[#e4d7b0]/12">{open.map(requestItem)}</ul>
            </section>
          )}
          <section aria-labelledby="liste" className="px-5 py-7 sm:px-8">
            <h3 id="liste" className={h3}>
              Ce qui est prêt, ce qui reste
            </h3>
            <StepList steps={project.steps} />
          </section>
          {received.length > 0 && (
            <section aria-labelledby="recu" className="border-t border-[#e4d7b0]/15 px-5 py-7 sm:px-8">
              <h3 id="recu" className={`${h3} mb-4`}>
                Ce que vous m’avez envoyé
              </h3>
              <ul className="divide-y divide-[#e4d7b0]/12">{received.map(requestItem)}</ul>
            </section>
          )}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label={zoomed ? `Capture : ${zoomed.title}` : "Capture"}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        className="m-auto max-h-[94dvh] w-[calc(100%-1.5rem)] max-w-6xl border border-[#e4d7b0]/20 bg-[#0b0c09] p-0 text-[#e6dcc4] backdrop:bg-black/85"
      >
        <div className="sticky top-0 flex items-center justify-between gap-4 bg-[#0b0c09] px-4 py-2">
          <p className="text-sm font-semibold">{zoomed?.title}</p>
          <button type="button" aria-label="Fermer" onClick={() => dialog.current?.close()} className="flex h-11 w-11 shrink-0 items-center justify-center text-[#d6cba9] hover:text-white">
            ✕
          </button>
        </div>
        {zoomed?.file && (
          // eslint-disable-next-line @next/next/no-img-element -- fichier privé, servi avec la session
          <img src={`/api/fichiers/${zoomed.file.id}`} alt={`Capture : ${zoomed.title}`} className="mx-auto block h-auto max-w-full" />
        )}
      </dialog>
    </div>
  );
}

"use client";

import { useState, useTransition } from "react";
import { addItem, addRequest, comment, createProject, deleteItem, deleteProject, deleteRequest, deleteUpdate, invite, publish, removeFile, saveProject, saveSteps, setArchived, setItemStatus, setReceived } from "@/app/espace-client/actions";
import { ActionButton, ActionForm } from "@/components/espace/action-form";
import { FileLink, Messages } from "@/components/espace/project-space";
import { uploadFile } from "@/components/espace/upload";
import { field, h3, primary, secondary } from "@/components/project-parts";
import type { Project } from "@/lib/espace/projets";
import { INLINE_IMAGES } from "@/lib/fichiers";
import { STATUS_LABELS, type ItemStatus } from "@/lib/projet";

const label = "block text-sm font-semibold text-[#f4ead0]";
const quiet = "min-h-11 text-sm text-[#b0a687] underline underline-offset-4 hover:text-white";
const panel = "border border-[#e4d7b0]/35 bg-[#0b0c09] px-5 py-7 sm:px-8";
const check = "h-5 w-5 shrink-0 accent-[#c43c2c]";

function ProjectFields({ project }: { project?: Project }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="p-client" className={label}>Client</label>
        <input id="p-client" name="client" required maxLength={80} defaultValue={project?.client} className={`${field} mt-1.5`} />
      </div>
      <div>
        <label htmlFor="p-titre" className={label}>Nom du projet, vu par le client</label>
        <input id="p-titre" name="titre" required maxLength={80} defaultValue={project?.title} placeholder="Votre boutique en ligne" className={`${field} mt-1.5`} />
      </div>
      <div>
        <label htmlFor="p-emails" className={label}>E-mail du client</label>
        <input id="p-emails" name="emails" required maxLength={1000} defaultValue={project?.emails.join(", ")} className={`${field} mt-1.5`} aria-describedby="p-emails-aide" />
        <p id="p-emails-aide" className="mt-1 text-xs text-[#b0a687]">Plusieurs adresses possibles, séparées par une virgule. Chacune aura accès au projet.</p>
      </div>
      <div>
        <label htmlFor="p-planning" className={label}>
          Repère de date <span className="font-normal text-[#b0a687]">(facultatif)</span>
        </label>
        <input id="p-planning" name="planning" maxLength={80} defaultValue={project?.schedule} placeholder="Livraison prévue le 14 mars" className={`${field} mt-1.5`} />
      </div>
    </div>
  );
}

export function NewProject() {
  return (
    <section className={panel} aria-labelledby="nouveau">
      <h2 id="nouveau" className={h3}>Nouveau projet</h2>
      <ActionForm action={createProject} className="mt-5">
        <ProjectFields />
        <button type="submit" className={`${primary} mt-5`}>Créer le projet</button>
        <p className="mt-2 text-xs text-[#b0a687]">Le client n’est pas prévenu à cette étape. Vous l’inviterez quand tout sera prêt.</p>
      </ActionForm>
    </section>
  );
}

function StatusSelect({ id, name, status }: { id: string; name: string; status: ItemStatus }) {
  const [pending, start] = useTransition();
  return (
    <select
      aria-label={`État : ${name}`}
      value={status}
      disabled={pending}
      onChange={(e) => {
        const next = e.target.value;
        start(async () => void (await setItemStatus(id, next)));
      }}
      className="min-h-11 rounded-sm border border-[#e4d7b0]/50 bg-[#12140f] px-2 text-sm text-[#e6dcc4] disabled:opacity-50"
    >
      {Object.entries(STATUS_LABELS).map(([value, text]) => (
        <option key={value} value={value}>{text}</option>
      ))}
    </select>
  );
}

function Publish({ project }: { project: Project }) {
  const [percent, setPercent] = useState<number | null>(null);
  return (
    <section className={panel} aria-labelledby="publier">
      <h2 id="publier" className={h3}>Publier une avancée</h2>
      <ActionForm
        className="mt-5 space-y-4"
        action={async (form) => {
          const file = form.get("capture");
          form.delete("capture");
          let fileId: string | null = null;
          if (file instanceof File && file.size > 0) {
            try {
              setPercent(0);
              fileId = await uploadFile(file, project.id, null, (ratio) => setPercent(Math.round(ratio * 100)));
            } catch (error) {
              return { error: error instanceof Error ? error.message : "L’envoi de la capture a échoué." };
            } finally {
              setPercent(null);
            }
          }
          return publish(project.id, fileId, form);
        }}
      >
        <div>
          <label htmlFor="a-titre" className={label}>Titre</label>
          <input id="a-titre" name="titre" required maxLength={120} placeholder="Le catalogue est prêt à relire" className={`${field} mt-1.5`} />
        </div>
        <div>
          <label htmlFor="a-texte" className={label}>
            Explication <span className="font-normal text-[#b0a687]">(facultatif)</span>
          </label>
          <textarea id="a-texte" name="texte" rows={3} maxLength={4000} className={`${field} mt-1.5 resize-y`} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="a-capture" className={label}>Capture d’écran</label>
            <input
              id="a-capture"
              name="capture"
              type="file"
              className="mt-1.5 block w-full text-sm text-[#c4b896] file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-sm file:border file:border-solid file:border-[#e4d7b0]/50 file:bg-transparent file:px-4 file:text-sm file:font-semibold file:text-[#e6dcc4]"
            />
          </div>
          <div>
            <label htmlFor="a-element" className={label}>Élément concerné</label>
            <select id="a-element" name="element" defaultValue="" className={`${field} mt-1.5 min-h-11`}>
              <option value="">Aucun</option>
              {project.steps.map((step) => (
                <optgroup key={step.id} label={step.name}>
                  {step.items.map((item) => (
                    <option key={item.id} value={item.id}>{item.label}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        </div>
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" name="validation" value="oui" className={check} />
          Demander l’accord du client. S’il valide, l’élément passe en « Prêt ».
        </label>
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" name="prevenir" value="oui" defaultChecked className={check} />
          Le prévenir par e-mail
        </label>
        <button type="submit" className={primary}>{percent === null ? "Publier" : `Envoi de la capture : ${percent} %`}</button>
      </ActionForm>
    </section>
  );
}

const REVIEW = { aucun: "Information", attente: "En attente de son accord", valide: "Validé par le client", correction: "Correction demandée" };

function Updates({ project }: { project: Project }) {
  return (
    <section className={panel} aria-labelledby="publiees">
      <h2 id="publiees" className={h3}>Avancées publiées</h2>
      {project.updates.length === 0 && <p className="mt-3 text-sm text-[#b0a687]">Rien pour l’instant. Publiez une première capture pour lancer le suivi.</p>}
      <ul className="mt-5 divide-y divide-[#e4d7b0]/12">
        {project.updates.map((update) => (
          <li key={update.id} className="py-6 first:pt-0 last:pb-0">
            <div className="flex gap-4">
              {update.file && INLINE_IMAGES.includes(update.file.mime) && (
                <a href={`/api/fichiers/${update.file.id}`} target="_blank" rel="noopener noreferrer" className="block w-24 shrink-0 self-start border border-[#e4d7b0]/20 sm:w-36">
                  {/* eslint-disable-next-line @next/next/no-img-element -- fichier privé, servi avec la session */}
                  <img src={`/api/fichiers/${update.file.id}`} alt={`Capture : ${update.title}`} loading="lazy" className="block h-auto max-h-28 w-full object-cover object-top" />
                </a>
              )}
              <div className="min-w-0">
                <p className={`text-sm ${update.review === "correction" ? "font-semibold text-[#f0a093]" : "text-[#b0a687]"}`}>{REVIEW[update.review]}</p>
                <h3 className="break-words font-semibold text-[#f4ead0]">{update.title}</h3>
                <p className="text-xs text-[#b0a687]">{update.date}</p>
                {update.file && !INLINE_IMAGES.includes(update.file.mime) && <p className="text-sm"><FileLink file={update.file} /></p>}
              </div>
            </div>
            <Messages messages={update.messages} clientName={project.client} />
            <details className="mt-3">
              <summary className="min-h-11 cursor-pointer py-2.5 text-sm text-[#c8c48a]">Répondre ou supprimer</summary>
              <ActionForm action={comment.bind(null, update.id)}>
                <label htmlFor={`r-${update.id}`} className="sr-only">Votre réponse</label>
                <textarea id={`r-${update.id}`} name="texte" required rows={2} maxLength={2000} placeholder="Votre réponse, envoyée aussi par e-mail" className={`${field} resize-y`} />
                <div className="mt-2 flex flex-wrap items-center gap-x-5">
                  <button type="submit" className={secondary}>Répondre</button>
                  <ActionButton action={() => deleteUpdate(update.id)} confirm="Supprimer cette avancée, sa capture et ses messages ?" className={quiet}>Supprimer</ActionButton>
                </div>
              </ActionForm>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Requests({ project }: { project: Project }) {
  return (
    <section className={panel} aria-labelledby="demandes">
      <h2 id="demandes" className={h3}>Ce que j’attends du client</h2>
      <ul className="mt-5 divide-y divide-[#e4d7b0]/12">
        {project.requests.map((request) => (
          <li key={request.id} className="py-4 first:pt-0">
            <p className={`text-sm ${request.received ? "text-[#e4d7b0]" : "text-[#f0a093]"}`}>{request.received ? "Reçu" : "En attente"}</p>
            <p className="break-words font-semibold text-[#f4ead0]">{request.title}</p>
            {request.files.map((file) => (
              <p key={file.id} className="mt-1 flex flex-wrap items-center gap-x-3 text-sm">
                <FileLink file={file} />
                <ActionButton action={() => removeFile(file.id)} confirm={`Supprimer « ${file.name} » ?`} className="min-h-9 text-xs text-[#b0a687] underline underline-offset-4 hover:text-white">Supprimer</ActionButton>
              </p>
            ))}
            {request.text && <p className="mt-1 max-h-60 overflow-y-auto whitespace-pre-line break-words text-sm text-[#c4b896]">{request.text}</p>}
            <div className="flex flex-wrap gap-x-5">
              <ActionButton action={() => setReceived(request.id, !request.received)} className={quiet}>{request.received ? "Redemander" : "Marquer comme reçu"}</ActionButton>
              <ActionButton action={() => deleteRequest(request.id)} confirm="Supprimer cette demande et les fichiers déposés ?" className={quiet}>Supprimer</ActionButton>
            </div>
          </li>
        ))}
      </ul>
      <ActionForm action={addRequest.bind(null, project.id)} className="mt-4 space-y-3 border-t border-[#e4d7b0]/15 pt-5">
        <div>
          <label htmlFor="d-titre" className={label}>Nouvelle demande</label>
          <input id="d-titre" name="titre" required maxLength={120} placeholder="Les photos de vos produits" className={`${field} mt-1.5`} />
        </div>
        <div>
          <label htmlFor="d-aide" className={label}>
            Précision <span className="font-normal text-[#b0a687]">(facultatif)</span>
          </label>
          <input id="d-aide" name="aide" maxLength={200} placeholder="6 photos, même prises au téléphone" className={`${field} mt-1.5`} />
        </div>
        <fieldset className="flex gap-6 text-sm">
          <legend className="sr-only">Type de réponse</legend>
          <label className="flex min-h-11 items-center gap-2"><input type="radio" name="type" value="fichier" defaultChecked className={check} /> Des fichiers</label>
          <label className="flex min-h-11 items-center gap-2"><input type="radio" name="type" value="texte" className={check} /> Un texte</label>
        </fieldset>
        <label className="flex items-center gap-3 text-sm"><input type="checkbox" name="prevenir" value="oui" defaultChecked className={check} /> Prévenir le client par e-mail</label>
        <button type="submit" className={secondary}>Ajouter la demande</button>
      </ActionForm>
    </section>
  );
}

function Steps({ project }: { project: Project }) {
  return (
    <section className={panel} aria-labelledby="etapes">
      <h2 id="etapes" className={h3}>Étapes et éléments</h2>
      <p className="mt-1 text-sm leading-relaxed text-[#b0a687]">Le pourcentage se calcule seul. Listez tous les éléments dès le début : en ajouter ensuite fait reculer la barre.</p>
      {project.steps.map((step) => (
        <div key={step.id} className="mt-6">
          <h3 className="font-semibold text-[#e4d7b0]">
            {step.name} <span className="font-normal text-[#b0a687]">{step.weight}&nbsp;%</span>
          </h3>
          <ul className="mt-1">
            {step.items.map((item) => (
              <li key={item.id} className="flex items-center gap-2 border-b border-[#e4d7b0]/10 py-1 text-sm">
                <span className="min-w-0 flex-1 break-words">{item.label}</span>
                <StatusSelect id={item.id} name={item.label} status={item.status} />
                <ActionButton action={() => deleteItem(item.id)} confirm={`Supprimer « ${item.label} » ?`} className="flex h-11 w-9 shrink-0 items-center justify-center text-[#b0a687] hover:text-white">
                  <span aria-hidden="true">✕</span>
                  <span className="sr-only">Supprimer {item.label}</span>
                </ActionButton>
              </li>
            ))}
          </ul>
          <ActionForm action={addItem.bind(null, step.id)} className="mt-2">
            <div className="flex gap-2">
              <input name="libelle" required maxLength={80} aria-label={`Nouvel élément : ${step.name}`} placeholder="Ajouter un élément" className={field} />
              <button type="submit" className={secondary}>Ajouter</button>
            </div>
          </ActionForm>
        </div>
      ))}
      <details className="mt-7 border-t border-[#e4d7b0]/15 pt-3">
        <summary className="min-h-11 cursor-pointer py-2.5 text-sm text-[#c8c48a]">Renommer les étapes ou changer leur poids</summary>
        <ActionForm action={saveSteps.bind(null, project.id)} className="mt-2">
          {project.steps.map((step) => (
            <div key={step.id} className="mt-2 flex items-center gap-2">
              <input name={`nom-${step.id}`} required maxLength={40} defaultValue={step.name} aria-label={`Nom de l’étape ${step.name}`} className={field} />
              <input name={`poids-${step.id}`} type="number" min={0} max={100} required defaultValue={step.weight} aria-label={`Poids de l’étape ${step.name}, sur 100`} className={`${field} max-w-20`} />
            </div>
          ))}
          <button type="submit" className={`${secondary} mt-3`}>Enregistrer les étapes</button>
        </ActionForm>
      </details>
    </section>
  );
}

export function ProjectAdmin({ project }: { project: Project }) {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      <div className="space-y-6">
        <Publish project={project} />
        <Updates project={project} />
      </div>
      <div className="space-y-6">
        <Requests project={project} />
        <Steps project={project} />
        <section className={panel} aria-labelledby="reglages">
          <h2 id="reglages" className={h3}>Réglages</h2>
          <ActionForm action={saveProject.bind(null, project.id)} className="mt-5">
            <ProjectFields project={project} />
            <button type="submit" className={`${secondary} mt-4`}>Enregistrer</button>
          </ActionForm>
          <div className="mt-6 flex flex-wrap gap-x-6 border-t border-[#e4d7b0]/15 pt-4">
            <ActionButton action={() => setArchived(project.id, !project.archived)} className={quiet}>{project.archived ? "Rouvrir au client" : "Archiver (le client n’y accède plus)"}</ActionButton>
            <ActionButton action={() => deleteProject(project.id)} confirm={`Supprimer définitivement le projet de ${project.client}, ses fichiers et ses messages ?`} className={quiet}>Supprimer le projet</ActionButton>
          </div>
        </section>
      </div>
    </div>
  );
}

export function InviteButton({ id, emails }: { id: string; emails: string[] }) {
  return (
    <ActionButton action={() => invite(id)} confirm={`Envoyer l’invitation à ${emails.join(", ")} ?`} className={secondary}>
      Inviter le client
    </ActionButton>
  );
}

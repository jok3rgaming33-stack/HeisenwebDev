import type { Metadata } from "next";
import Link from "next/link";
import { NewProject } from "@/components/espace/admin-forms";
import { EspaceShell } from "@/components/espace/shell";
import { requireAdmin } from "@/lib/espace/auth";
import { listProjects } from "@/lib/espace/projets";
import { progress } from "@/lib/projet";

export const metadata: Metadata = { title: "Gestion des projets | HeisenWeb", robots: { index: false } };

export default async function AdminPage() {
  const session = await requireAdmin();
  const projects = await listProjects(null);
  return (
    <EspaceShell session={session}>
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Projets</h1>
      {projects.length === 0 ? (
        <p className="mt-4 text-[#c4b896]">Aucun projet pour l’instant. Créez le premier ci-dessous.</p>
      ) : (
        <ul className="mt-6 divide-y divide-[#e4d7b0]/15 border-y border-[#e4d7b0]/15">
          {projects.map((project) => {
            const waiting = project.steps.flatMap((s) => s.items).filter((i) => i.status === "a-valider").length;
            return (
              <li key={project.id}>
                <Link href={`/espace-client/admin/${project.id}`} className="flex items-center justify-between gap-6 py-4 hover:text-white">
                  <span className="min-w-0">
                    <span className="block break-words text-lg font-semibold">{project.client}</span>
                    <span className="block text-sm text-[#b0a687]">
                      {project.title}
                      {waiting > 0 && ` · ${waiting} à valider`}
                      {project.archived && " · archivé"}
                    </span>
                  </span>
                  <span className="shrink-0 font-display text-2xl font-bold text-[#e4d7b0]">{progress(project.steps)}&nbsp;%</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      <div className="mt-10">
        <NewProject />
      </div>
    </EspaceShell>
  );
}

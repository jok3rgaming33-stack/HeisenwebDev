import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InviteButton, ProjectAdmin } from "@/components/espace/admin-forms";
import { EspaceShell } from "@/components/espace/shell";
import { secondary } from "@/components/project-parts";
import { requireAdmin } from "@/lib/espace/auth";
import { isId } from "@/lib/espace/db";
import { loadProject } from "@/lib/espace/projets";
import { progress } from "@/lib/projet";

export const metadata: Metadata = { title: "Gestion du projet | HeisenWeb", robots: { index: false } };

export default async function AdminProjetPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  const { id } = await params;
  const project = isId(id) ? await loadProject(id) : null;
  if (!project) notFound();
  return (
    <EspaceShell session={session}>
      <Link href="/espace-client/admin" className="text-sm text-[#c8c48a] hover:underline">
        <span aria-hidden="true">←</span> Tous les projets
      </Link>
      <div className="mb-8 mt-3 flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 className="break-words font-display text-3xl font-bold text-white sm:text-4xl">{project.client}</h1>
          <p className="mt-1 text-[#c4b896]">
            {project.title} · {progress(project.steps)}&nbsp;%{project.archived && " · archivé"}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href={`/espace-client/projets/${project.id}`} className={secondary}>
            Voir comme le client
          </Link>
          {!project.archived && <InviteButton id={project.id} emails={project.emails} />}
        </div>
      </div>
      <ProjectAdmin project={project} />
    </EspaceShell>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectSpace } from "@/components/espace/project-space";
import { EspaceShell } from "@/components/espace/shell";
import { canOpen, requireSession } from "@/lib/espace/auth";
import { loadProject } from "@/lib/espace/projets";

export const metadata: Metadata = { title: "Votre projet | HeisenWeb", robots: { index: false } };

export default async function ProjetPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireSession();
  const { id } = await params;
  // Même réponse pour un projet inexistant et pour celui d'un autre client.
  if (!(await canOpen(session, id))) notFound();
  const project = await loadProject(id);
  if (!project) notFound();
  return (
    <EspaceShell session={session}>
      <h1 className="sr-only">Espace projet : {project.title}</h1>
      {session.admin && (
        <p className="mb-6 text-sm text-[#c4b896]">
          Aperçu de ce que voit {project.client}, en lecture seule.{" "}
          <Link href={`/espace-client/admin/${project.id}`} className="text-[#c8c48a] underline underline-offset-4 hover:text-white">
            Revenir à la gestion
          </Link>
        </p>
      )}
      <ProjectSpace project={project} readOnly={session.admin} />
    </EspaceShell>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { EspaceShell } from "@/components/espace/shell";
import { requireSession } from "@/lib/espace/auth";
import { listProjects } from "@/lib/espace/projets";
import { progress } from "@/lib/projet";

export const metadata: Metadata = { title: "Vos projets | HeisenWeb", robots: { index: false } };

export default async function ProjetsPage() {
  const session = await requireSession();
  if (session.admin) redirect("/espace-client/admin");
  const projects = await listProjects(session.email);
  if (projects.length === 1) redirect(`/espace-client/projets/${projects[0].id}`);
  return (
    <EspaceShell session={session}>
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Vos projets</h1>
      {projects.length === 0 && <p className="mt-5 text-[#c4b896]">Aucun projet en cours pour cette adresse.</p>}
      <ul className="mt-6 divide-y divide-[#e4d7b0]/15 border-y border-[#e4d7b0]/15">
        {projects.map((project) => (
          <li key={project.id}>
            <Link href={`/espace-client/projets/${project.id}`} className="flex items-center justify-between gap-6 py-5 hover:text-white">
              <span className="text-lg font-semibold">{project.title}</span>
              <span className="shrink-0 font-display text-2xl font-bold text-[#e4d7b0]">{progress(project.steps)}&nbsp;%</span>
            </Link>
          </li>
        ))}
      </ul>
    </EspaceShell>
  );
}

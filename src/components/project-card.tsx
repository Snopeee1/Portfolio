import { ViewTransition } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ProjectCover } from "./project-cover";

/* The cover shares its transition name with the project page, so clicking it
   makes that same picture grow into place. */
export function ProjectCard({ project, wide = false, morph = false, headingLevel = 3 }: { project: Project; wide?: boolean; morph?: boolean; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="pc" data-wide={wide || undefined}>
      <Link href={`/work/${project.slug}`}>
        <ViewTransition name={morph ? `cover-${project.slug}` : undefined} share="morph" default="none"><div className="pc-pic"><ProjectCover project={project} wide={wide} /></div></ViewTransition>
        <div className="pc-title"><Heading className="display">{project.name}</Heading><ArrowUpRight size={24} strokeWidth={1.7} aria-hidden="true" /></div>
        <p>{project.subtitle}</p>
        <p className="pc-meta"><span>{project.status}</span></p>
      </Link>
    </article>
  );
}

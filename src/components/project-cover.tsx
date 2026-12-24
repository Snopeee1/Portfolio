import type { CSSProperties } from "react";
import type { Project } from "@/data/portfolio";
import { screens } from "@/data/screens";
import { lightOf } from "@/data/cases";
import { BrowserFrame, PhoneFrame } from "./screen-frame";
import { ProjectVisual } from "./project-visual";
import { RecoveryStill } from "./recovery-still";

/* A project's cover in a list: the real site in its brand's light, or the
   drawn cover when the project has no public site. */
export function ProjectCover({ project, wide = false }: { project: Project; wide?: boolean }) {
  if (project.visual === "recovery") return <RecoveryStill slug={project.slug} />;
  if (!screens[project.slug]) return <div className="pc-draw"><ProjectVisual project={project} /></div>;
  return (
    <div className="pc-cover" style={{ ["--light" as string]: lightOf(project.slug) } as CSSProperties}>
      <BrowserFrame slug={project.slug} name={project.name} sizes={wide ? "(max-width: 760px) 100vw, 1000px" : "(max-width: 760px) 100vw, 560px"} />
      <PhoneFrame slug={project.slug} name={project.name} />
    </div>
  );
}

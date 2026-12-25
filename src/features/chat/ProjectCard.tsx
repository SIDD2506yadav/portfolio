import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { projectPath } from "@content/projects/index.js";
import type { Project } from "@content/types.js";
import { ProjectPicture, tones } from "@/components/visuals/ProjectPicture";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to={projectPath(project.slug)}
      className={`tone ${tones[project.slug]} group flex items-center gap-3 sm:gap-4 rounded-panel p-3 pr-4`}
    >
      <div className="w-20 shrink-0 sm:w-28 overflow-hidden rounded-control">
        <ProjectPicture slug={project.slug} />
      </div>
      <div className="min-w-0">
        <p className="text-sm">{project.name}</p>
        <p className="mt-0.5 font-semibold leading-snug">{project.headline}</p>
      </div>
      <ArrowRight
        size={20}
        aria-hidden="true"
        className="ml-auto hidden shrink-0 transition-transform duration-base group-hover:translate-x-1 sm:block"
      />
    </Link>
  );
}

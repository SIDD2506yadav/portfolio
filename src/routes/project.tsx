import { findProject, projectPath } from "@content/projects/index.js";
import { NotFound } from "@/components/NotFound";
import { CaseStudy } from "@/features/case-study/CaseStudy";
import { notFoundMeta, pageMeta } from "@/lib/meta";
import type { Route } from "./+types/project";

export function meta({ params }: Route.MetaArgs) {
  const project = findProject(params.slug);
  if (!project) return notFoundMeta;
  return pageMeta({
    title: project.name,
    description: project.summary,
    path: projectPath(project.slug),
  });
}

export default function ProjectRoute({ params }: Route.ComponentProps) {
  const project = findProject(params.slug);
  // The key gives each project a fresh page, so demos never keep old state.
  return project ? (
    <CaseStudy key={project.slug} project={project} />
  ) : (
    <NotFound />
  );
}

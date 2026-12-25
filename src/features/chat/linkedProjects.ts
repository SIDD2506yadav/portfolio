import { projectPath, projects } from "@content/projects/index.js";
import type { Project } from "@content/types.js";

const MAX_CARDS = 2;

/**
 * The projects a reply links to or names, in order, for showing as cards.
 * Reading the reply means a card is always a real project and never costs a
 * second request.
 */
export function linkedProjects(reply: string, currentPath: string): Project[] {
  return projects
    .map((project) => ({
      project,
      position: reply.search(
        // The brackets are the Markdown link's own, so /work/a can't match /work/ab.
        new RegExp(
          `\\]\\(${projectPath(project.slug)}\\)|\\b${project.name}\\b`,
        ),
      ),
    }))
    .filter(
      ({ project, position }) =>
        position >= 0 && projectPath(project.slug) !== currentPath,
    )
    .sort((a, b) => a.position - b.position)
    .slice(0, MAX_CARDS)
    .map(({ project }) => project);
}

/** Hides the address of a link that is still being written. */
export const hideUnfinishedLink = (text: string): string =>
  text.replace(/\[([^\]\n]*)(\](\([^)\n]*)?)?$/, "$1");

import type { Project } from "../types.js";
import { koflip } from "./koflip.js";
import { lumino } from "./lumino.js";
import { multiTenancy } from "./multi-tenancy.js";
import { reactMigration } from "./react-migration.js";
import { soarCopilot } from "./soar-copilot.js";
import { workflowEditor } from "./workflow-editor.js";

/**
 * The order used wherever projects are listed. Complete products come first,
 * because they best show a client what could be built for them.
 */
export const projects: Project[] = [
  soarCopilot,
  koflip,
  lumino,
  workflowEditor,
  reactMigration,
  multiTenancy,
];

export function findProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const projectPath = (slug: string) => `/work/${slug}`;

/** Every public page, used for pre-building and the sitemap. */
export const pagePaths = [
  "/",
  "/work",
  ...projects.map(({ slug }) => projectPath(slug)),
];

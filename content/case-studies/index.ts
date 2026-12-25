import type { CaseStudySection } from "../types.js";
import { koflipCaseStudy } from "./koflip.js";
import { luminoCaseStudy } from "./lumino.js";
import { multiTenancyCaseStudy } from "./multi-tenancy.js";
import { reactMigrationCaseStudy } from "./react-migration.js";
import { soarCopilotCaseStudy } from "./soar-copilot.js";
import { workflowEditorCaseStudy } from "./workflow-editor.js";

/** The story told on each project's page, by project slug. */
export const caseStudies: Record<string, CaseStudySection[]> = {
  "soar-copilot": soarCopilotCaseStudy,
  koflip: koflipCaseStudy,
  lumino: luminoCaseStudy,
  "workflow-editor": workflowEditorCaseStudy,
  "react-migration": reactMigrationCaseStudy,
  "multi-tenancy": multiTenancyCaseStudy,
};

/**
 * Shapes for the career facts in this folder.
 *
 * Everything in content/ is plain data: no React, no path aliases. The site,
 * the chat prompt and the sitemap all read it, and the chat runs as a Node ES
 * module on Vercel, so relative imports need a ".js" extension.
 *
 * Highlights may mark a key phrase with **double asterisks**.
 */
export type Period = { start: string; end: string };

export type Metric = { value: string; label: string };

export type Project = {
  slug: string;
  name: string;
  /** Fits on a playbook node. */
  shortName: string;
  category: string;
  /** What it is, for someone who doesn't work in software. */
  headline: string;
  /** Who it was built for, e.g. "Devo". */
  organisation: string;
  /** What Siddhartha did, stated so that shared work is never overclaimed. */
  contribution: string;
  /** The need behind the work, in a client's terms. */
  problem: string;
  summary: string;
  highlights: string[];
  stack: string[];
  metrics: Metric[];
  period?: Period;
  liveUrl?: string;
};

export type Role = {
  company: string;
  title: string;
  location: string;
  period: Period;
  /** One plain sentence, for the homepage. */
  summary: string;
  highlights: string[];
};

/** Something a client could hire Siddhartha for, backed by real projects. */
export type Service = {
  id: string;
  name: string;
  /** Fits on a playbook node, e.g. "Shopify app". */
  shortName: string;
  /** How a client would say it, e.g. "An AI assistant". */
  need: string;
  summary: string;
  projectSlugs: string[];
};

export type SkillGroup = { name: string; skills: string[] };

/** Interactive pieces a case study can include. The site maps each to a component. */
export type DemoId =
  | "request-trace"
  | "query-approval"
  | "form-renderer"
  | "context-budget"
  | "deal-explorer"
  | "event-router"
  | "workflow-canvas"
  | "bundle-split"
  | "tenant-view";

export type CaseStudyBlock =
  | { kind: "text"; paragraphs: string[] }
  | { kind: "points"; items: { title: string; text: string }[] }
  | {
      kind: "decisions";
      items: { choice: string; insteadOf: string; because: string }[];
    }
  | {
      kind: "comparison";
      items: { name: string; verdict: string; text?: string }[];
    }
  | { kind: "lists"; groups: { title: string; items: string[] }[] }
  | { kind: "demo"; demo: DemoId };

export type CaseStudySection = {
  id: string;
  title: string;
  blocks: CaseStudyBlock[];
};

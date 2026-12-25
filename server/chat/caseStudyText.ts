import type { CaseStudyBlock, CaseStudySection } from "../../content/types.js";

const bullets = (items: string[]) => items.map((item) => `- ${item}`);

function blockLines(block: CaseStudyBlock): string[] {
  switch (block.kind) {
    case "text":
      return block.paragraphs;
    case "points":
      return bullets(block.items.map(({ title, text }) => `${title}: ${text}`));
    case "decisions":
      return bullets(
        block.items.map(
          ({ choice, insteadOf, because }) =>
            `${choice}, instead of ${insteadOf}. ${because}`,
        ),
      );
    case "comparison":
      return bullets(
        block.items.map(({ name, verdict, text }) =>
          [`${name}: ${verdict}.`, text].filter(Boolean).join(" "),
        ),
      );
    case "lists":
      return bullets(
        block.groups.map(({ title, items }) => `${title}: ${items.join("; ")}`),
      );
    case "demo":
      // Interactive, so there is nothing to read.
      return [];
  }
}

/** A project page's story as plain text, for the assistant to read. */
export function caseStudyText(sections: CaseStudySection[]): string {
  return sections
    .map(({ title, blocks }) =>
      [`${title}:`, ...blocks.flatMap(blockLines)].join("\n"),
    )
    .join("\n");
}

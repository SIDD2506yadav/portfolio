import type { ReactNode } from "react";
import { CopilotDemo } from "@/components/visuals/CopilotDemo";
import { KoflipScene } from "@/components/visuals/KoflipScene";
import { ProjectPicture } from "@/components/visuals/ProjectPicture";
import { StoreDemo } from "@/components/visuals/StoreDemo";

/** Projects with a full product view. The others open with their picture. */
const views: Record<string, { view: ReactNode; note: string }> = {
  "soar-copilot": {
    view: <CopilotDemo />,
    note: "Try it: approve or reject. A recreation with sample data.",
  },
  koflip: {
    view: <KoflipScene />,
    note: "The website is real. The property card is a recreation with made-up numbers.",
  },
  lumino: {
    view: <StoreDemo />,
    note: "Try it: add something to the bag. A recreation with a sample shop.",
  },
};

export const wideViews = ["koflip"];

export function ProjectVisual({ slug }: { slug: string }) {
  const { view, note } = views[slug] ?? {};
  if (!view) return <ProjectPicture slug={slug} />;
  return (
    <>
      {view}
      <p className="mt-8 text-muted">{note}</p>
    </>
  );
}

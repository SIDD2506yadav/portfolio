import { WorkIndex } from "@/features/work/WorkIndex";
import { pageMeta } from "@/lib/meta";

export default WorkIndex;

export const meta = () =>
  pageMeta({
    title: "Work",
    description:
      "AI agents, web platforms, Shopify apps and interactive editors built by Siddhartha.",
    path: "/work",
  });

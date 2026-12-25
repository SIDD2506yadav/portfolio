import type { ComponentType } from "react";
import type { DemoId } from "@content/types.js";
import { BundleSplitDemo } from "./demos/BundleSplitDemo";
import { ContextBudgetDemo } from "./demos/ContextBudgetDemo";
import { DealExplorerDemo } from "./demos/DealExplorerDemo";
import { EventRouterDemo } from "./demos/EventRouterDemo";
import { FormRendererDemo } from "./demos/FormRendererDemo";
import { QueryApprovalDemo } from "./demos/QueryApprovalDemo";
import { RequestTraceDemo } from "./demos/RequestTraceDemo";
import { TenantViewDemo } from "./demos/TenantViewDemo";
import { WorkflowCanvasDemo } from "./demos/WorkflowCanvasDemo";

export const demos: Record<DemoId, ComponentType> = {
  "request-trace": RequestTraceDemo,
  "query-approval": QueryApprovalDemo,
  "form-renderer": FormRendererDemo,
  "context-budget": ContextBudgetDemo,
  "deal-explorer": DealExplorerDemo,
  "event-router": EventRouterDemo,
  "workflow-canvas": WorkflowCanvasDemo,
  "bundle-split": BundleSplitDemo,
  "tenant-view": TenantViewDemo,
};

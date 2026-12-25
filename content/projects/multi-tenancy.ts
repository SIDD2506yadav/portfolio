import type { Project } from "../types.js";

// Keep this general. The internal design is Devo's and must not be described here.
export const multiTenancy: Project = {
  slug: "multi-tenancy",
  name: "MSSP multi-tenancy",
  shortName: "Multi-tenancy",
  category: "Platform engineering",
  headline: "One place to manage many customers, with their data kept apart",
  organisation: "Devo",
  contribution: "Team project. Rewrote the commands and playbook modules",
  problem:
    "Parent organisations needed to manage many child tenants without mixing their data.",
  summary:
    "Central management for parent organisations, with a combined view across child tenants whose data stays separate.",
  highlights: [
    "Rewrote the commands and playbook modules to work with each customer's own service.",
    "Parent organisations manage their child tenants centrally and see aggregated data.",
  ],
  stack: ["Scala", "Kubernetes", "PostgreSQL"],
  metrics: [{ value: "80+", label: "customers supported" }],
};

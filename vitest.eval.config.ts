import { defineConfig } from "vitest/config";

/** Kept apart from the unit tests, because these use the real AI. */
export default defineConfig({ test: { include: ["server/**/*.eval.ts"] } });

import { copyFile } from "node:fs/promises";
import path from "node:path";
import type { Config } from "@react-router/dev/config";
import { pagePaths } from "./content/projects/index.js";

export default {
  appDirectory: "src",
  // Every page is pre-built as HTML. There is no server to run.
  ssr: false,
  prerender: [...pagePaths, "/sitemap.xml", "/llms.txt"],
  async buildEnd({ reactRouterConfig }) {
    // Vercel serves 404.html, with a 404 status, for any unknown address.
    const client = path.join(reactRouterConfig.buildDirectory, "client");
    await copyFile(path.join(client, "__spa-fallback.html"), path.join(client, "404.html"));
  },
} satisfies Config;

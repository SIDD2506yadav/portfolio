// Serves build/client the way Vercel does: folder pages, redirects from
// vercel.json, and 404.html with a 404 status for unknown addresses.
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";

const root = path.resolve("build/client");
const { redirects } = JSON.parse(await readFile("vercel.json", "utf8"));
const types = {
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
};

async function readPage(pathname) {
  const file = path.join(root, pathname);
  if (!file.startsWith(root)) return null;
  for (const candidate of [file, path.join(file, "index.html")]) {
    try {
      return { body: await readFile(candidate), type: types[path.extname(candidate)] };
    } catch {
      // Not a file. Try the next candidate.
    }
  }
  return null;
}

createServer(async (request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  const redirect = redirects.find(({ source }) => source === pathname);
  if (redirect) {
    response.writeHead(308, { location: redirect.destination }).end();
    return;
  }
  const page = await readPage(pathname);
  response.writeHead(page ? 200 : 404, {
    "content-type": page ? (page.type ?? "application/octet-stream") : types[".html"],
  });
  response.end(page?.body ?? (await readFile(path.join(root, "404.html"))));
}).listen(4173);

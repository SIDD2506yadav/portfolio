// Draws public/og-preview.png, the picture shown when a link to the site is
// shared. Run `npm run share-image` after changing it. Needs Google Chrome.
import { readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const font = await readFile(
  "node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  "base64",
);

const koflip = await readFile("public/koflip-home.webp", "base64");

const html = `<!doctype html><style>
  @font-face { font-family: Geist; src: url(data:font/woff2;base64,${font}); font-weight: 100 900 }
  * { box-sizing: border-box; margin: 0 }
  body { width: 1200px; height: 630px; position: relative; overflow: hidden; color: #101214;
    background: #fcfbf9; font-family: Geist; text-align: center }
  h1 { padding-top: 46px; font-size: 92px; font-weight: 600; line-height: .98; letter-spacing: -0.045em }
  p { margin-top: 18px; font-size: 29px; font-weight: 500; color: #5c5a58 }
  main { position: absolute; inset: 318px 0 0; display: grid; grid-template-columns: 1fr 1.5fr 1fr }
  img { position: absolute; left: 270px; top: 40px; width: 660px; border-radius: 16px;
    box-shadow: 0 30px 60px -14px rgb(0 0 0 / .45) }
  svg { position: absolute; top: 60px; filter: drop-shadow(0 14px 18px rgb(0 0 0 / .25)) }
</style>
<h1>Bring me the idea.<br>I'll build the whole thing.</h1>
<p>Siddhartha, full-stack engineer</p>
<main>
  <div style="background:#203fd1"></div><div style="background:#e9825c"></div><div style="background:#96d9ae"></div>
  <svg style="left:44px" width="200" height="230" fill="#fff">
    <path fill="#9fb0ff" d="M34 50h5v130h-5z"/>
    <rect width="190" height="58" rx="15"/><rect y="86" width="190" height="58" rx="15" fill="#ff7a3c"/><rect y="172" width="190" height="58" rx="15"/>
    <circle cx="36" cy="29" r="12" fill="#203fd1"/><circle cx="36" cy="115" r="12"/><circle cx="36" cy="201" r="12" fill="#203fd1"/>
  </svg>
  <img src="data:image/webp;base64,${koflip}" alt="">
  <svg style="left:966px" width="190" height="300">
    <rect width="186" height="330" rx="30" fill="#0e1e16"/><rect x="11" y="11" width="164" height="330" rx="20" fill="#fff"/>
    <path fill="#ffd45c" d="M11 31a20 20 0 0 1 20-20h124a20 20 0 0 1 20 20v18H11z"/>
    <rect x="25" y="66" width="136" height="130" rx="16" fill="#f3c9b5"/>
    <path fill="#b7522d" d="M80 88h26c0 13 23 19 23 46 0 18-13 28-36 28s-36-10-36-28c0-27 23-33 23-46z"/>
    <rect x="25" y="212" width="136" height="40" rx="20" fill="#0e1e16"/>
  </svg>
</main>`;

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(async () => {
  await document.fonts.ready;
  await document.querySelector("img").decode();
});
await page.screenshot({ path: "public/og-preview.png" });
await browser.close();

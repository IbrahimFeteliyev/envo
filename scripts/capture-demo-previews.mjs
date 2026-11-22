// Captures the demo card previews: public/demos/previews/<id>-<locale>.jpg
//
// The cards on the home page and the demo gallery show a screenshot of each
// demo page (1280px wide, `previewHeight` tall — see `demoMeta` in
// src/content/meta.ts). Re-run this after changing a demo.
//
// Usage (against a production build, so the dev indicator is not captured):
//   npm run build && npm start              # in another terminal
//   npm i --no-save playwright-core         # once
//   node scripts/capture-demo-previews.mjs [baseUrl] [chromePath]
//
// Defaults: baseUrl http://localhost:3000, Chrome from its default Windows path.

import { mkdirSync } from "node:fs";
import { chromium } from "playwright-core";

const base = process.argv[2] ?? "http://localhost:3000";
const chrome = process.argv[3] ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

// Keep in sync with src/content/{az,en,ru}/demos.ts and src/content/meta.ts.
const demos = [
  { id: "language-school", height: 2400, paths: { az: "/demolar/dil-kursu", en: "/en/demos/language-school", ru: "/ru/demo/yazykovaya-shkola" } },
  { id: "course-platform", height: 800, paths: { az: "/demolar/kurs-idareetme-sistemi", en: "/en/demos/course-management-system", ru: "/ru/demo/sistema-upravleniya-kursami" } },
  { id: "lift-rental", height: 2400, paths: { az: "/demolar/texnika-icaresi", en: "/en/demos/equipment-rental", ru: "/ru/demo/arenda-spectehniki" } },
];

const outDir = "public/demos/previews";
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ executablePath: chrome });
for (const demo of demos) {
  for (const [locale, path] of Object.entries(demo.paths)) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: "networkidle" });
    // Scroll through once so lazy images and in-view reveals load, then go back to the top.
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < Math.min(total, demo.height + 900); y += 600) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(150);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    // Make the Envo demo bar (first child of <main>) invisible but keep its 56px, so sticky
    // headers inside the demo stay in place and the bar's button glow doesn't bleed into the shot.
    await page.evaluate(() => document.querySelector("main > :first-child")?.setAttribute("style", "visibility:hidden"));
    await page.waitForTimeout(800);
    // The demo starts right below the bar.
    const top = await page.evaluate(() => {
      const el = document.querySelector("main > .isolate");
      return el ? el.getBoundingClientRect().top + window.scrollY : 56;
    });
    const file = `${outDir}/${demo.id}-${locale}.jpg`;
    await page.screenshot({
      path: file,
      type: "jpeg",
      quality: 82,
      fullPage: true,
      clip: { x: 0, y: top, width: 1280, height: demo.height },
      animations: "disabled",
    });
    console.log(`${file}`);
    await ctx.close();
  }
}
await browser.close();

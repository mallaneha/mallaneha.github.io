// Link-preview cards (1200 × 630 PNG) for each published post: public/og/<slug>.png.
// The post page uses its card when the file exists, else the site card public/og.png.
// Run after publishing or retitling a post: npm run og   (one post: npm run og -- <slug>)
// Uses Playwright's Chromium (already installed for the visual tests); no server needed.
import { chromium } from "@playwright/test";
import { mkdir, readdir, readFile } from "node:fs/promises";
import { basename } from "node:path";

const SRC = "src/content/writing";
const OUT = "public/og";
const only = process.argv[2];

// Minimal frontmatter reader: the few scalar fields and the tags list the card needs.
function frontmatter(text) {
  const block = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const field = (key) => {
    const raw = block.match(new RegExp(`^${key}:\\s*(.+)$`, "m"))?.[1]?.trim();
    if (raw === undefined) return undefined;
    if (raw.startsWith('"')) return JSON.parse(raw);
    if (raw.startsWith("'")) return raw.slice(1, -1).replace(/''/g, "'");
    return raw;
  };
  const tags = (field("tags") ?? "[]")
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  return {
    title: field("title"),
    draft: field("draft") !== "false", // drafts are the default (src/content.config.ts)
    date: new Date(field("date")),
    tags,
  };
}

const esc = (s) =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );

// Same look as public/og.png: light grey ground, entity-tag chips.
const chipColors = [
  ["#f6e6d6", "#8a4a0b"], // ORG orange
  ["#e0f0e3", "#1e6b34"], // LAW green
  ["#dde9f6", "#0b4f8a"], // PERSON blue
];

function card({ title, date, tags }) {
  const chips = tags
    .slice(0, 3)
    .map((t, i) => {
      const [bg, fg] = chipColors[i % chipColors.length];
      return `<span class="tag" style="background:${bg};color:${fg}">${esc(t)}</span>`;
    })
    .join("");
  const when = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; }
  body {
    background: #f7f7f7; color: #111;
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    padding: 72px 88px; display: flex; flex-direction: column; justify-content: space-between;
  }
  .mono { font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace; }
  .tags { display: flex; gap: 12px; min-height: 40px; }
  .tag { font: 600 22px/1 ui-monospace, "SF Mono", Menlo, Consolas, monospace; text-transform: uppercase;
    letter-spacing: 0.02em; padding: 9px 14px; border-radius: 8px; }
  h1 { font-size: 68px; font-weight: 600; line-height: 1.12; letter-spacing: -0.02em;
    max-width: 1024px; text-wrap: balance; }
  .foot { display: flex; align-items: center; justify-content: space-between; }
  .who { display: inline-flex; align-items: baseline; gap: 12px; background: #dde9f6; border-radius: 10px;
    padding: 10px 16px; font-size: 34px; font-weight: 500; letter-spacing: -0.01em; }
  .who small { font: 600 18px/1 ui-monospace, "SF Mono", Menlo, Consolas, monospace; color: #0b4f8a; }
  .when { font-size: 26px; color: #555; }
</style></head><body>
  <div class="tags">${chips}</div>
  <h1>${esc(title)}</h1>
  <div class="foot">
    <span class="who">Neha Malla <small>PERSON</small></span>
    <span class="when">nehamalla.com · ${when}</span>
  </div>
</body></html>`;
}

const files = (await readdir(SRC)).filter((f) => f.endsWith(".md")).sort();
const posts = [];
for (const f of files) {
  const slug = basename(f, ".md");
  if (only && slug !== only) continue;
  const data = frontmatter(await readFile(`${SRC}/${f}`, "utf8"));
  if (data.draft || !data.title) continue;
  posts.push({ slug, ...data });
}
if (only && posts.length === 0) {
  console.error(`No published post "${only}" in ${SRC}`);
  process.exit(1);
}

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
for (const post of posts) {
  await page.setContent(card(post));
  // Long titles: shrink until the card has no overflow.
  await page.evaluate(() => {
    const h1 = document.querySelector("h1");
    let size = 68;
    while (document.body.scrollHeight > 630 && size > 40) {
      size -= 2;
      h1.style.fontSize = `${size}px`;
    }
  });
  await page.screenshot({ path: `${OUT}/${post.slug}.png` });
  console.log(`${OUT}/${post.slug}.png`);
}
await browser.close();

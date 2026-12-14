// One-off import: turns the WordPress pages of bevolunteer.org into Markdown in src/,
// and copies their images into src/assets/img/.
// Run: curl -s "<API below>" -o /tmp/pages.json && npm run import-wordpress -- /tmp/pages.json
// (the site's firewall refuses Node's own fetch; curl works). Pages already in src/ are kept.
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import TurndownService from "turndown";

// API: https://bevolunteer.org/wp-json/wp/v2/pages?per_page=100&_fields=slug,title,content,modified,link
const MAP = {
  concept: ["concept", "/about-bevolunteer/concept/"],
  history: ["history", "/about-bevolunteer/history/"],
  statutes: ["statutes", "/about-bevolunteer/statutes/"],
  "rules-and-regulations": ["rules", "/about-bevolunteer/statutes/rules-and-regulations/"],
  donate: ["donate", "/donate/"],
  "become-a-member": ["join", "/become-a-member/"],
  media: ["media", "/media/"],
};
const IMG_DIR = "src/assets/img";
fs.mkdirSync(IMG_DIR, { recursive: true });

// WordPress serves resized copies (name-300x200.jpg); take the original.
// Gallery images have no original copy: then keep the size the page showed.
export function localImage(src) {
  const shown = src.split("?")[0].replace(/^https?:\/\/(www\.)?/, "https://");
  const full = shown.replace(/-\d+x\d+(\.\w+)$/, "$1");
  const name = full.split("/").pop();
  const file = `${IMG_DIR}/${name}`;
  for (const url of new Set([full, shown])) {
    if (fs.existsSync(file)) break;
    try { execFileSync("curl", ["-sfL", "-A", "Mozilla/5.0", "-o", file, url]); } catch { fs.rmSync(file, { force: true }); }
  }
  if (!fs.existsSync(file)) { console.warn(`missing image ${src}`); return src; }
  return `/assets/img/${name}`;
}

const td = new TurndownService({ headingStyle: "atx", bulletListMarker: "-" });
td.remove(["script", "style"]);
// An image with its caption becomes a figure; a lone image keeps its alt text.
td.addRule("figure", {
  filter: (n) => n.nodeName === "FIGURE" || (n.nodeName === "DIV" && /wp-caption/.test(n.className)),
  replacement: (c, n) => {
    const img = n.querySelector("img");
    if (!img) return c;
    const cap = (n.querySelector("figcaption, .wp-caption-text")?.textContent || img.alt || "").trim();
    return `\n\n<figure><img src="${localImage(img.getAttribute("src"))}" alt="${cap.replace(/"/g, "&quot;")}" loading="lazy"><figcaption>${cap}</figcaption></figure>\n\n`;
  },
});
td.addRule("img", {
  filter: "img",
  replacement: (_c, n) => `![${(n.alt || "").trim()}](${localImage(n.getAttribute("src"))})`,
});
// A link around an image only points to the bigger copy: keep the image.
td.addRule("imglink", {
  filter: (n) => n.nodeName === "A" && n.children.length === 1 && n.firstElementChild.nodeName === "IMG",
  replacement: (c) => c,
});

const dead = [];
const pages = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
for (const p of pages) {
  if (!MAP[p.slug]) continue;
  const [name, permalink] = MAP[p.slug];
  const file = `src/${name}.md`;
  if (fs.existsSync(file)) { console.log(`keep ${file}`); continue; }
  const md = td.turndown(p.content.rendered)
    // The old wiki redirects to the login: keep the words, drop the link.
    .replace(/\[([^\]]+)\]\((https?:\/\/(?:www\.)?bewelcome\.org\/wiki\/[^ )]+)(?: "[^"]*")?\)/g, (_m, t, u) => (dead.push(u), t))
    .replace(/https?:\/\/(www\.)?bevolunteer\.org\/wp-content\//g, "https://bevolunteer.org/wp-content/")
    .replace(/https?:\/\/(www\.)?bevolunteer\.org\/(?!wp-content)/g, "/")
    .replace(/\*\*(.+?)\s*\n\*\*/g, "**$1**")
    .replace(/[  ]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  const title = p.title.rendered.replace(/&#8217;/g, "'").replace(/&amp;/g, "&");
  fs.writeFileSync(file, `---\ntitle: "${title}"\npermalink: ${permalink}\nwordpress: ${p.link}\nimported: ${p.modified.slice(0, 10)}\n---\n\n${md}\n`);
  console.log(`wrote ${file}`);
}
if (dead.length) console.log(`${dead.length} dead wiki links kept as text`);

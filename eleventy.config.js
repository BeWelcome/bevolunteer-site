import path from "node:path";

// PREVIEW=1 writes relative links ending in index.html, so the built site
// also works opened from disk or from a sub-folder (the GitHub Pages preview at
// bewelcome.github.io/bevolunteer-site/). It also shows the preview banner and noindex.
const PREVIEW = process.env.PREVIEW === "1";

export default function (cfg) {
  cfg.addPassthroughCopy("src/assets");
  cfg.addPassthroughCopy("src/files");
  cfg.addGlobalData("layout", "base.njk");
  cfg.addGlobalData("preview", PREVIEW);

  if (PREVIEW) {
    cfg.addTransform("relative-links", function (html) {
      if (!this.page.outputPath?.endsWith(".html")) return html;
      const from = path.posix.dirname(this.page.url.endsWith("/") ? this.page.url + "x" : this.page.url);
      return html.replace(/(href|src)="\/(?!\/)([^"#]*)(#[^"]*)?"/g, (m, attr, p, hash = "") => {
        let target = "/" + p;
        if (target.endsWith("/")) target += "index.html";
        let rel = path.posix.relative(from, target) || "index.html";
        return `${attr}="${rel}${hash}"`;
      });
    });
  }
  return { dir: { input: "src", output: "_site" }, markdownTemplateEngine: "njk" };
}

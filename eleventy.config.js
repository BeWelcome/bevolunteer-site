import path from "node:path";

// PREVIEW=1 writes relative links ending in index.html, so the built site
// also works opened from disk or from a sub-folder (the GitHub Pages preview at
// bewelcome.github.io/bevolunteer-site/). It also shows the preview banner and noindex.
// The live build (bevolunteer.org) runs without it.
const LANGS = ["en", "fr", "es", "de"];
// Pages that exist in every language. To translate another one, add src/<lang>/<page>.md and its URL here.
const TRANSLATED = ["/", "/about-bevolunteer/board-of-directors/", "/general-assembly/", "/reports/", "/media/", "/become-a-member/", "/donate/", "/contact-us/", "/disclaimer/"];
const PREVIEW = process.env.PREVIEW === "1";

export default function (cfg) {
  cfg.addPassthroughCopy("src/assets");
  cfg.addPassthroughCopy("src/files");
  // The PDFs of the old WordPress site, at their old URLs, so links from elsewhere keep working.
  cfg.addPassthroughCopy("src/wp-content");
  cfg.addGlobalData("layout", "base.njk");
  cfg.addGlobalData("preview", PREVIEW);
  cfg.addGlobalData("lang", "en");
  cfg.addGlobalData("langs", LANGS);

  // Links: a page that exists in the reader's language gets its prefix, the others stay in English.
  const isTranslated = (url) => TRANSLATED.includes(url.split("#")[0]);
  const loc = (url, lang) => (lang !== "en" && isTranslated(url) ? `/${lang}${url}` : url);
  cfg.addFilter("loc", loc);
  cfg.addFilter("isTranslated", isTranslated);
  cfg.addFilter("stripLang", (url) => (url || "/").replace(/^\/(fr|es|de)(?=\/)/, ""));
  cfg.addFilter("gaName", (name, t) => name && name.replace("Extraordinary General Assembly", t.ega).replace("General Assembly", t.ga_name));
  // "The {ga} meets" + { ga: [text, url] } becomes a sentence with links
  cfg.addFilter("fill", (text, links, lang) => text.replace(/\{(\w+)\}/g, (m, k) => `<a href="${loc(links[k][1], lang)}">${links[k][0]}</a>`));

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

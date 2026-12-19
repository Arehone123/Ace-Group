// Writes dist/sitemap.xml from the prerendered pages, so the sitemap always
// matches what was built. Pages marked noindex (such as 404) are left out.
// Runs after `vite-react-ssg build` (see the "build" script in package.json).
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const SITE_URL = "https://acetheacademia.org";
const dist = fileURLToPath(new URL("../dist", import.meta.url));

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "assets" ? [] : htmlFiles(path);
    return name.endsWith(".html") ? [path] : [];
  });
}

const urls = htmlFiles(dist)
  .filter((file) => !/<meta[^>]+name="robots"[^>]+noindex/i.test(readFileSync(file, "utf8")))
  .map((file) => {
    const route = relative(dist, file).split(sep).join("/").replace(/\.html$/, "");
    return route === "index" ? "/" : `/${route.replace(/\/index$/, "")}`;
  })
  .sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)));

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((path) => `  <url><loc>${SITE_URL}${path === "/" ? "/" : path}</loc></url>`).join("\n") +
  "\n</urlset>\n";

writeFileSync(join(dist, "sitemap.xml"), xml);
console.log(`sitemap.xml: ${urls.length} URLs`);

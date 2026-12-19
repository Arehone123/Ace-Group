// Checks the built site in dist/ for problems that are easy to reintroduce:
// wrong domains, missing or duplicate page titles, broken internal links,
// dead buttons, outdated wording and a sitemap that doesn't match the pages.
// Run after a build: `npm run build && npm run check`. Exits 1 on any failure.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const SITE_URL = "https://acetheacademia.org";
const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");

// Text that must not appear anywhere in the built pages.
const BANNED = [
  ["acesoftwares.tech/divisions", "old division URL"],
  ["securepay.ikhokha.com", "old payment link"],
  ["R720", "old bootcamp price"],
  ["29 August", "old bootcamp date"],
  ["Now enrolling", "unscheduled programme shown as running"],
  ["Pay Now", "payment button"],
  ["Ace Group", "old company name"],
  ["Group of Companies", "old company name"],
  ["Co-founder &amp; Lead Tutor", "wrong role"],
  ["acetheacademia@gmail.com", "old email"],
  ["viewAsMember", "LinkedIn tracking parameter"],
  ["undefined", "missing value"],
];

let failures = 0;
let passes = 0;
const fail = (msg) => {
  failures += 1;
  console.log(`  FAIL ${msg}`);
};
const check = (ok, msg) => (ok ? (passes += 1) : fail(msg));

if (!existsSync(dist)) {
  console.error("dist/ not found. Run `npm run build` first.");
  process.exit(1);
}

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "assets" ? [] : htmlFiles(path);
    return name.endsWith(".html") ? [path] : [];
  });
}

const toRoute = (file) => {
  const route = relative(dist, file).split(sep).join("/").replace(/\.html$/, "");
  return route === "index" ? "/" : `/${route.replace(/\/index$/, "")}`;
};

const pages = htmlFiles(dist).map((file) => ({ file, route: toRoute(file), html: readFileSync(file, "utf8") }));
const routes = new Set(pages.map((p) => p.route));
const meta = (html, attr, name) =>
  html.match(new RegExp(`<meta[^>]*${attr}="${name}"[^>]*content="([^"]*)"`, "i"))?.[1] ??
  html.match(new RegExp(`<meta[^>]*content="([^"]*)"[^>]*${attr}="${name}"`, "i"))?.[1];

const titles = new Map();

for (const { route, html } of pages) {
  console.log(route);
  const noindex = /<meta[^>]+name="robots"[^>]+noindex/i.test(html);
  const title = html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1];
  check(Boolean(title), `${route}: missing <title>`);
  if (!noindex) {
    check(!titles.has(title), `${route}: title also used on ${titles.get(title)}`);
    titles.set(title, route);
  }
  check(Boolean(meta(html, "name", "description")), `${route}: missing meta description`);
  check((html.match(/<h1[\s>]/g) || []).length === 1, `${route}: should have exactly one <h1>`);

  const canonicals = [...html.matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/gi)].map((m) => m[1]);
  if (noindex) {
    check(canonicals.length === 0, `${route}: noindex page should have no canonical`);
  } else {
    const expected = route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;
    check(canonicals.length === 1 && canonicals[0] === expected, `${route}: canonical should be ${expected}, found ${canonicals.join(", ") || "none"}`);
    check(meta(html, "property", "og:url") === expected, `${route}: og:url should be ${expected}`);
    check(meta(html, "property", "og:image")?.startsWith(`${SITE_URL}/`), `${route}: og:image should be on ${SITE_URL}`);
  }

  for (const [text, why] of BANNED) check(!html.includes(text), `${route}: contains "${text}" (${why})`);

  // Links: no empty or missing hrefs, and every internal link must resolve.
  check(!/<a(?=[\s>])(?![^>]*\shref=)[^>]*>/i.test(html), `${route}: link without href`);
  check(!/href="(|#|null)"/.test(html), `${route}: empty link target`);
  for (const [, href] of html.matchAll(/<a[^>]*\shref="([^"]+)"/gi)) {
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const [path, hash] = href.split("#");
    const target = path.replace(/\/$/, "") || "/";
    check(routes.has(target), `${route}: link to missing page ${href}`);
    if (hash) {
      const targetHtml = pages.find((p) => p.route === target)?.html ?? "";
      check(targetHtml.includes(`id="${hash}"`), `${route}: link to missing anchor ${href}`);
    }
  }

  // Images must have alt text (empty alt is allowed for decoration).
  for (const [tag] of html.matchAll(/<img[^>]*>/gi)) check(/\salt="/.test(tag), `${route}: image without alt: ${tag.slice(0, 80)}`);
}

// Sitemap must list exactly the indexable pages.
const sitemapPath = join(dist, "sitemap.xml");
check(existsSync(sitemapPath), "dist/sitemap.xml is missing");
if (existsSync(sitemapPath)) {
  const listed = new Set(
    [...readFileSync(sitemapPath, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE_URL, "") || "/"),
  );
  const indexable = pages.filter((p) => !/<meta[^>]+name="robots"[^>]+noindex/i.test(p.html)).map((p) => p.route);
  for (const r of indexable) check(listed.has(r), `sitemap is missing ${r}`);
  for (const r of listed) check(indexable.includes(r), `sitemap lists ${r}, which is not an indexable page`);
}

check(existsSync(join(dist, "404.html")), "dist/404.html is missing");
const robots = readFileSync(join(dist, "robots.txt"), "utf8");
check(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`), "robots.txt should point to the sitemap on the main domain");

// No server-only code or old integrations in the JavaScript bundle.
const assets = join(dist, "assets");
for (const name of readdirSync(assets).filter((n) => n.endsWith(".js"))) {
  const js = readFileSync(join(assets, name), "utf8");
  check(!js.includes("process.env"), `${name}: uses process.env, which does not exist in the browser`);
  check(!js.includes("supabase"), `${name}: includes Supabase`);
}

console.log(`\n${passes} passed, ${failures} failed`);
process.exit(failures ? 1 : 0);

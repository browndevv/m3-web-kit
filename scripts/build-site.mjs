import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { metadata, siteOrigin } from "../docs/metadata.js";

const template = await readFile("dist/index.html", "utf8");
const escape = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const urls = [];

// Serve distinct metadata on direct requests, before the client router runs.
for (const [path, page] of metadata) {
  const file = path === "/" ? "dist/index.html" : `dist${path}.html`;
  const html = template.replace(
    /<title>.*?<\/title>\s*<meta name="description"[^>]*>\s*<link rel="canonical"[^>]*>/,
    `<title>${escape(page.title)}</title>
    <meta name="description" content="${escape(page.description)}" />
    <link rel="canonical" href="${page.canonical}" />`,
  );
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  urls.push(`  <url><loc>${page.canonical}</loc></url>`);
}

await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`);
await writeFile("dist/robots.txt", `User-agent: *
Allow: /
Sitemap: ${siteOrigin}/sitemap.xml
`);

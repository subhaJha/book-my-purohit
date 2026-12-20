import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pages, siteUrl, socialImage } from "../src/seo.js";

const root = process.cwd();
const dist = join(root, "dist");
const template = await readFile(join(dist, "index.html"), "utf8");

function escapeAttribute(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function setMeta(html, attribute, name, value) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matcher = new RegExp(`<meta\\s+[^>]*${attribute}=["']${escapedName}["'][^>]*>`, "i");
  const tag = `<meta ${attribute}="${escapeAttribute(name)}" content="${escapeAttribute(value)}" />`;
  return matcher.test(html) ? html.replace(matcher, tag) : html.replace("</head>", `  ${tag}\n  </head>`);
}

function withPageMetadata(path, metadata) {
  const title = metadata.title[0];
  const description = metadata.description[0];
  const url = `${siteUrl}${path}`;
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttribute(title)}</title>`);
  html = setMeta(html, "name", "description", description);
  html = setMeta(html, "name", "robots", "index,follow");
  html = setMeta(html, "property", "og:type", "website");
  html = setMeta(html, "property", "og:site_name", "Book My Purohit");
  html = setMeta(html, "property", "og:title", title);
  html = setMeta(html, "property", "og:description", description);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "property", "og:locale", "bn_IN");
  html = setMeta(html, "property", "og:image", socialImage);
  html = setMeta(html, "property", "og:image:alt", "Puja ceremony and offerings for Book My Purohit");
  html = setMeta(html, "name", "twitter:card", "summary_large_image");
  html = setMeta(html, "name", "twitter:title", title);
  html = setMeta(html, "name", "twitter:description", description);
  html = setMeta(html, "name", "twitter:image", socialImage);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Book My Purohit",
      url: siteUrl,
      description: "A service for requesting purohits for home pujas and Hindu ceremonies in Malda.",
      areaServed: ["English Bazar, Malda, West Bengal", "Old Malda, West Bengal"],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Book My Purohit",
      url: siteUrl,
      inLanguage: ["bn-IN", "hi-IN", "en-IN"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ];
  const structuredData = `<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>`;
  const canonical = `<link rel="canonical" href="${url}" />`;
  const canonicalMatcher = /<link\s+[^>]*rel=["']canonical["'][^>]*>/i;
  html = canonicalMatcher.test(html)
    ? html.replace(canonicalMatcher, canonical)
    : html.replace("</head>", `  ${canonical}\n  </head>`);
  const schemaTag = structuredData.replace("<script", '<script id="site-structured-data"');
  const schemaMatcher = /<script\s+id=["']site-structured-data["'][\s\S]*?<\/script>/i;
  html = schemaMatcher.test(html)
    ? html.replace(schemaMatcher, schemaTag)
    : html.replace("</head>", `  ${schemaTag}\n  </head>`);
  return html;
}

for (const [path, metadata] of Object.entries(pages)) {
  const output = path === "/" ? join(dist, "index.html") : join(dist, path.slice(1), "index.html");
  if (path !== "/") await mkdir(join(dist, path.slice(1)), { recursive: true });
  await writeFile(output, withPageMetadata(path, metadata), "utf8");
}

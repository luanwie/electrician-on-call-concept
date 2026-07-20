import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { pages, siteConfig } from "./site-data.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const navItems = [
  ["home", "Home", "index.html"],
  ["services", "Services", "electrical.html"],
  ["commercial", "Commercial", "commercial.html"],
  ["real-estate", "Real estate", "real-estate.html"],
  ["about", "About", "about.html"],
  ["contact", "Contact", "contact.html"]
];

function nav(active) {
  return navItems.map(([key, label, href]) => `<a href="${href}"${active === key ? ' aria-current="page"' : ""}>${label}</a>`).join("");
}

function header(page) {
  return `
    <a class="skip-link" href="#main">Skip to content</a>
    <div class="prototype-bar"><span>Concept prototype — not official</span><span>Public information reviewed 20 Jul 2026</span></div>
    <header class="site-header">
      <a class="wordmark" href="index.html"><span class="wordmark__signal" aria-hidden="true">E</span><span>Electrician<br><strong>On Call</strong></span></a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span class="sr-only">Toggle navigation</span><i></i><i></i></button>
      <nav class="site-nav" id="site-nav" aria-label="Primary navigation">${nav(page.nav)}</nav>
      <div class="header-actions"><a class="header-call" href="${siteConfig.phoneHref}"><small>Call</small>${siteConfig.phoneDisplay}</a><a class="button button--primary button--compact" href="${siteConfig.bookingUrl}" target="_blank" rel="noopener">Schedule <span aria-hidden="true">↗</span></a></div>
    </header>`;
}

function diagnosticPanel() {
  return `<div class="diagnostic-panel" aria-label="Service route overview">
    <div class="diagnostic-panel__top"><span>Service routing / DFW</span><span class="status-dot">Published contact</span></div>
    <div class="diagram" aria-hidden="true"><span class="diagram__line diagram__line--a"></span><span class="diagram__line diagram__line--b"></span><span class="diagram__node diagram__node--a">E</span><span class="diagram__node diagram__node--b">H</span><span class="diagram__node diagram__node--c">P</span><span class="diagram__label diagram__label--a">Electrical</span><span class="diagram__label diagram__label--b">HVAC</span><span class="diagram__label diagram__label--c">Projects</span></div>
    <div class="diagnostic-panel__rows"><div><span>01</span><p>Urgent issue</p><a href="${siteConfig.phoneHref}">Call now</a></div><div><span>02</span><p>Planned service</p><a href="${siteConfig.bookingUrl}" target="_blank" rel="noopener">Book online</a></div><div><span>03</span><p>Project scope</p><a href="contact.html#project-form">Start intake</a></div></div>
  </div>`;
}

function hero(page) {
  return `<section class="hero${page.home ? " hero--home" : " hero--internal"}"><div class="hero__copy"><p class="eyebrow">${page.eyebrow}</p><h1>${page.headline}</h1><p class="hero__lead">${page.lead}</p><div class="hero__actions"><a class="button button--primary" href="${siteConfig.bookingUrl}" target="_blank" rel="noopener">Schedule service <span aria-hidden="true">↗</span></a><a class="button button--secondary" href="${siteConfig.phoneHref}">Call now</a></div>${page.home ? `<div class="hero__meta"><span>Electrical</span><span>Heating + cooling</span><span>Residential + commercial</span></div>` : ""}</div>${page.home ? diagnosticPanel() : `<div class="internal-marker" aria-hidden="true"><span>${String(pages.indexOf(page) + 1).padStart(2, "0")}</span><i></i><small>EOC / DFW</small></div>`}</section>`;
}

function footer() {
  const year = new Date().getFullYear();
  return `<footer class="site-footer"><div class="footer-main"><div><a class="wordmark wordmark--footer" href="index.html"><span class="wordmark__signal" aria-hidden="true">E</span><span>Electrician<br><strong>On Call</strong></span></a><p>Electrical and HVAC service pathways for Dallas–Fort Worth.</p><p class="validation-note">Concept prototype. Verify all business data before publication.</p></div><div><h2>Services</h2><a href="electrical.html">Electrical</a><a href="heating-cooling.html">Heating &amp; cooling</a><a href="commercial.html">Commercial</a><a href="real-estate.html">Real estate</a></div><div><h2>Contact</h2><a href="${siteConfig.phoneHref}">${siteConfig.phoneDisplay}</a><a href="${siteConfig.smsHref}">Text ${siteConfig.smsDisplay}</a><a href="mailto:${siteConfig.email}">${siteConfig.email}</a><span>${siteConfig.address}</span></div><div><h2>Prototype</h2><a href="privacy.html">Privacy draft</a><a href="terms.html">Terms draft</a><a href="accessibility.html">Accessibility</a><span>Published licenses: ${siteConfig.publishedLicenses.join(" · ")}</span></div></div><div class="footer-bottom"><span>© ${year} Concept study</span><span>No deployment · No external form submission</span></div></footer><nav class="mobile-action-bar" aria-label="Quick contact"><a href="${siteConfig.phoneHref}"><span aria-hidden="true">☎</span>Call</a><a href="${siteConfig.smsHref}"><span aria-hidden="true">✉</span>Text</a><a href="${siteConfig.bookingUrl}" target="_blank" rel="noopener"><span aria-hidden="true">↗</span>Book</a></nav>`;
}

function renderPage(page) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="description" content="${page.description}">
  <meta name="theme-color" content="#13273a">
  <title>${page.title}</title>
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Barlow+Condensed:wght@500;600;700&family=IBM+Plex+Mono:wght@500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/styles.css">
  <script src="assets/site.js" defer></script>
</head>
<body data-page="${page.nav}">
  ${header(page)}
  <main id="main">${hero(page)}${page.body}</main>
  ${footer()}
</body>
</html>`;
}

export async function buildSite(outputDir = path.join(projectRoot, "dist")) {
  await fs.rm(outputDir, { recursive: true, force: true });
  await fs.mkdir(path.join(outputDir, "assets"), { recursive: true });
  await Promise.all(pages.map((page) => fs.writeFile(path.join(outputDir, page.file), renderPage(page), "utf8")));
  await Promise.all([
    fs.copyFile(path.join(projectRoot, "src", "styles.css"), path.join(outputDir, "assets", "styles.css")),
    fs.copyFile(path.join(projectRoot, "src", "site.js"), path.join(outputDir, "assets", "site.js")),
    fs.writeFile(path.join(outputDir, "favicon.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#ba1626" d="M8 4h50l-8 56H0z"/><path fill="#fff" d="M22 16h25v8H31v8h13v8H31v8h16v8H22z"/></svg>`, "utf8"),
    fs.writeFile(path.join(outputDir, "robots.txt"), "User-agent: *\nDisallow: /\n# Concept prototype — remove only after approval and SEO review.\n", "utf8"),
    fs.writeFile(path.join(outputDir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter((page) => page.file !== "404.html").map((page) => `\n  <url><loc>https://prototype.invalid/${page.file}</loc></url>`).join("")}\n</urlset>\n`, "utf8")
  ]);
  return outputDir;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const output = await buildSite();
  console.log(`Built ${pages.length} pages in ${output}`);
}

import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { buildSite } from "../scripts/build.mjs";
import { siteConfig } from "../scripts/site-data.mjs";

const requiredPages = [
  "index.html",
  "electrical.html",
  "heating-cooling.html",
  "commercial.html",
  "real-estate.html",
  "about.html",
  "contact.html",
  "privacy.html",
  "terms.html",
  "accessibility.html",
  "404.html"
];

async function buildFixture() {
  const outputDir = await fs.mkdtemp(path.join(os.tmpdir(), "eoc-site-test-"));
  await buildSite(outputDir);
  return outputDir;
}

test("build emits every public page and core asset", async (t) => {
  const outputDir = await buildFixture();
  t.after(() => fs.rm(outputDir, { recursive: true, force: true }));

  for (const file of [...requiredPages, "assets/styles.css", "assets/site.js", "robots.txt", "sitemap.xml"]) {
    const stat = await fs.stat(path.join(outputDir, file));
    assert.ok(stat.size > 0, `${file} should not be empty`);
  }
});

test("homepage preserves confirmed contact routes without inventing WhatsApp", async (t) => {
  const outputDir = await buildFixture();
  t.after(() => fs.rm(outputDir, { recursive: true, force: true }));
  const html = await fs.readFile(path.join(outputDir, "index.html"), "utf8");

  assert.match(html, /Electrician On Call/);
  assert.match(html, /<h1[^>]*>Electrical &amp; HVAC service in DFW/);
  assert.match(html, /href="tel:\+12142357251"/);
  assert.match(html, /href="sms:\+14697548374"/);
  assert.match(html, new RegExp(siteConfig.bookingUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(html, /Concept prototype — not official/);
  assert.doesNotMatch(html, /wa\.me|whatsapp/i);
});

test("prototype forms cannot send data externally", async (t) => {
  const outputDir = await buildFixture();
  t.after(() => fs.rm(outputDir, { recursive: true, force: true }));
  const html = await fs.readFile(path.join(outputDir, "contact.html"), "utf8");

  assert.match(html, /<form[^>]*data-prototype-form/);
  assert.doesNotMatch(html, /<form[^>]+action=/);
  assert.match(html, /Marketing updates \(optional\)/);
  assert.doesNotMatch(html, /checked|required[^>]*>\s*Marketing updates/i);
});

test("prototype is noindex and exposes one H1 per page", async (t) => {
  const outputDir = await buildFixture();
  t.after(() => fs.rm(outputDir, { recursive: true, force: true }));

  for (const page of requiredPages.filter((page) => page !== "404.html")) {
    const html = await fs.readFile(path.join(outputDir, page), "utf8");
    assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${page} must have one H1`);
    assert.match(html, /<meta name="description" content="[^"]+">/);
  }
});

test("all generated internal HTML links resolve", async (t) => {
  const outputDir = await buildFixture();
  t.after(() => fs.rm(outputDir, { recursive: true, force: true }));

  for (const page of requiredPages) {
    const html = await fs.readFile(path.join(outputDir, page), "utf8");
    const links = [...html.matchAll(/href="([^"#][^"]*)"/g)].map((match) => match[1]);
    for (const href of links.filter((value) => !/^(?:https?:|tel:|sms:|mailto:)/.test(value))) {
      const target = href.split(/[?#]/)[0];
      assert.ok(await fs.stat(path.join(outputDir, target)), `${page} -> ${target}`);
    }
  }
});

test("CSS includes responsive, focus and reduced-motion safeguards", async (t) => {
  const outputDir = await buildFixture();
  t.after(() => fs.rm(outputDir, { recursive: true, force: true }));
  const css = await fs.readFile(path.join(outputDir, "assets/styles.css"), "utf8");

  assert.match(css, /:focus-visible/);
  assert.match(css, /@media \(max-width: 760px\)/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /min-height: 44px/);
});

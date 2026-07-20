import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siblingModules = path.resolve(projectRoot, "../kob-solucoes-eletricas/node_modules");
const playwrightPath = require.resolve("playwright", { paths: [path.join(projectRoot, "node_modules"), siblingModules] });
const { chromium } = require(playwrightPath);
const baseUrl = "http://127.0.0.1:4173";
const pages = ["/", "/electrical.html", "/heating-cooling.html", "/commercial.html", "/real-estate.html", "/about.html", "/contact.html", "/privacy.html", "/terms.html", "/accessibility.html", "/404.html"];

const browser = await chromium.launch({ channel: "chrome", headless: true });
const results = { pages: 0, consoleErrors: [], pageErrors: [], failedResponses: [], externalWrites: [] };

async function attachEvidence(page) {
  page.on("console", (message) => {
    if (message.type() === "error") results.consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => results.pageErrors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) results.failedResponses.push(`${response.status()} ${response.url()}`);
  });
  page.on("request", (request) => {
    if (!["GET", "HEAD", "OPTIONS"].includes(request.method())) results.externalWrites.push(`${request.method()} ${request.url()}`);
  });
}

try {
  const desktopContext = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const desktop = await desktopContext.newPage();
  await attachEvidence(desktop);
  await desktop.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  await desktop.screenshot({ path: path.join(projectRoot, "screenshots/home-desktop-1440x1000.png"), fullPage: true });
  await desktop.goto(`${baseUrl}/contact.html`, { waitUntil: "networkidle" });
  await desktop.screenshot({ path: path.join(projectRoot, "screenshots/contact-desktop-1440x1000.png"), fullPage: true });
  await desktopContext.close();

  const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  const mobile = await mobileContext.newPage();
  await attachEvidence(mobile);

  for (const route of pages) {
    const response = await mobile.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
    assert.equal(response?.status(), 200, `${route} should return 200`);
    assert.equal(await mobile.locator("h1").count(), 1, `${route} should expose one H1`);
    const widths = await mobile.evaluate(() => ({ inner: window.innerWidth, client: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    assert.equal(widths.inner, 390, `${route} should honor the requested viewport`);
    assert.ok(widths.scroll <= widths.client, `${route} overflows: ${JSON.stringify(widths)}`);
    results.pages += 1;
  }

  await mobile.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  await mobile.keyboard.press("Tab");
  assert.match(await mobile.locator(":focus").textContent(), /Skip to content/i);
  await mobile.locator(".nav-toggle").click();
  assert.equal(await mobile.locator(".nav-toggle").getAttribute("aria-expanded"), "true");
  await mobile.keyboard.press("Escape");
  assert.equal(await mobile.locator(".nav-toggle").getAttribute("aria-expanded"), "false");
  const firstFaq = mobile.locator(".faq-list details").first();
  await firstFaq.locator("summary").click();
  assert.ok(await firstFaq.getAttribute("open") !== null, "FAQ should open");
  await mobile.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    document.documentElement.classList.add("capture-mode");
  });
  await mobile.screenshot({ path: path.join(projectRoot, "screenshots/home-mobile-390x844.png"), fullPage: true });

  await mobile.goto(`${baseUrl}/contact.html`, { waitUntil: "networkidle" });
  assert.equal(await mobile.locator('input[name="marketing"]').isChecked(), false, "Marketing must start unchecked");
  await mobile.locator('input[name="name"]').fill("QA Test");
  await mobile.locator('input[name="contact"]').fill("qa@example.invalid");
  await mobile.locator('select[name="service"]').selectOption({ label: "Electrical" });
  await mobile.locator('input[name="location"]').fill("75252");
  await mobile.locator('select[name="timing"]').selectOption({ label: "Planning ahead" });
  await mobile.locator('textarea[name="details"]').fill("Local QA only; do not transmit.");
  await mobile.locator('button[type="submit"]').click();
  await assert.doesNotReject(async () => assert.match(await mobile.locator(".form-status").textContent(), /did not send or store/i));
  await mobile.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    document.documentElement.classList.add("capture-mode");
  });
  await mobile.screenshot({ path: path.join(projectRoot, "screenshots/contact-mobile-390x844.png"), fullPage: true });
  await mobileContext.close();

  assert.deepEqual(results.consoleErrors, []);
  assert.deepEqual(results.pageErrors, []);
  assert.deepEqual(results.failedResponses, []);
  assert.deepEqual(results.externalWrites, []);
  console.log(JSON.stringify({ status: "BROWSER_QA_OK", ...results }, null, 2));
} finally {
  await browser.close();
}

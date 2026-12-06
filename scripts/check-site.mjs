import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const baseURL = process.env.TEST_URL || "http://localhost:5173";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "chrome",
});
try {
  const context = await browser.newContext({
    permissions: ["clipboard-read", "clipboard-write"],
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.url().startsWith(baseURL) && r.status() >= 400)
      errors.push(r.status() + " " + r.url());
  });
  await mkdir("screenshots", { recursive: true });
  await page.goto(baseURL);
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
    await page.locator("h1").waitFor();
    await page.waitForFunction(() => document.documentElement.scrollWidth <= innerWidth, undefined, {timeout: 3000});
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "Overflow at " + width,
    );
    if ([390, 1440].includes(width))
      await page.screenshot({ path: "screenshots/" + width + ".png" });
  }
  const anchors = await page
    .locator('a[href^="#"]')
    .evaluateAll((as) =>
      as.map((a) => [
        a.hash,
        Boolean(document.getElementById(a.hash.slice(1))),
      ]),
    );
  assert(
    anchors.every(([, exists]) => exists),
    "Broken local link",
  );
  assert(
    await page
      .locator('a[href^="tel:"]')
      .evaluateAll(
        (as) =>
          as.length > 0 && as.every((a) => a.href === "tel:+919591271008"),
      ),
  );
  assert(
    await page
      .locator('a[target="_blank"]')
      .evaluateAll(
        (as) =>
          as.length > 0 &&
          as.every(
            (a) => a.href === "https://maps.app.goo.gl/M1AiAL7Z7AgXCPaR7",
          ),
      ),
  );
  await page.getByRole("button", { name: "Next restaurant view" }).click();
  assert.match(await page.locator(".slide-controls").innerText(), /2 \/ 3/);
  await page.getByRole("button", { name: "Previous restaurant view" }).click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Menu", exact: true })
    .click();
  assert.equal(new URL(page.url()).hash, "#menu");
  assert.equal(
    await page
      .getByRole("button", { name: "Open navigation" })
      .getAttribute("aria-expanded"),
    "false",
  );
  const category = page.locator("#menu .filters button").nth(1);
  await category.click();
  assert.equal(
    await page.locator(".dish small").first().innerText(),
    await category.innerText(),
  );
  await page.locator("#menu .filters button").first().click();
  const first = await page.locator(".dish h3").first().innerText();
  await page.getByRole("searchbox").fill(first);
  assert.equal(await page.locator(".dish h3").first().innerText(), first);
  await page.getByRole("searchbox").fill("unavailable-test-dish");
  await page.getByRole("button", { name: "Clear filters" }).click();
  const before = await page.locator(".dish").count();
  await page.getByRole("button", { name: "Show more dishes" }).click();
  assert((await page.locator(".dish").count()) > before);
  await page.getByRole("button", { name: "View full menu" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.waitFor();
  await page.getByRole("button", { name: "Zoom in" }).click();
  assert(await page.locator(".viewport.zoom").isVisible());
  await page.keyboard.press("ArrowRight");
  assert.match(await dialog.innerText(), /2 \/ /);
  await page.getByRole("button", { name: "Previous photograph" }).click();
  await page.keyboard.press("Escape");
  assert.equal(await dialog.count(), 0);
  for (const button of await page.locator("#gallery .filters button").all()) {
    await button.click();
    assert((await page.locator(".gallery button").count()) > 0);
  }
  await page.locator(".gallery button").first().click();
  await dialog.waitFor();
  await page.getByRole("button", { name: "Close viewer" }).click();
  await page.getByRole("button", { name: "Copy address" }).click();
  await page.getByRole("status").filter({hasText:"Address copied"}).waitFor();
  assert.equal(await page.locator(".copy").innerText(), "Address copied");
  assert.match(
    await page.evaluate(() => navigator.clipboard.readText()),
    /591201/,
  );
  await page.getByRole("link", { name: "Back to top" }).click();
  assert.equal(new URL(page.url()).hash, "#home");
  await page.locator("#gallery .filters button").first().click();
  const paths = await page.locator("img").evaluateAll(images =>
    [...new Set(images.flatMap(image => [
      image.src,
      ...image.srcset.split(",").map(item => item.trim().split(" ")[0]).filter(Boolean)
    ]))]
  );
  for (const path of paths) {
    const response = await context.request.get(new URL(path, baseURL).href);
    assert(
      response.ok() && response.headers()["content-type"]?.startsWith("image/"),
      path,
    );
  }
  assert.deepEqual(errors, []);
  console.log(
    "Passed eight viewport widths, navigation, contact links, address clipboard, carousel, menu search and categories, pagination, gallery categories, viewers, keyboard, zoom and image URL checks.",
  );
} finally {
  await browser.close();
}

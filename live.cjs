const { chromium } = require("playwright-core");
const fs = require("fs");
const BASE = "https://rapid-tin-6anousf.tmp.now";
const OUT = "/downloads/live";
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  for (const s of [
    { name: "live-home-desktop", path: "/", width: 1440, height: 900 },
    { name: "live-home-mobile", path: "/", width: 390, height: 844 },
    { name: "live-admissions-desktop", path: "/admissions", width: 1440, height: 900 },
    { name: "live-admissions-mobile", path: "/admissions", width: 390, height: 844 },
  ]) {
    const ctx = await browser.newContext({ viewport: { width: s.width, height: s.height }, isMobile: s.width < 500, hasTouch: s.width < 500, locale: "en-IN" });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(BASE + s.path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT}/${s.name}.png`, fullPage: true });
    const m = await page.evaluate(() => ({ title: document.title, h1: document.querySelector("h1")?.textContent, w: document.documentElement.scrollWidth, c: document.documentElement.clientWidth }));
    console.log(s.name, JSON.stringify(m), errors.length ? "ERR:" + errors.join("|") : "");
    await ctx.close();
  }
  await browser.close();
})().catch((e) => { console.error("FAILED", e); process.exit(1); });

const { chromium } = require("playwright-core");
const fs = require("fs");
const BASE = "https://rapid-tin-6anousf.tmp.now";
const OUT = "/downloads/live2";
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  for (const s of [
    { name: "home-desktop", path: "/", w: 1440, h: 900 },
    { name: "home-mobile", path: "/", w: 390, h: 844 },
    { name: "home-kannada-desktop", path: "/", w: 1440, h: 900, kn: true },
    { name: "achievements-desktop", path: "/achievements", w: 1440, h: 900 },
  ]) {
    const ctx = await browser.newContext({ viewport: { width: s.w, height: s.h }, isMobile: s.w < 500, hasTouch: s.w < 500, locale: "en-IN" });
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(String(e)));
    await page.goto(BASE + s.path, { waitUntil: "networkidle" });
    if (s.kn) { await page.getByRole("button", { name: "ಕನ್ನಡ" }).click(); await page.waitForTimeout(300); }
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT}/${s.name}.png`, fullPage: true });
    const m = await page.evaluate(() => ({ title: document.title, h1: document.querySelector("h1")?.textContent?.slice(0,50), w: document.documentElement.scrollWidth, c: document.documentElement.clientWidth }));
    console.log(s.name, JSON.stringify(m), errs.length ? "ERR:" + errs.join("|") : "clean");
    await ctx.close();
  }
  await browser.close();
})().catch((e) => { console.error("FAILED", e); process.exit(1); });

const { chromium } = require("playwright-core");
const fs = require("fs");
const BASE = "http://127.0.0.1:4173";
const OUT = "/downloads/shots3";
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const shots = [
    { name: "home-desktop", path: "/", w: 1440, h: 900 },
    { name: "home-mobile", path: "/", w: 390, h: 844 },
    { name: "achievements-desktop", path: "/achievements", w: 1440, h: 900 },
    { name: "achievements-mobile", path: "/achievements", w: 390, h: 844 },
    { name: "home-kannada-desktop", path: "/", w: 1440, h: 900, kn: true },
    { name: "home-kannada-mobile", path: "/", w: 390, h: 844, kn: true },
    { name: "contact-desktop", path: "/contact", w: 1440, h: 900 },
    { name: "about-desktop", path: "/about", w: 1440, h: 900 },
    { name: "gallery-desktop", path: "/gallery", w: 1440, h: 900 },
    { name: "admissions-mobile", path: "/admissions", w: 390, h: 844 },
  ];
  for (const s of shots) {
    const ctx = await browser.newContext({ viewport: { width: s.w, height: s.h }, isMobile: s.w < 500, hasTouch: s.w < 500, locale: "en-IN" });
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(String(e)));
    page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    await page.goto(BASE + s.path, { waitUntil: "networkidle" });
    if (s.kn) { await page.getByRole("button", { name: "ಕನ್ನಡ" }).click(); await page.waitForTimeout(300); }
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${OUT}/${s.name}.png`, fullPage: true });
    const m = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, c: document.documentElement.clientWidth, h1: document.querySelector("h1")?.textContent?.slice(0, 60), noAlt: Array.from(document.images).filter(i => !i.alt).length }));
    console.log(s.name, JSON.stringify(m), errs.length ? "ERR:" + errs.join(" | ") : "");
    await ctx.close();
  }
  await browser.close();
})().catch((e) => { console.error("FAILED", e); process.exit(1); });

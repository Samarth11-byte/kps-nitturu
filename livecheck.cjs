const { chromium } = require("playwright-core");
const fs = require("fs");
const BASE = "https://samarth11-byte.github.io/kps-nitturu";
const OUT = "/downloads/livepages";
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const go = async (name, path, w, h, kn, sel) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, locale: "en-IN" });
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(String(e)));
    page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    const resp = await page.goto(BASE + path, { waitUntil: "networkidle" });
    if (kn) { await page.getByRole("button", { name: "ಕನ್ನಡ" }).click(); await page.waitForTimeout(400); }
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    if (sel) { const el = page.locator(sel).first(); await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(200); await el.screenshot({ path: `${OUT}/${name}.png` }); }
    else await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
    const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(name, "http:", resp.status(), "overflow:", ov, "errors:", errs.length ? errs.slice(0,2) : "none");
    await ctx.close();
  };
  await go("home-mobile", "/", 390, 844);
  await go("home-desktop", "/", 1440, 900);
  await go("admissions-mobile", "/admissions", 390, 844);
  await go("results-mobile", "/achievements", 390, 844);
  await go("home-kn-mobile", "/", 390, 844, true);
  await go("contact-mobile", "/contact", 390, 844);
  await browser.close();
})();

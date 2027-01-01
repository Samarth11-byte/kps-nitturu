const { chromium } = require("playwright-core");
const fs = require("fs");
const BASE = "http://127.0.0.1:4173/kps-nitturu";
const OUT = "/downloads/shots4";
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const run = async (name, path, w, h, kn, sel) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 500, hasTouch: w < 500, locale: "en-IN" });
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(String(e)));
    page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    if (kn) { await page.getByRole("button", { name: "ಕನ್ನಡ" }).click(); await page.waitForTimeout(300); }
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    if (sel) {
      const el = await page.$(sel);
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(150);
      await el.screenshot({ path: `${OUT}/${name}.png` });
    } else {
      await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    console.log(name, "errors:", errs.length ? errs : "none", "hOverflow:", overflow);
    await ctx.close();
  };
  await run("home-desktop", "/", 1440, 900);
  await run("home-mobile", "/", 390, 844);
  await run("topper-desktop", "/", 1440, 900, false, "section:has-text(\"582\")");
  await run("achievements-desktop", "/achievements", 1440, 900);
  await run("home-kn-desktop", "/", 1440, 900, true);
  await run("admissions-deep", "/admissions", 1440, 900);
  await browser.close();
})();

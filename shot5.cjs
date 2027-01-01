const { chromium } = require("playwright-core");
const fs = require("fs");
const BASE = "http://127.0.0.1:4173/kps-nitturu";
const OUT = "/downloads/shots5";
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const open = async (path, w, h, kn) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, locale: "en-IN" });
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(String(e)));
    page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    if (kn) { await page.getByRole("button", { name: "ಕನ್ನಡ" }).click(); await page.waitForTimeout(300); }
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    return { ctx, page, errs };
  };
  const shot = async (name, page, sel) => {
    if (sel) {
      const el = await page.locator(sel).first();
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(200);
      await el.screenshot({ path: `${OUT}/${name}.png` });
    } else {
      await page.screenshot({ path: `${OUT}/${name}.png` });
    }
  };

  let s = await open("/", 1440, 900, false);
  await shot("home-desktop-top", s.page);
  await shot("topper-desktop", s.page, 'section:has-text("582")');
  await shot("footer-desktop", s.page, "footer");
  console.log("desktop errors:", s.errs.length ? s.errs : "none");
  await s.ctx.close();

  s = await open("/", 390, 844, false);
  await shot("mobile-top", s.page);
  await shot("topper-mobile", s.page, 'section:has-text("582")');
  await shot("footer-mobile", s.page, "footer");
  const ov = await s.page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log("mobile overflow px:", ov, "errors:", s.errs.length ? s.errs : "none");
  await s.ctx.close();

  s = await open("/", 1440, 900, true);
  await shot("topper-kn-desktop", s.page, 'section:has-text("582")');
  await s.ctx.close();

  s = await open("/achievements", 1440, 900, false);
  await shot("achievements-top", s.page);
  await shot("topper-achievements", s.page, 'section:has-text("582")');
  await s.ctx.close();

  await browser.close();
})();

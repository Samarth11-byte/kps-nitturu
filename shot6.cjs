const { chromium } = require("playwright-core");
const BASE = "http://127.0.0.1:4173/kps-nitturu";
const OUT = "/downloads/shots5";
(async () => {
  const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  for (const [name, w, h] of [["footer-desktop", 1440, 900], ["footer-mobile", 390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(BASE + "/contact", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const el = await page.locator("body > div > footer, footer.bg-forest-950").last();
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await el.screenshot({ path: `${OUT}/${name}.png` });
    await ctx.close();
  }
  await browser.close();
})();

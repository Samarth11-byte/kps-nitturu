const { chromium } = require("playwright-core");
const fs = require("fs");
const BASE = "https://samarth11-byte.github.io/kps-nitturu";
const OUT = "/downloads/livefinal";
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const open = async (path, w, h, kn) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(String(e)));
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    if (kn) { await page.getByRole("button", { name: "ಕನ್ನಡ" }).click(); await page.waitForTimeout(400); }
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    return { ctx, page, errs };
  };
  let s = await open("/", 1440, 900);
  await s.page.screenshot({ path: `${OUT}/home-desktop.png` });
  console.log("nav:", (await s.page.locator("header nav a").allInnerTexts()).join(" | "));
  const bodyText = await s.page.locator("body").innerText();
  console.log("home flags:", ["[", "placeholder", "to be confirmed", "Sample", "DISE"].filter(w => bodyText.includes(w)));
  await s.ctx.close();

  s = await open("/", 390, 844);
  await s.page.screenshot({ path: `${OUT}/home-mobile.png` });
  await s.page.screenshot({ path: `${OUT}/home-mobile-full.png`, fullPage: true });
  console.log("mobile overflow:", await s.page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth));
  await s.ctx.close();

  for (const [n, p] of [["about", "/about"], ["contact", "/contact"], ["achievements", "/achievements"], ["admissions", "/admissions"]]) {
    const x = await open(p, 1440, 900);
    await x.page.screenshot({ path: `${OUT}/${n}-desktop.png`, fullPage: true });
    const t = await x.page.locator("body").innerText();
    console.log(n, "flags:", ["[", "placeholder", "to be confirmed", "Sample", "DISE"].filter(w => t.includes(w)), "errors:", x.errs.length);
    await x.ctx.close();
  }
  for (const p of ["/faculty", "/notices", "/gallery"]) {
    const x = await open(p, 1440, 900);
    const t = await x.page.locator("body").innerText();
    console.log("route", p, t.includes("does not exist") ? "not-found page (correct)" : "RENDERED (wrong)");
    await x.ctx.close();
  }
  s = await open("/", 390, 844, true);
  await s.page.screenshot({ path: `${OUT}/home-kn-mobile.png` });
  await s.ctx.close();
  await browser.close();
})();

const { chromium } = require("playwright-core");
const fs = require("fs");
const BASE = "http://127.0.0.1:4173/kps-nitturu";
const OUT = "/downloads/final1";
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const open = async (path, w, h, kn) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(String(e)));
    page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    if (kn) { await page.getByRole("button", { name: "ಕನ್ನಡ" }).click(); await page.waitForTimeout(400); }
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    return { ctx, page, errs };
  };
  const text = async (page) => (await page.locator("body").innerText());

  // desktop home
  let s = await open("/", 1440, 900);
  await s.page.screenshot({ path: `${OUT}/home-desktop.png` });
  await s.page.screenshot({ path: `${OUT}/home-desktop-full.png`, fullPage: true });
  const navD = await s.page.locator("header nav a").allInnerTexts();
  console.log("desktop nav:", navD.join(" | "));
  console.log("desktop errors:", s.errs.length ? s.errs.slice(0,3) : "none");
  await s.ctx.close();

  // mobile home
  s = await open("/", 390, 844);
  await s.page.screenshot({ path: `${OUT}/home-mobile.png` });
  await s.page.screenshot({ path: `${OUT}/home-mobile-full.png`, fullPage: true });
  const ov = await s.page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log("mobile overflow:", ov, "errors:", s.errs.length ? s.errs.slice(0,3) : "none");
  await s.ctx.close();

  // pages
  for (const [name, path] of [["about", "/about"], ["admissions", "/admissions"], ["achievements", "/achievements"], ["contact", "/contact"]]) {
    const p = await open(path, 1440, 900);
    const t = await text(p.page);
    const bad = ["[", "placeholder", "to be confirmed", "to be added", "Sample", "DISE"].filter((w) => t.includes(w));
    await p.page.screenshot({ path: `${OUT}/${name}-desktop.png`, fullPage: true });
    console.log(name, "flag:", bad.length ? bad : "clean");
    await p.ctx.close();
  }

  // removed routes
  for (const path of ["/faculty", "/notices", "/gallery"]) {
    const p = await open(path, 1440, 900);
    const t = await text(p.page);
    console.log("route", path, "->", t.includes("does not exist") ? "not found (correct)" : "RENDERED (wrong)");
    await p.ctx.close();
  }

  // kannada mobile home
  s = await open("/", 390, 844, true);
  await s.page.screenshot({ path: `${OUT}/home-kn-mobile.png` });
  await s.ctx.close();
  await browser.close();
})();

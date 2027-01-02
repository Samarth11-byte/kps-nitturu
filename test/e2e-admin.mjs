/**
 * Drives the real site in Chrome against the local Supabase stub.
 *
 * Sign-in (wrong password, then right), publish an event with a photo, see it
 * on /events, refuse a delete that is not the signed-in teacher's, then delete
 * and watch the photo go with it.
 *
 * Usage: bash test/run-e2e.sh
 *   BASE   site base, default http://127.0.0.1:5173/kps-nitturu
 *   STUB   stub base, default http://127.0.0.1:54321
 *   SHOTS  screenshot folder, default test/shots
 */
import { mkdirSync } from "node:fs";
import { chromium } from "playwright-core";

const BASE = process.env.BASE ?? "http://127.0.0.1:5173/kps-nitturu";
const STUB = process.env.STUB ?? "http://127.0.0.1:54321";
const SHOTS = process.env.SHOTS ?? new URL("./shots/", import.meta.url).pathname;
const PHOTO = new URL("./sample-photo.png", import.meta.url).pathname;
mkdirSync(SHOTS, { recursive: true });

let failures = 0;
function check(ok, what) {
  console.log(`${ok ? "PASS" : "FAIL"}  ${what}`);
  if (!ok) failures += 1;
}
const state = async () => (await fetch(`${STUB}/__state`)).json();

await fetch(`${STUB}/__reset`, { method: "POST" });

const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

const desktop = { viewport: { width: 1440, height: 1000 } };
const phone = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };

/* ── teacher: sign in ── */
const teacher = await browser.newContext(desktop);
const page = await teacher.newPage();
const consoleErrors = [];
page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text()));

await page.goto(`${BASE}/admin`, { waitUntil: "networkidle" });
check(await page.locator("#admin-email").isVisible(), "sign-in form is on /admin");
check(
  (await page.textContent("body")).includes("Faculty sign in"),
  "page reads 'Faculty sign in'",
);

await page.fill("#admin-email", "teacher@kps.test");
await page.fill("#admin-password", "wrong-password");
await page.getByRole("button", { name: "Sign in" }).click();
await page.waitForSelector("p.text-clay-700", { timeout: 8000 });
check(
  (await page.textContent("p.text-clay-700")).includes("do not match an account"),
  "wrong password shows the mismatch message, not a crash",
);

await page.fill("#admin-password", "correct-horse");
await page.getByRole("button", { name: "Sign in" }).click();
await page.waitForSelector("text=Signed in as", { timeout: 8000 });
check((await page.textContent("body")).includes("teacher@kps.test"), "signed in as the teacher");
await page.screenshot({ path: `${SHOTS}/admin-signed-in-desktop.png` });

/* ── publish two events, one in each language ── */
async function publish(name, date) {
  await page.fill("#event-name", name);
  await page.fill("#event-date", date);
  await page.setInputFiles("#event-photo", PHOTO);
  await page.waitForSelector("img[alt='']", { timeout: 8000 });
  await page.getByRole("button", { name: "Publish" }).click();
  try {
    await page.waitForSelector("text=Added to the Events page.", { timeout: 15000 });
  } catch (error) {
    const shown = await page.locator("p.text-clay-700").allTextContents();
    console.log("DEBUG form error:", shown.join(" | ") || "(none)");
    console.log("DEBUG stub:", JSON.stringify(await state()));
    throw error;
  }
}

await publish("Annual Sports Day", "2027-01-26");
await publish("ವಾರ್ಷಿಕ ಕ್ರೀಡಾ ದಿನ", "2027-02-14");

let snapshot = await state();
check(snapshot.events.length === 2, `stub holds 2 events (got ${snapshot.events.length})`);
check(snapshot.objects.length === 2, `stub holds 2 photos (got ${snapshot.objects.length})`);
check(
  snapshot.events.every((e) => e.name.trim().length > 0 && /^\d{4}-\d{2}-\d{2}$/.test(e.date)),
  "rows carry the name and date as typed",
);
check(
  snapshot.events.every((e) => e.photo_path.includes("/")),
  "photo paths are stored under the teacher's own folder",
);
await page.evaluate(() => window.scrollTo(0, 0));
await page.screenshot({ path: `${SHOTS}/admin-after-publish-desktop.png` });
await page.locator("text=Events on the site").scrollIntoViewIfNeeded();
await page.screenshot({ path: `${SHOTS}/admin-events-list-desktop.png` });

/* ── the events page shows them ── */
await page.goto(`${BASE}/events`, { waitUntil: "networkidle" });
await page.waitForSelector("figure", { timeout: 8000 });
const cards = await page.locator("figure").count();
check(cards === 2, `events page shows 2 cards (got ${cards})`);
await page
  .waitForFunction(
    () => {
      const imgs = [...document.querySelectorAll("figure img")];
      return imgs.length > 0 && imgs.every((img) => img.complete && img.naturalWidth > 0);
    },
    undefined,
    { timeout: 10000 },
  )
  .catch(() => undefined);
const loaded = await page.evaluate(() =>
  [...document.querySelectorAll("figure img")].map((img) => img.complete && img.naturalWidth > 0),
);
check(loaded.length === 2 && loaded.every(Boolean), "both photos actually load from storage");
check(
  (await page.textContent("body")).includes("ವಾರ್ಷಿಕ ಕ್ರೀಡಾ ದಿನ"),
  "the Kannada name is shown exactly as typed",
);
await page.screenshot({ path: `${SHOTS}/events-desktop.png`, fullPage: true });

/* ── a different teacher may not delete it ── */
const otherCtx = await browser.newContext(desktop);
const other = await otherCtx.newPage();
await other.goto(`${BASE}/admin`, { waitUntil: "networkidle" });
await other.fill("#admin-email", "other@kps.test");
await other.fill("#admin-password", "another-horse");
await other.getByRole("button", { name: "Sign in" }).click();
await other.waitForSelector("text=Signed in as", { timeout: 8000 });
check(
  (await other.locator("ul.divide-y > li").count()) === 2,
  "the other teacher can see both events listed",
);
await other.locator("ul.divide-y > li").first().getByRole("button", { name: "Remove" }).click();
await other.waitForSelector("p.text-clay-700", { timeout: 8000 });
check(
  (await other.textContent("p.text-clay-700")).includes("did not go through"),
  "removing someone else's event is refused with the plain error",
);
snapshot = await state();
check(snapshot.events.length === 2, "and the event is still there");
await otherCtx.close();

/* ── the owner removes both, photo goes too ── */
await page.goto(`${BASE}/admin`, { waitUntil: "networkidle" });
await page.waitForSelector("text=Signed in as", { timeout: 8000 });
check(true, "the session survives a reload");
for (let i = 0; i < 2; i += 1) {
  await page.locator("ul.divide-y > li").first().getByRole("button", { name: "Remove" }).click();
  await page.waitForFunction((n) => document.querySelectorAll("ul.divide-y > li").length === n, 1 - i, {
    timeout: 8000,
  });
}
snapshot = await state();
check(snapshot.events.length === 0, "both events deleted");
check(snapshot.objects.length === 0, "both photos deleted with their events");

await page.goto(`${BASE}/events`, { waitUntil: "networkidle" });
check(
  (await page.textContent("body")).includes("No events yet."),
  "events page is back to its empty state",
);

/* ── sign out ── */
await page.goto(`${BASE}/admin`, { waitUntil: "networkidle" });
await page.waitForSelector("text=Signed in as", { timeout: 8000 });
await page.getByRole("button", { name: "Sign out" }).click();
await page.waitForSelector("#admin-email", { timeout: 8000 });
check(true, "sign out returns the form");
await page.reload({ waitUntil: "networkidle" });
check(await page.locator("#admin-email").isVisible(), "and the session is gone after a reload");

/* ── phone check ── */
const phoneCtx = await browser.newContext(phone);
const mobile = await phoneCtx.newPage();
await mobile.goto(`${BASE}/admin`, { waitUntil: "networkidle" });
await mobile.screenshot({ path: `${SHOTS}/admin-signin-phone.png`, fullPage: true });
const overflow = await mobile.evaluate(
  () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
);
check(overflow <= 0, `no sideways scroll on a phone (${overflow}px)`);
await phoneCtx.close();

const unexpected = consoleErrors.filter((line) => !/status of 400/.test(line));
check(unexpected.length === 0, `no console errors (${unexpected.slice(0, 3).join(" | ")})`);

await browser.close();
console.log(failures === 0 ? "\nALL CHECKS PASSED" : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);

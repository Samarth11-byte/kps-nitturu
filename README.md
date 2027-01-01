# Government school website (pass one)

The public website for a Karnataka government school (KPSC). Static React app, no
backend yet. Kannada and English, switchable in the header without a reload.

The school's identity, address, phone, timings, KSEAB index, SSLC results and
toppers are real and live. Still placeholder or sample: the email address, the
DISE code, the notices, the staff list below the headmistress, most gallery
frames, and the history and facilities text on About. Do not announce the site
until those are replaced.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check, then build to dist/
npm run preview  # serve the built site
```

Node 20 or newer. Stack: Vite, React 19, TypeScript, Tailwind CSS 4,
react-router-dom. Fonts (Inter, Source Serif 4, Noto Sans Kannada) are bundled
through `@fontsource`, so there is no third-party font request at runtime and
Kannada never falls back to tofu.

## Pages

`/` home · `/about` · `/admissions` · `/faculty` · `/notices` · `/achievements`
· `/gallery` · `/contact`, plus a not-found page. Real URLs, client-side routing.
GitHub Pages has no rewrite rule, so the build copies `index.html` to `404.html`;
a refresh or a shared deep link then loads the app, which routes to the right
page. The server still answers 404 for those paths, which browsers and readers
handle normally but search engines see as not found.

## Deploying

Live at **https://samarth11-byte.github.io/kps-nitturu/**, from the public repo
`Samarth11-byte/kps-nitturu`.

`.github/workflows/deploy.yml` builds and publishes on every push to `main`, so
deploying a change is `git push`. The repo pushes over SSH with a deploy key that
has write access to this repo only.

`vite.config.ts` sets `base: "/kps-nitturu/"` because Pages serves the site from
a subpath, and the router uses that same value as its basename. Files in
`public/` are referenced through `src/lib/asset.ts` so they pick up the prefix.

## Where the words live

**`src/content/site.ts` is the only file with text in it.** Every string is an
object with an `en` and a `kn` value:

```ts
title: { en: "Admissions", kn: "ಪ್ರವೇಶ" }
```

The header toggle swaps the active language in place; nothing reloads. To add a
notice, add an object to `notices` with both languages — it appears on the
notices page and, if it is one of the newest three, on the home page.

`config` at the top of that file holds the school's details. Replacing those
values is the whole of the "swap in the real school" job.

## Pages that are waiting for content

Faculty, Notices and Gallery are built but switched off: they have no nav item
and no route, so no link leads to an empty page. `pageFlags` in
`src/content/site.ts` is the single switch.

```ts
export const pageFlags = { faculty: false, notices: false, gallery: false };
```

Set a flag to `true` and its nav item and route both come back, together. Each
page then needs its content: `staff` for Faculty, `notices` for Notices,
`galleryItems` for Gallery. Nothing else has to change.

## What is not on the site, on purpose

There is no email address and no DISE code, because the school has not confirmed
them, and no invented value goes on the page. There is no enquiry form yet: a
form that silently goes nowhere is worse than a phone number that works, so the
contact page sends parents to 9483821724. Pass two adds the form together with
the Firebase collection behind it, plus an admin screen so the headmistress can
post notices herself.

## Results data

`sslcResults` in `src/content/site.ts` is the whole results table: one object per
year. The home page and the achievements page both render it, so adding a year is
one line. `toppers` works the same way. No breakdown (distinctions, first class,
boys and girls) is rendered, by the school's own preference.

## Pass two (not built yet)

- **Notices from a database.** Firebase Firestore, a `notices` collection
  (`titleEn`, `titleKn`, `bodyEn`, `bodyKn`, `date`, `published`), read on the
  notices page and the home page. This replaces the `notices` array in the
  content file.
- **Enquiries.** The contact form is rendered but deliberately disabled; the
  submit handler and the `PASS TWO` comment in `src/pages/Contact.tsx` mark where
  it connects. Write each enquiry to an `enquiries` collection and send the
  school office an email or a WhatsApp alert.
- **Admin login.** Firebase Authentication (email and password) for the head
  teacher and one or two teachers, with a small `/admin` area to add, edit and
  unpublish notices and to read enquiries. Firestore rules so that only signed-in
  staff can write, and only the office can read enquiries.
- Optional: a `.in` or `.com` domain (about 800 and 1,100 a year), and moving
  the site off the free subdomain.

## Accessibility and layout notes

- Semantic landmarks, one `h1` per page, labelled form fields, a skip link,
  visible focus rings, `aria-pressed` on the language toggle.
- Colour contrast: deep green `#0d3527` on cream `#fcfaf3`, and cream on green.
- Tested at 1440px and 390px wide. No horizontal scroll at either width.
- Kannada headings drop the serif face and tight tracking; body text gets more
  line height. Italics are suppressed in Kannada, which has no italic tradition.

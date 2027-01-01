/**
 * ─────────────────────────────────────────────────────────────
 *  ONE FILE FOR EVERY WORD ON THE SITE.
 *  English and Kannada sit side by side for each string, so a
 *  new notice or a changed line only ever has to be added here.
 *
 *  The school's identity, address, phone, timings, KSEAB code and SSLC
 *  results are real. The email and DISE code are still placeholders, and
 *  the notices, staff and photographs are samples or empty. Replace them
 *  before this is announced.
 * ─────────────────────────────────────────────────────────────
 */

export type Lang = "en" | "kn";
export type Localized = { en: string; kn: string };

/* ── School details. ────────────────────────────────────────── */

export const config = {
  name: {
    en: "Karnataka Public School, Nitturu",
    kn: "ಕರ್ನಾಟಕ ಪಬ್ಲಿಕ್ ಸ್ಕೂಲ್, ನಿಟ್ಟೂರು",
  } as Localized,
  /** The name as it is painted on the building, always shown in Kannada. */
  nameKannada: "ಕರ್ನಾಟಕ ಪಬ್ಲಿಕ್ ಸ್ಕೂಲ್, ನಿಟ್ಟೂರು",
  nameEnglish: "Karnataka Public School, Nitturu",
  place: {
    en: "Nitturu, Hassan taluk, Hassan district",
    kn: "ನಿಟ್ಟೂರು, ಹಾಸನ ತಾಲೂಕು, ಹಾಸನ ಜಿಲ್ಲೆ",
  } as Localized,
  department: {
    en: "Government of Karnataka · Department of School Education",
    kn: "ಕರ್ನಾಟಕ ಸರ್ಕಾರ · ಶಾಲಾ ಶಿಕ್ಷಣ ಇಲಾಖೆ",
  } as Localized,
  /** Short form used in the site header, where space is tight. */
  departmentShort: {
    en: "Government of Karnataka",
    kn: "ಕರ್ನಾಟಕ ಸರ್ಕಾರ",
  } as Localized,
  scheme: {
    en: "A Karnataka Public School (KPSC) under the Department of School Education",
    kn: "ಶಾಲಾ ಶಿಕ್ಷಣ ಇಲಾಖೆಯ ಅಡಿಯಲ್ಲಿ ಕರ್ನಾಟಕ ಪಬ್ಲಿಕ್ ಸ್ಕೂಲ್ (KPSC)",
  } as Localized,
  motto: {
    en: "Learning with character",
    kn: "ಗುಣದೊಂದಿಗೆ ಕಲಿಕೆ",
  } as Localized,
  /** The email and DISE code are still placeholders. */
  address: {
    en: ["Nitturu", "Hassan taluk, Hassan district", "Karnataka"],
    kn: ["ನಿಟ್ಟೂರು", "ಹಾಸನ ತಾಲೂಕು, ಹಾಸನ ಜಿಲ್ಲೆ", "ಕರ್ನಾಟಕ"],
  },
  phone: "9483821724",
  email: "[school email address]",
  diseCode: "[DISE code]",
  kseabCode: "124LL",
  established: { en: "2003-04", kn: "2003-04" } as Localized,
  classes: { en: "Classes 8 to 10", kn: "8ರಿಂದ 10ನೇ ತರಗತಿ" } as Localized,
  medium: { en: "[Medium]", kn: "[ಮಾಧ್ಯಮ]" } as Localized,
  classTimings: {
    en: "9:30 am to 4:30 pm",
    kn: "ಬೆಳಿಗ್ಗೆ 9:30 ರಿಂದ ಸಂಜೆ 4:30",
  } as Localized,
  officeTimings: {
    en: "[e.g. 9:00 am to 5:00 pm, Monday to Saturday]",
    kn: "[ಉದಾ. ಬೆಳಗ್ಗೆ 9 ರಿಂದ ಸಂಜೆ 5, ಸೋಮವಾರದಿಂದ ಶನಿವಾರ]",
  } as Localized,
};

/* ── SSLC results. Real data, given by the school. ──────────── */

export type SslcResult = { year: string; percent: number };

export const sslcResults: SslcResult[] = [
  { year: "2016-17", percent: 68 },
  { year: "2017-18", percent: 83.72 },
  { year: "2018-19", percent: 100 },
  { year: "2019-20", percent: 93 },
  { year: "2020-21", percent: 100 },
  { year: "2021-22", percent: 100 },
  { year: "2022-23", percent: 100 },
  { year: "2023-24", percent: 98.59 },
  { year: "2024-25", percent: 88.33 },
  { year: "2025-26", percent: 100 },
];

export const hundredYears = sslcResults.filter((result) => result.percent === 100);

export function formatPercent(percent: number): string {
  return `${Number.isInteger(percent) ? percent : percent.toFixed(2)}%`;
}

/* ── Toppers. Real data, given by the school. ───────────────── */

export type Topper = {
  name: Localized;
  marks: number;
  percent: string;
  year: string;
};

export const toppers: Topper[] = [
  {
    name: { en: "Satyashri S G", kn: "ಸತ್ಯಶ್ರೀ ಎಸ್. ಜಿ." },
    marks: 618,
    percent: "98.88%",
    year: "2022-23",
  },
  {
    name: { en: "Aksharagowda R N", kn: "ಅಕ್ಷರಗೌಡ ಆರ್. ಎನ್." },
    marks: 600,
    percent: "96%",
    year: "2023-24",
  },
  {
    name: { en: "Anjana", kn: "ಅಂಜನಾ" },
    marks: 581,
    percent: "93%",
    year: "2024-25",
  },
  {
    name: { en: "Kejji", kn: "ಕೆಜ್ಜಿ" },
    marks: 582,
    percent: "93.12%",
    year: "2025-26",
  },
];

/* ── Navigation and shared interface words. ─────────────────── */

export const ui = {
  skipToContent: { en: "Skip to content", kn: "ಮುಖ್ಯ ಪಠ್ಯಕ್ಕೆ ಹೋಗಿ" },
  previewBanner: {
    en: "The email address and DISE code on this site are still placeholders. Notices, staff and photographs are being added.",
    kn: "ಈ ತಾಣದಲ್ಲಿ ಇಮೇಲ್ ವಿಳಾಸ ಮತ್ತು DISE ಸಂಕೇತ ಇನ್ನೂ ತಾತ್ಕಾಲಿಕವಾಗಿವೆ. ಸೂಚನೆಗಳು, ಸಿಬ್ಬಂದಿ ಮತ್ತು ಭಾವಚಿತ್ರಗಳನ್ನು ಸೇರಿಸಲಾಗುತ್ತಿದೆ.",
  },
  languageLabel: { en: "Language", kn: "ಭಾಷೆ" },
  menu: { en: "Menu", kn: "ಮೆನು" },
  close: { en: "Close", kn: "ಮುಚ್ಚಿ" },
  nav: {
    home: { en: "Home", kn: "ಮುಖಪುಟ" },
    about: { en: "About", kn: "ಶಾಲೆಯ ಬಗ್ಗೆ" },
    admissions: { en: "Admissions", kn: "ಪ್ರವೇಶ" },
    faculty: { en: "Faculty", kn: "ಶಿಕ್ಷಕರು" },
    notices: { en: "Notices", kn: "ಸೂಚನೆಗಳು" },
    achievements: { en: "Achievements", kn: "ಸಾಧನೆಗಳು" },
    gallery: { en: "Gallery", kn: "ಚಿತ್ರಗಳು" },
    contact: { en: "Contact", kn: "ಸಂಪರ್ಕ" },
  },
  readMore: { en: "Read more", kn: "ಇನ್ನಷ್ಟು ಓದಿ" },
  viewAll: { en: "View all", kn: "ಎಲ್ಲವನ್ನೂ ನೋಡಿ" },
  allNotices: { en: "All notices", kn: "ಎಲ್ಲಾ ಸೂಚನೆಗಳು" },
  sample: { en: "Sample", kn: "ಮಾದರಿ" },
  placeholderPhoto: { en: "Photo to be added", kn: "ಭಾವಚಿತ್ರ ಸೇರಿಸಬೇಕು" },
  nameToBeAdded: { en: "Name to be added", kn: "ಹೆಸರು ಸೇರಿಸಬೇಕು" },
  backHome: { en: "Back to home", kn: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" },
  footerQuickLinks: { en: "Pages", kn: "ಪುಟಗಳು" },
  footerContact: { en: "Contact", kn: "ಸಂಪರ್ಕ" },
  footerCodes: { en: "School codes", kn: "ಶಾಲಾ ಸಂಕೇತಗಳು" },
  diseLabel: { en: "DISE code", kn: "DISE ಸಂಕೇತ" },
  kseabLabel: { en: "KSEAB index", kn: "KSEAB ಸೂಚ್ಯಂಕ" },
  rights: {
    en: "Government of Karnataka · Department of School Education",
    kn: "ಕರ್ನಾಟಕ ಸರ್ಕಾರ · ಶಾಲಾ ಶಿಕ್ಷಣ ಇಲಾಖೆ",
  },
  notFoundTitle: { en: "This page does not exist", kn: "ಈ ಪುಟ ಇಲ್ಲ" },
  notFoundBody: {
    en: "The page you asked for has moved or was never here. The home page has links to everything.",
    kn: "ನೀವು ಕೇಳಿದ ಪುಟ ಸ್ಥಳಾಂತರಗೊಂಡಿದೆ ಅಥವಾ ಇಲ್ಲಿಯೇ ಇರಲಿಲ್ಲ. ಮುಖಪುಟದಲ್ಲಿ ಎಲ್ಲದಕ್ಕೂ ಕೊಂಡಿಗಳಿವೆ.",
  },
};

/* ── Home. ──────────────────────────────────────────────────── */

export const home = {
  heroAlt: {
    en: "The school building at Nitturu: a long green and white block with a corrugated roof, coconut palms behind it and the school's name painted along the front.",
    kn: "ನಿಟ್ಟೂರಿನ ಶಾಲಾ ಕಟ್ಟಡ: ಹಸಿರು ಮತ್ತು ಬಿಳಿ ಬಣ್ಣದ ಉದ್ದದ ಕಟ್ಟಡ, ಮೇಲೆ ಶೀಟಿನ ಛಾವಣಿ, ಹಿಂದೆ ತೆಂಗಿನ ಮರಗಳು, ಮುಂಭಾಗದಲ್ಲಿ ಶಾಲೆಯ ಹೆಸರು ಬರೆಯಲಾಗಿದೆ.",
  },
  plateEyebrow: { en: "Karnataka Public School · Hassan taluk", kn: "ಕರ್ನಾಟಕ ಪಬ್ಲಿಕ್ ಸ್ಕೂಲ್ · ಹಾಸನ ತಾಲೂಕು" },
  headline: {
    en: "Five 100% SSLC results in ten years.",
    kn: "ಹತ್ತು ವರ್ಷಗಳಲ್ಲಿ ಐದು ಬಾರಿ ಶೇ. 100 ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ಫಲಿತಾಂಶ.",
  },
  headlineSub: {
    en: "A government high school for Classes 8 to 10 in Nitturu, Hassan taluk. Education here is free: textbooks, uniform and a hot midday meal, and a record you can check year by year.",
    kn: "ನಿಟ್ಟೂರಿನ 8ರಿಂದ 10ನೇ ತರಗತಿಗಳ ಸರ್ಕಾರಿ ಪ್ರೌಢಶಾಲೆ, ಹಾಸನ ತಾಲೂಕು. ಇಲ್ಲಿ ಶಿಕ್ಷಣ ಉಚಿತ: ಪಠ್ಯಪುಸ್ತಕ, ಸಮವಸ್ತ್ರ ಮತ್ತು ಬಿಸಿ ಮಧ್ಯಾಹ್ನದ ಊಟ, ಜೊತೆಗೆ ವರ್ಷವಾರು ಪರಿಶೀಲಿಸಬಹುದಾದ ಫಲಿತಾಂಶ.",
  },
  ctaPrimary: { en: "How to admit your child", kn: "ಮಗುವನ್ನು ಸೇರಿಸುವ ಬಗೆ" },
  ctaSecondary: { en: "See the results", kn: "ಫಲಿತಾಂಶ ನೋಡಿ" },
  factsLabel: { en: "At a glance", kn: "ಒಂದು ನೋಟದಲ್ಲಿ" },
  factEstablished: { en: "Established", kn: "ಸ್ಥಾಪನೆ" },
  factClasses: { en: "Classes", kn: "ತರಗತಿಗಳು" },
  factLatest: { en: "SSLC 2025-26", kn: "ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ 2025-26" },
  factPlace: { en: "Where", kn: "ಸ್ಥಳ" },
  factLatestValue: { en: "100% pass", kn: "ಶೇ. 100 ಉತ್ತೀರ್ಣ" },
  messageEyebrow: { en: "From the Headmistress", kn: "ಮುಖ್ಯೋಪಾಧ್ಯಾಯಿನಿಯವರಿಂದ" },
  messageBody: {
    en: "Every child who walks through our gate comes from a family that has trusted us with something precious. Our work is to keep that trust: steady teaching, a safe campus, and a word of encouragement on the days a child needs it. You are always welcome to visit, sit in a class, and ask us anything.",
    kn: "ನಮ್ಮ ಬಾಗಿಲಿನಿಂದ ಒಳಗೆ ಬರುವ ಪ್ರತಿ ಮಗುವಿನ ಮನೆಯವರು ನಮ್ಮ ಮೇಲೆ ಬೆಲೆಯುಳ್ಳ ನಂಬಿಕೆಯನ್ನು ಇಟ್ಟಿದ್ದಾರೆ. ಆ ನಂಬಿಕೆಯನ್ನು ಉಳಿಸುವುದೇ ನಮ್ಮ ಕೆಲಸ: ನಿಯಮಿತ ಬೋಧನೆ, ಸುರಕ್ಷಿತ ಆವರಣ, ಮತ್ತು ಮಗುವಿಗೆ ಬೇಕಾದ ದಿನ ಒಂದು ಪ್ರೋತ್ಸಾಹದ ಮಾತು. ನೀವು ಯಾವಾಗಲೂ ಶಾಲೆಗೆ ಬಂದು ತರಗತಿಯಲ್ಲಿ ಕುಳಿತು ನಮ್ಮನ್ನು ಏನನ್ನಾದರೂ ಕೇಳಬಹುದು.",
  },
  messageAttribution: {
    en: "Jyothi D, Headmistress, Karnataka Public School, Nitturu",
    kn: "ಜ್ಯೋತಿ ಡಿ., ಮುಖ್ಯೋಪಾಧ್ಯಾಯಿನಿ, ಕರ್ನಾಟಕ ಪಬ್ಲಿಕ್ ಸ್ಕೂಲ್, ನಿಟ್ಟೂರು",
  },
  messageLink: { en: "About the school", kn: "ಶಾಲೆಯ ಬಗ್ಗೆ" },
  noticesEyebrow: { en: "Latest notices", kn: "ಇತ್ತೀಚಿನ ಸೂಚನೆಗಳು" },
  noticesTitle: { en: "What is happening at school", kn: "ಶಾಲೆಯಲ್ಲಿ ಏನು ನಡೆಯುತ್ತಿದೆ" },
  noticesNote: {
    en: "Sample notices, shown to set the layout. Real notices replace them in the next stage.",
    kn: "ಮಾದರಿ ಸೂಚನೆಗಳು, ರಚನೆ ತೋರಿಸಲು ಮಾತ್ರ. ಮುಂದಿನ ಹಂತದಲ್ಲಿ ನಿಜವಾದ ಸೂಚನೆಗಳು ಇವುಗಳನ್ನು ಬದಲಾಯಿಸುತ್ತವೆ.",
  },
  freeBandEyebrow: { en: "Admissions", kn: "ಪ್ರವೇಶ" },
  freeBandTitle: { en: "Education here costs nothing.", kn: "ಇಲ್ಲಿ ಶಿಕ್ಷಣಕ್ಕೆ ಯಾವುದೇ ಶುಲ್ಕವಿಲ್ಲ." },
  freeBandBody: {
    en: "No admission fee, no tuition fee, no donation. Textbooks, uniform and the midday meal are provided by the school.",
    kn: "ಪ್ರವೇಶ ಶುಲ್ಕವಿಲ್ಲ, ಬೋಧನಾ ಶುಲ್ಕವಿಲ್ಲ, ದೇಣಿಗೆ ಇಲ್ಲ. ಪಠ್ಯಪುಸ್ತಕ, ಸಮವಸ್ತ್ರ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ಊಟವನ್ನು ಶಾಲೆಯೇ ಒದಗಿಸುತ್ತದೆ.",
  },
  freeBandCta: { en: "Admission details and documents", kn: "ಪ್ರವೇಶ ವಿವರಗಳು ಮತ್ತು ದಾಖಲೆಗಳು" },
  contactEyebrow: { en: "Visit us", kn: "ನಮ್ಮನ್ನು ಭೇಟಿ ಮಾಡಿ" },
  contactTitle: { en: "Come to the school office", kn: "ಶಾಲಾ ಕಚೇರಿಗೆ ಬನ್ನಿ" },
  contactNote: {
    en: "Parents are welcome without an appointment during office hours. Bring the child along if you are asking about admission.",
    kn: "ಕಚೇರಿ ಸಮಯದಲ್ಲಿ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಇಲ್ಲದೆಯೇ ಪೋಷಕರು ಬರಬಹುದು. ಪ್ರವೇಶದ ಬಗ್ಗೆ ಕೇಳಲು ಬಂದರೆ ಮಗುವನ್ನೂ ಕರೆತನ್ನಿ.",
  },
};

/* ── Results section (home and achievements). ───────────────── */

export const resultsSection = {
  eyebrow: { en: "SSLC results", kn: "ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ಫಲಿತಾಂಶ" },
  latestYear: "2025-26",
  latestLabel: {
    en: "SSLC 2025-26 · pass percentage",
    kn: "ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ 2025-26 · ಉತ್ತೀರ್ಣ ಶೇಕಡಾವಾರು",
  },
  title: {
    en: "Every student who sat the SSLC in 2025-26 passed.",
    kn: "2025-26ರಲ್ಲಿ ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ಪರೀಕ್ಷೆಗೆ ಕುಳಿತ ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿಯೂ ಉತ್ತೀರ್ಣ.",
  },
  lead: {
    en: "That is the fifth 100 per cent year in the last ten.",
    kn: "ಕಳೆದ ಹತ್ತು ವರ್ಷಗಳಲ್ಲಿ ಇದು ಐದನೇ ಶೇ. 100ರ ವರ್ಷ.",
  },
  stripLabel: { en: "Pass percentage, year by year", kn: "ವರ್ಷವಾರು ಉತ್ತೀರ್ಣ ಶೇಕಡಾವಾರು" },
  note: {
    en: "Results as published by the school. The percentage is of the students who appeared for the examination.",
    kn: "ಶಾಲೆ ಪ್ರಕಟಿಸಿದ ಫಲಿತಾಂಶಗಳು. ಶೇಕಡಾವಾರು ಪರೀಕ್ಷೆಗೆ ಕುಳಿತ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ.",
  },
};

export const toppersSection = {
  eyebrow: { en: "Our students", kn: "ನಮ್ಮ ವಿದ್ಯಾರ್ಥಿಗಳು" },
  title: { en: "Toppers, year by year", kn: "ವರ್ಷದಿಂದ ವರ್ಷಕ್ಕೆ ಅಗ್ರಸ್ಥಾನ" },
  note: { en: "Highest marks in the school, out of 625.", kn: "ಶಾಲೆಯ ಅತ್ಯಧಿಕ ಅಂಕಗಳು, 625ಕ್ಕೆ." },
  marksLabel: { en: "marks", kn: "ಅಂಕ" },
};

/* ── About. ─────────────────────────────────────────────────── */

export const about = {
  title: { en: "About the school", kn: "ಶಾಲೆಯ ಬಗ್ಗೆ" },
  intro: {
    en: "Karnataka Public School, Nitturu is a government high school in Hassan taluk, run by the Department of School Education under the Karnataka Public School scheme. Children from Nitturu and the villages around it study here in Classes 8 to 10, and the school is free for every one of them.",
    kn: "ನಿಟ್ಟೂರಿನ ಕರ್ನಾಟಕ ಪಬ್ಲಿಕ್ ಸ್ಕೂಲ್, ಹಾಸನ ತಾಲೂಕಿನ ಸರ್ಕಾರಿ ಪ್ರೌಢಶಾಲೆ. ಶಾಲಾ ಶಿಕ್ಷಣ ಇಲಾಖೆಯ ಕರ್ನಾಟಕ ಪಬ್ಲಿಕ್ ಸ್ಕೂಲ್ ಯೋಜನೆಯ ಅಡಿಯಲ್ಲಿ ನಡೆಯುತ್ತದೆ. ನಿಟ್ಟೂರು ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ಹಳ್ಳಿಗಳ ಮಕ್ಕಳು ಇಲ್ಲಿ 8ರಿಂದ 10ನೇ ತರಗತಿಯವರೆಗೆ ಓದುತ್ತಾರೆ, ಮತ್ತು ಪ್ರತಿ ಮಗುವಿಗೂ ಶಾಲೆ ಉಚಿತ.",
  },
  historyEyebrow: { en: "The school", kn: "ಶಾಲೆ" },
  historyTitle: { en: "A short history", kn: "ಸಂಕ್ಷಿಪ್ತ ಇತಿಹಾಸ" },
  historyBody: {
    en: "[To be added] The year the school was started, how it grew into a Karnataka Public School, and what it has meant to the families around it. The headmistress can write this in a few lines, and it will sit here.",
    kn: "[ಸೇರಿಸಬೇಕು] ಶಾಲೆ ಆರಂಭವಾದ ವರ್ಷ, ಕರ್ನಾಟಕ ಪಬ್ಲಿಕ್ ಸ್ಕೂಲ್ ಆಗಿ ಬೆಳೆದ ಬಗೆ, ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ಕುಟುಂಬಗಳಿಗೆ ಅದರ ಅರ್ಥ. ಮುಖ್ಯೋಪಾಧ್ಯಾಯಿನಿಯವರು ಕೆಲವು ಸಾಲಿನಲ್ಲಿ ಇದನ್ನು ಬರೆಯಬಹುದು.",
  },
  facts: {
    established: { en: "Established", kn: "ಸ್ಥಾಪನೆ" },
    classes: { en: "Classes", kn: "ತರಗತಿಗಳು" },
    hours: { en: "School hours", kn: "ಶಾಲಾ ಸಮಯ" },
    code: { en: "KSEAB index", kn: "KSEAB ಸೂಚ್ಯಂಕ" },
  },
  visionTitle: { en: "What we are working towards", kn: "ನಾವು ಯಾವ ಗುರಿಯತ್ತ ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದೇವೆ" },
  visionBody: {
    en: "That a child from any village here can finish Class 10 with confidence, good marks, and the choice to go on to pre-university, a diploma, or work.",
    kn: "ಇಲ್ಲಿನ ಯಾವುದೇ ಹಳ್ಳಿಯ ಮಗು ಆತ್ಮವಿಶ್ವಾಸದಿಂದ, ಒಳ್ಳೆಯ ಅಂಕಗಳೊಂದಿಗೆ 10ನೇ ತರಗತಿ ಮುಗಿಸಿ, ಪದವಿಪೂರ್ವ, ಡಿಪ್ಲೊಮಾ ಅಥವಾ ಕೆಲಸವನ್ನು ಆಯ್ಕೆ ಮಾಡುವ ಸಾಮರ್ಥ್ಯ ಪಡೆಯುವುದು.",
  },
  valuesTitle: { en: "How the school works", kn: "ಶಾಲೆ ಹೇಗೆ ನಡೆಯುತ್ತದೆ" },
  values: [
    {
      en: "A full school day, 9:30 am to 4:30 pm, with the midday meal in the middle of it.",
      kn: "ಬೆಳಿಗ್ಗೆ 9:30 ರಿಂದ ಸಂಜೆ 4:30 ರವರೆಗೆ ಪೂರ್ಣ ಶಾಲಾ ದಿನ, ನಡುವೆ ಮಧ್ಯಾಹ್ನದ ಊಟ.",
    },
    {
      en: "A class register and attendance that parents can ask about at any time.",
      kn: "ಪೋಷಕರು ಯಾವಾಗ ಬೇಕಾದರೂ ಕೇಳಬಹುದಾದ ತರಗತಿ ದಾಖಲೆ ಮತ್ತು ಹಾಜರಾತಿ.",
    },
    {
      en: "No child turned away for want of a document. The office will tell you what to bring and how to get it.",
      kn: "ದಾಖಲೆ ಇಲ್ಲ ಎಂದು ಯಾವ ಮಗುವನ್ನೂ ಹಿಂತಿರುಗಿಸುವುದಿಲ್ಲ. ಏನು ತರಬೇಕು, ಅದನ್ನು ಹೇಗೆ ಪಡೆಯಬೇಕು ಎಂದು ಕಚೇರಿ ತಿಳಿಸುತ್ತದೆ.",
    },
    {
      en: "Meetings with parents each term, and a headmistress who will take your call.",
      kn: "ಪ್ರತಿ ಅವಧಿಗೆ ಪೋಷಕರ ಸಭೆ, ಮತ್ತು ನಿಮ್ಮ ಕರೆ ಸ್ವೀಕರಿಸುವ ಮುಖ್ಯೋಪಾಧ್ಯಾಯಿನಿ.",
    },
  ] as Localized[],
  facilitiesTitle: { en: "Facilities", kn: "ಸೌಲಭ್ಯಗಳು" },
  facilitiesNote: {
    en: "Placeholder list. Confirm each item with the school before publishing.",
    kn: "ತಾತ್ಕಾಲಿಕ ಪಟ್ಟಿ. ಪ್ರಕಟಿಸುವ ಮೊದಲು ಪ್ರತಿ ಅಂಶವನ್ನೂ ಶಾಲೆಯೊಂದಿಗೆ ದೃಢೀಕರಿಸಿ.",
  },
  facilities: [
    { en: "Classrooms for every section", kn: "ಪ್ರತಿ ವಿಭಾಗಕ್ಕೂ ತರಗತಿ ಕೊಠಡಿಗಳು" },
    { en: "Library with Kannada and English books", kn: "ಕನ್ನಡ ಮತ್ತು ಆಂಗ್ಲ ಪುಸ್ತಕಗಳಿರುವ ಗ್ರಂಥಾಲಯ" },
    { en: "Science laboratory", kn: "ವಿಜ್ಞಾನ ಪ್ರಯೋಗಾಲಯ" },
    { en: "Computer room", kn: "ಗಣಕಯಂತ್ರ ಕೊಠಡಿ" },
    { en: "Playground and sports equipment", kn: "ಆಟದ ಮೈದಾನ ಮತ್ತು ಕ್ರೀಡಾ ಸಾಮಗ್ರಿ" },
    { en: "Drinking water and separate toilets for girls and boys", kn: "ಕುಡಿಯುವ ನೀರು ಮತ್ತು ಹುಡುಗಿಯರು, ಹುಡುಗರಿಗೆ ಪ್ರತ್ಯೇಕ ಶೌಚಾಲಯಗಳು" },
    { en: "Kitchen and dining space for the midday meal", kn: "ಮಧ್ಯಾಹ್ನದ ಊಟಕ್ಕೆ ಅಡುಗೆ ಕೊಠಡಿ ಮತ್ತು ಊಟದ ಸ್ಥಳ" },
  ] as Localized[],
};

/* ── Admissions. ────────────────────────────────────────────── */

export const admissions = {
  title: { en: "Admissions", kn: "ಪ್ರವೇಶ" },
  intro: {
    en: "Admission to a government school is free. There is no admission fee, no tuition fee and no donation. If anyone asks you for money to admit your child, please tell the headmistress.",
    kn: "ಸರ್ಕಾರಿ ಶಾಲೆಗೆ ಪ್ರವೇಶ ಉಚಿತ. ಪ್ರವೇಶ ಶುಲ್ಕ ಇಲ್ಲ, ಬೋಧನಾ ಶುಲ್ಕ ಇಲ್ಲ, ದೇಣಿಗೆ ಇಲ್ಲ. ಮಗುವನ್ನು ಸೇರಿಸಲು ಯಾರಾದರೂ ಹಣ ಕೇಳಿದರೆ ದಯವಿಟ್ಟು ಮುಖ್ಯೋಪಾಧ್ಯಾಯಿನಿಯವರಿಗೆ ತಿಳಿಸಿ.",
  },
  classesLine: {
    en: "The school teaches Classes 8 to 10.",
    kn: "ಶಾಲೆಯಲ್ಲಿ 8ರಿಂದ 10ನೇ ತರಗತಿಯವರೆಗೆ ಬೋಧನೆ ಇರುತ್ತದೆ.",
  },
  freeTitle: { en: "What the school provides free", kn: "ಶಾಲೆ ಉಚಿತವಾಗಿ ನೀಡುವುದು" },
  free: [
    {
      title: { en: "Textbooks", kn: "ಪಠ್ಯಪುಸ್ತಕಗಳು" },
      body: {
        en: "Textbooks are issued to every child at the start of the academic year, at no cost.",
        kn: "ಶೈಕ್ಷಣಿಕ ವರ್ಷದ ಆರಂಭದಲ್ಲಿ ಪ್ರತಿ ಮಗುವಿಗೂ ಪಠ್ಯಪುಸ್ತಕಗಳನ್ನು ಉಚಿತವಾಗಿ ನೀಡಲಾಗುತ್ತದೆ.",
      },
    },
    {
      title: { en: "Uniform", kn: "ಸಮವಸ್ತ್ರ" },
      body: {
        en: "The school supplies uniform. Tell the office your child's size when you admit them.",
        kn: "ಸಮವಸ್ತ್ರವನ್ನು ಶಾಲೆಯೇ ಒದಗಿಸುತ್ತದೆ. ಪ್ರವೇಶದ ಸಮಯದಲ್ಲಿ ಮಗುವಿನ ಅಳತೆಯನ್ನು ಕಚೇರಿಗೆ ತಿಳಿಸಿ.",
      },
    },
    {
      title: { en: "Midday meal", kn: "ಮಧ್ಯಾಹ್ನದ ಊಟ" },
      body: {
        en: "A hot cooked meal is served every school day under PM Poshan, the national midday meal scheme.",
        kn: "ರಾಷ್ಟ್ರೀಯ ಮಧ್ಯಾಹ್ನದ ಊಟ ಯೋಜನೆ ಪ್ರಧಾನಮಂತ್ರಿ ಪೋಷಣ್ ಅಡಿಯಲ್ಲಿ ಪ್ರತಿ ಶಾಲಾ ದಿನವೂ ಬಿಸಿ ಊಟ ನೀಡಲಾಗುತ್ತದೆ.",
      },
    },
  ],
  docsTitle: { en: "Documents to bring", kn: "ತರಬೇಕಾದ ದಾಖಲೆಗಳು" },
  docsNote: {
    en: "Bring what you have. If a document is missing, come anyway and the office will tell you how to get it.",
    kn: "ನಿಮ್ಮ ಬಳಿ ಇರುವುದನ್ನು ತನ್ನಿ. ಯಾವುದಾದರೂ ದಾಖಲೆ ಇಲ್ಲದಿದ್ದರೂ ಬನ್ನಿ, ಅದನ್ನು ಹೇಗೆ ಪಡೆಯಬೇಕೆಂದು ಕಚೇರಿ ತಿಳಿಸುತ್ತದೆ.",
  },
  docs: [
    { en: "Birth certificate of the child", kn: "ಮಗುವಿನ ಜನನ ಪ್ರಮಾಣಪತ್ರ" },
    { en: "Aadhaar card of the child", kn: "ಮಗುವಿನ ಆಧಾರ್ ಕಾರ್ಡ್" },
    { en: "Transfer Certificate from the previous school, if the child has studied before", kn: "ಮಗು ಮೊದಲು ಓದಿದ್ದರೆ ಹಿಂದಿನ ಶಾಲೆಯ ವರ್ಗಾವಣೆ ಪ್ರಮಾಣಪತ್ರ" },
    { en: "Marks card or progress card of the last class attended", kn: "ಕೊನೆಯದಾಗಿ ಓದಿದ ತರಗತಿಯ ಅಂಕಪಟ್ಟಿ ಅಥವಾ ಪ್ರಗತಿ ಪತ್ರ" },
    { en: "Caste and income certificate, if you are applying under a reservation or a scheme", kn: "ಮೀಸಲಾತಿ ಅಥವಾ ಯೋಜನೆಯಡಿ ಅರ್ಜಿ ಸಲ್ಲಿಸುತ್ತಿದ್ದರೆ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ" },
    { en: "Two recent passport-size photographs of the child", kn: "ಮಗುವಿನ ಇತ್ತೀಚಿನ ಎರಡು ಪಾಸ್ಪೋರ್ಟ್ ಅಳತೆಯ ಭಾವಚಿತ್ರಗಳು" },
    { en: "Proof of residence, such as a ration card or electricity bill", kn: "ವಾಸಸ್ಥಳದ ದಾಖಲೆ, ಉದಾಹರಣೆಗೆ ಪಡಿತರ ಚೀಟಿ ಅಥವಾ ವಿದ್ಯುತ್ ಬಿಲ್" },
    { en: "Bank passbook copy in the child's or parent's name, for scholarship payments", kn: "ವಿದ್ಯಾರ್ಥಿವೇತನ ಪಾವತಿಗಾಗಿ ಮಗು ಅಥವಾ ಪೋಷಕರ ಹೆಸರಿನ ಬ್ಯಾಂಕ್ ಪಾಸ್ಬುಕ್ ಪ್ರತಿ" },
  ] as Localized[],
  stepsTitle: { en: "How to admit your child", kn: "ಮಗುವನ್ನು ಸೇರಿಸುವುದು ಹೇಗೆ" },
  steps: [
    {
      title: { en: "Come to the school office", kn: "ಶಾಲಾ ಕಚೇರಿಗೆ ಬನ್ನಿ" },
      body: {
        en: "Come during office hours with the child and the documents you have. No appointment is needed.",
        kn: "ಕಚೇರಿ ಸಮಯದಲ್ಲಿ ಮಗು ಮತ್ತು ನಿಮ್ಮ ಬಳಿ ಇರುವ ದಾಖಲೆಗಳೊಂದಿಗೆ ಬನ್ನಿ. ಮುಂಚಿತ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಬೇಕಿಲ್ಲ.",
      },
    },
    {
      title: { en: "The office fills the admission register", kn: "ಕಚೇರಿ ಪ್ರವೇಶ ನೋಂದಣಿ ಭರ್ತಿ ಮಾಡುತ್ತದೆ" },
      body: {
        en: "A teacher or the headmistress writes the child's details and gives you a receipt for the documents.",
        kn: "ಶಿಕ್ಷಕರು ಅಥವಾ ಮುಖ್ಯೋಪಾಧ್ಯಾಯಿನಿಯವರು ಮಗುವಿನ ವಿವರಗಳನ್ನು ಬರೆದು ದಾಖಲೆಗಳ ರಸೀದಿ ನೀಡುತ್ತಾರೆ.",
      },
    },
    {
      title: { en: "The child starts class", kn: "ಮಗು ತರಗತಿ ಆರಂಭಿಸುತ್ತದೆ" },
      body: {
        en: "Textbooks and uniform are handed over, and the child is taken to the class on the same day or the next working day.",
        kn: "ಪಠ್ಯಪುಸ್ತಕ ಮತ್ತು ಸಮವಸ್ತ್ರ ನೀಡಿ, ಅದೇ ದಿನ ಅಥವಾ ಮುಂದಿನ ಕೆಲಸದ ದಿನ ಮಗುವನ್ನು ತರಗತಿಗೆ ಕರೆದೊಯ್ಯಲಾಗುತ್ತದೆ.",
      },
    },
  ],
  questionsTitle: { en: "Questions parents ask", kn: "ಪೋಷಕರು ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು" },
  faq: [
    {
      q: { en: "Is there any fee at all?", kn: "ಏನಾದರೂ ಶುಲ್ಕ ಇದೆಯೇ?" },
      a: {
        en: "No. Government schools do not charge admission or tuition fees. Textbooks, uniform and the midday meal are free.",
        kn: "ಇಲ್ಲ. ಸರ್ಕಾರಿ ಶಾಲೆಗಳು ಪ್ರವೇಶ ಅಥವಾ ಬೋಧನಾ ಶುಲ್ಕ ವಿಧಿಸುವುದಿಲ್ಲ. ಪಠ್ಯಪುಸ್ತಕ, ಸಮವಸ್ತ್ರ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ಊಟ ಉಚಿತ.",
      },
    },
    {
      q: { en: "Can my child join in the middle of the year?", kn: "ವರ್ಷದ ಮಧ್ಯದಲ್ಲಿ ಮಗುವನ್ನು ಸೇರಿಸಬಹುದೇ?" },
      a: {
        en: "Yes. Admission stays open through the year, including for families who have just moved to the village.",
        kn: "ಹೌದು. ಹಳ್ಳಿಗೆ ಹೊಸದಾಗಿ ಬಂದ ಕುಟುಂಬಗಳಿಗೂ ಸೇರಿದಂತೆ ವರ್ಷದ ಎಲ್ಲಾ ಸಮಯದಲ್ಲೂ ಪ್ರವೇಶ ತೆರೆದಿರುತ್ತದೆ.",
      },
    },
    {
      q: { en: "My child studied in a private school. Will that be a problem?", kn: "ನನ್ನ ಮಗು ಖಾಸಗಿ ಶಾಲೆಯಲ್ಲಿ ಓದಿದೆ. ಅದು ತೊಂದರೆಯೇ?" },
      a: {
        en: "No. Bring the Transfer Certificate and the last marks card, and the child joins the matching class.",
        kn: "ಇಲ್ಲ. ವರ್ಗಾವಣೆ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಕೊನೆಯ ಅಂಕಪಟ್ಟಿ ತನ್ನಿ, ಮಗುವನ್ನು ಸರಿಯಾದ ತರಗತಿಗೆ ಸೇರಿಸಲಾಗುತ್ತದೆ.",
      },
    },
    {
      q: { en: "Do we need to pay for the uniform or books?", kn: "ಸಮವಸ್ತ್ರ ಅಥವಾ ಪುಸ್ತಕಗಳಿಗೆ ಹಣ ಕೊಡಬೇಕೇ?" },
      a: {
        en: "No. They are provided by the school under the state's free supply scheme.",
        kn: "ಇಲ್ಲ. ರಾಜ್ಯದ ಉಚಿತ ಪೂರೈಕೆ ಯೋಜನೆಯಡಿ ಶಾಲೆಯೇ ಅವುಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ.",
      },
    },
  ],
};

/* ── Faculty. ───────────────────────────────────────────────── */

export const facultyPage = {
  title: { en: "Faculty", kn: "ಶಿಕ್ಷಕರು" },
  intro: {
    en: "The teaching staff of the school. Names, qualifications and photographs will be added once the school confirms them.",
    kn: "ಶಾಲೆಯ ಬೋಧನಾ ಸಿಬ್ಬಂದಿ. ಶಾಲೆ ದೃಢೀಕರಿಸಿದ ನಂತರ ಹೆಸರು, ಅರ್ಹತೆ ಮತ್ತು ಭಾವಚಿತ್ರಗಳನ್ನು ಸೇರಿಸಲಾಗುತ್ತದೆ.",
  },
  note: {
    en: "Placeholder list. These are the usual posts in a government high school, not a confirmed staff list.",
    kn: "ತಾತ್ಕಾಲಿಕ ಪಟ್ಟಿ. ಇವು ಸರ್ಕಾರಿ ಪ್ರೌಢಶಾಲೆಯಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿರುವ ಹುದ್ದೆಗಳು, ದೃಢೀಕೃತ ಸಿಬ್ಬಂದಿ ಪಟ್ಟಿಯಲ್ಲ.",
  },
  headTitle: { en: "Headmistress", kn: "ಮುಖ್ಯೋಪಾಧ್ಯಾಯಿನಿ" },
  teachersTitle: { en: "Teaching staff", kn: "ಬೋಧನಾ ಸಿಬ್ಬಂದಿ" },
};

export const staff: { role: Localized; subject: Localized }[] = [
  { role: { en: "Headmistress", kn: "ಮುಖ್ಯೋಪಾಧ್ಯಾಯಿನಿ" }, subject: { en: "School administration", kn: "ಶಾಲಾ ಆಡಳಿತ" } },
  { role: { en: "Assistant Teacher", kn: "ಸಹ ಶಿಕ್ಷಕರು" }, subject: { en: "Kannada", kn: "ಕನ್ನಡ" } },
  { role: { en: "Assistant Teacher", kn: "ಸಹ ಶಿಕ್ಷಕರು" }, subject: { en: "English", kn: "ಆಂಗ್ಲ" } },
  { role: { en: "Assistant Teacher", kn: "ಸಹ ಶಿಕ್ಷಕರು" }, subject: { en: "Mathematics", kn: "ಗಣಿತ" } },
  { role: { en: "Assistant Teacher", kn: "ಸಹ ಶಿಕ್ಷಕರು" }, subject: { en: "Science", kn: "ವಿಜ್ಞಾನ" } },
  { role: { en: "Assistant Teacher", kn: "ಸಹ ಶಿಕ್ಷಕರು" }, subject: { en: "Social Science", kn: "ಸಮಾಜ ವಿಜ್ಞಾನ" } },
  { role: { en: "Physical Education Teacher", kn: "ದೈಹಿಕ ಶಿಕ್ಷಣ ಶಿಕ್ಷಕರು" }, subject: { en: "Sports and games", kn: "ಕ್ರೀಡೆ ಮತ್ತು ಆಟಗಳು" } },
  { role: { en: "Computer Teacher", kn: "ಗಣಕಯಂತ್ರ ಶಿಕ್ಷಕರು" }, subject: { en: "Computer literacy", kn: "ಗಣಕ ಜ್ಞಾನ" } },
];

/* ── Notices. ───────────────────────────────────────────────── */

export type Notice = {
  id: string;
  date: string; // ISO date
  title: Localized;
  body: Localized;
  sample?: boolean;
};

export const noticesPage = {
  title: { en: "Notices", kn: "ಸೂಚನೆಗಳು" },
  intro: {
    en: "Announcements from the school office for parents and students. New notices appear at the top.",
    kn: "ಪೋಷಕರು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ಶಾಲಾ ಕಚೇರಿಯ ಪ್ರಕಟಣೆಗಳು. ಹೊಸ ಸೂಚನೆಗಳು ಮೇಲ್ಭಾಗದಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
  },
  note: {
    en: "Every notice on this page today is a sample, written to show the layout. Real notices will replace them in the next stage.",
    kn: "ಇಂದು ಈ ಪುಟದಲ್ಲಿರುವ ಪ್ರತಿ ಸೂಚನೆಯೂ ಮಾದರಿಯಾಗಿದೆ, ರಚನೆಯನ್ನು ತೋರಿಸಲು ಬರೆಯಲಾಗಿದೆ. ಮುಂದಿನ ಹಂತದಲ್ಲಿ ನಿಜವಾದ ಸೂಚನೆಗಳು ಇವುಗಳನ್ನು ಬದಲಾಯಿಸುತ್ತವೆ.",
  },
  empty: { en: "No notices yet.", kn: "ಇನ್ನೂ ಸೂಚನೆಗಳಿಲ್ಲ." },
};

export const notices: Notice[] = [
  {
    id: "sample-admissions",
    date: "2027-01-05",
    sample: true,
    title: { en: "Admissions open for the coming academic year", kn: "ಮುಂಬರುವ ಶೈಕ್ಷಣಿಕ ವರ್ಷಕ್ಕೆ ಪ್ರವೇಶ ಆರಂಭ" },
    body: {
      en: "Sample notice. Parents can admit their child at the school office during office hours. Bring the documents listed on the Admissions page. There is no fee of any kind.",
      kn: "ಮಾದರಿ ಸೂಚನೆ. ಕಚೇರಿ ಸಮಯದಲ್ಲಿ ಪೋಷಕರು ತಮ್ಮ ಮಗುವನ್ನು ಶಾಲಾ ಕಚೇರಿಯಲ್ಲಿ ಸೇರಿಸಬಹುದು. ಪ್ರವೇಶ ಪುಟದಲ್ಲಿ ತಿಳಿಸಿರುವ ದಾಖಲೆಗಳನ್ನು ತನ್ನಿ. ಯಾವುದೇ ರೀತಿಯ ಶುಲ್ಕ ಇಲ್ಲ.",
    },
  },
  {
    id: "sample-meeting",
    date: "2027-01-12",
    sample: true,
    title: { en: "Parents' meeting for all classes", kn: "ಎಲ್ಲಾ ತರಗತಿಗಳ ಪೋಷಕರ ಸಭೆ" },
    body: {
      en: "Sample notice. A parents' meeting will be held in the school hall. Class teachers will share progress and attendance. A real date and time will be published here.",
      kn: "ಮಾದರಿ ಸೂಚನೆ. ಶಾಲಾ ಸಭಾಂಗಣದಲ್ಲಿ ಪೋಷಕರ ಸಭೆ ನಡೆಯಲಿದೆ. ತರಗತಿ ಶಿಕ್ಷಕರು ಪ್ರಗತಿ ಮತ್ತು ಹಾಜರಾತಿಯನ್ನು ತಿಳಿಸುತ್ತಾರೆ. ನಿಜವಾದ ದಿನಾಂಕ ಮತ್ತು ಸಮಯವನ್ನು ಇಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗುತ್ತದೆ.",
    },
  },
  {
    id: "sample-exam",
    date: "2027-01-20",
    sample: true,
    title: { en: "Revision tests before the annual examination", kn: "ವಾರ್ಷಿಕ ಪರೀಕ್ಷೆಗೆ ಮೊದಲು ಪುನರಾವರ್ತನಾ ಪರೀಕ್ಷೆಗಳು" },
    body: {
      en: "Sample notice. Revision tests will be held in every subject. Students should bring their textbooks and notebooks. The timetable will be written on the class board.",
      kn: "ಮಾದರಿ ಸೂಚನೆ. ಪ್ರತಿ ವಿಷಯದಲ್ಲೂ ಪುನರಾವರ್ತನಾ ಪರೀಕ್ಷೆಗಳು ನಡೆಯಲಿವೆ. ವಿದ್ಯಾರ್ಥಿಗಳು ಪಠ್ಯಪುಸ್ತಕ ಮತ್ತು ನೋಟ್ಬುಕ್ ತರಬೇಕು. ವೇಳಾಪಟ್ಟಿಯನ್ನು ತರಗತಿ ಹಲಗೆಯಲ್ಲಿ ಬರೆಯಲಾಗುತ್ತದೆ.",
    },
  },
  {
    id: "sample-holiday",
    date: "2027-01-26",
    sample: true,
    title: { en: "Republic Day celebration", kn: "ಗಣರಾಜ್ಯೋತ್ಸವ ಆಚರಣೆ" },
    body: {
      en: "Sample notice. Flag hoisting in the school ground in the morning, followed by cultural programmes by students. Parents are welcome to attend.",
      kn: "ಮಾದರಿ ಸೂಚನೆ. ಬೆಳಿಗ್ಗೆ ಶಾಲಾ ಮೈದಾನದಲ್ಲಿ ಧ್ವಜಾರೋಹಣ, ನಂತರ ವಿದ್ಯಾರ್ಥಿಗಳ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು. ಪೋಷಕರಿಗೆ ಆಹ್ವಾನ.",
    },
  },
];

/* ── Achievements. ──────────────────────────────────────────── */

export const achievementsPage = {
  title: { en: "Achievements", kn: "ಸಾಧನೆಗಳು" },
  intro: {
    en: "The school's SSLC results, year by year, and the students who topped each year. Results are given as the percentage of students who appeared and passed.",
    kn: "ಶಾಲೆಯ ವರ್ಷವಾರು ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ಫಲಿತಾಂಶಗಳು, ಮತ್ತು ಪ್ರತಿ ವರ್ಷ ಅಗ್ರಸ್ಥಾನ ಪಡೆದ ವಿದ್ಯಾರ್ಥಿಗಳು. ಪರೀಕ್ಷೆಗೆ ಕುಳಿತು ಉತ್ತೀರ್ಣರಾದ ವಿದ್ಯಾರ್ಥಿಗಳ ಶೇಕಡಾವಾರು ಇಲ್ಲಿ ನೀಡಲಾಗಿದೆ.",
  },
  note: {
    en: "Results and marks are as the school published them. Sports and cultural achievements will be added when the school sends them.",
    kn: "ಫಲಿತಾಂಶ ಮತ್ತು ಅಂಕಗಳು ಶಾಲೆ ಪ್ರಕಟಿಸಿದಂತೆ ಇವೆ. ಕ್ರೀಡಾ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಸಾಧನೆಗಳನ್ನು ಶಾಲೆ ಕಳುಹಿಸಿದ ನಂತರ ಸೇರಿಸಲಾಗುತ್ತದೆ.",
  },
};

/* ── Gallery. ───────────────────────────────────────────────── */

export const galleryPage = {
  title: { en: "Gallery", kn: "ಚಿತ್ರಗಳು" },
  intro: {
    en: "Photographs of the school, the classrooms and school events.",
    kn: "ಶಾಲೆ, ತರಗತಿ ಕೊಠಡಿಗಳು ಮತ್ತು ಶಾಲಾ ಕಾರ್ಯಕ್ರಮಗಳ ಭಾವಚಿತ್ರಗಳು.",
  },
  note: {
    en: "Only the building photograph is real so far. Photographs of students are not published without written permission from a parent, so the frames below stay empty until the school collects that permission.",
    kn: "ಸದ್ಯಕ್ಕೆ ಕಟ್ಟಡದ ಭಾವಚಿತ್ರ ಮಾತ್ರ ನಿಜವಾದದ್ದು. ಪೋಷಕರ ಲಿಖಿತ ಅನುಮತಿ ಇಲ್ಲದೆ ವಿದ್ಯಾರ್ಥಿಗಳ ಭಾವಚಿತ್ರಗಳನ್ನು ಪ್ರಕಟಿಸುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಕೆಳಗಿನ ಚೌಕಟ್ಟುಗಳು ಅನುಮತಿ ಸಿಕ್ಕುವವರೆಗೆ ಖಾಲಿ ಇರುತ್ತವೆ.",
  },
};

export type GalleryItem = { caption: Localized; src?: string; alt?: Localized };

export const galleryItems: GalleryItem[] = [
  {
    caption: { en: "The school building", kn: "ಶಾಲಾ ಕಟ್ಟಡ" },
    src: "/building-gallery.webp",
    alt: {
      en: "The front of the school building, with the school's name painted along the wall and coconut palms behind the roof.",
      kn: "ಶಾಲಾ ಕಟ್ಟಡದ ಮುಂಭಾಗ, ಗೋಡೆಯ ಮೇಲೆ ಶಾಲೆಯ ಹೆಸರು ಬರೆಯಲಾಗಿದೆ, ಛಾವಣಿಯ ಹಿಂದೆ ತೆಂಗಿನ ಮರಗಳು.",
    },
  },
  { caption: { en: "A classroom", kn: "ಒಂದು ತರಗತಿ ಕೊಠಡಿ" } },
  { caption: { en: "The library", kn: "ಗ್ರಂಥಾಲಯ" } },
  { caption: { en: "The playground", kn: "ಆಟದ ಮೈದಾನ" } },
  { caption: { en: "Independence Day", kn: "ಸ್ವಾತಂತ್ರ್ಯ ದಿನಾಚರಣೆ" } },
  { caption: { en: "Science exhibition", kn: "ವಿಜ್ಞಾನ ಪ್ರದರ್ಶನ" } },
];

/* ── Contact. ───────────────────────────────────────────────── */

export const contactPage = {
  title: { en: "Contact", kn: "ಸಂಪರ್ಕ" },
  intro: {
    en: "The school office answers questions about admission, documents, attendance and the midday meal. Call, visit, or write to us.",
    kn: "ಪ್ರವೇಶ, ದಾಖಲೆಗಳು, ಹಾಜರಾತಿ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ಊಟದ ಬಗ್ಗೆ ಶಾಲಾ ಕಚೇರಿ ಉತ್ತರ ನೀಡುತ್ತದೆ. ಕರೆ ಮಾಡಿ, ಭೇಟಿ ನೀಡಿ, ಅಥವಾ ನಮಗೆ ಬರೆಯಿರಿ.",
  },
  addressTitle: { en: "Address", kn: "ವಿಳಾಸ" },
  phoneTitle: { en: "Phone", kn: "ದೂರವಾಣಿ" },
  emailTitle: { en: "Email", kn: "ಇಮೇಲ್" },
  timingsTitle: { en: "Timings", kn: "ಸಮಯ" },
  classTimingsLabel: { en: "School hours", kn: "ಶಾಲಾ ಸಮಯ" },
  officeTimingsLabel: { en: "Office hours", kn: "ಕಚೇರಿ ಸಮಯ" },
  visitTitle: { en: "Visiting the school", kn: "ಶಾಲೆಗೆ ಭೇಟಿ" },
  visitBody: {
    en: "Come to the office first. The headmistress or a teacher will take you to the class you want to see. Visitors are asked to sign the register at the gate.",
    kn: "ಮೊದಲು ಕಚೇರಿಗೆ ಬನ್ನಿ. ಮುಖ್ಯೋಪಾಧ್ಯಾಯಿನಿಯವರು ಅಥವಾ ಶಿಕ್ಷಕರು ನೀವು ನೋಡಲು ಬಯಸುವ ತರಗತಿಗೆ ಕರೆದೊಯ್ಯುತ್ತಾರೆ. ಬಾಗಿಲಿನಲ್ಲಿ ಸಂದರ್ಶಕರ ದಾಖಲೆಗೆ ಸಹಿ ಹಾಕಬೇಕು.",
  },
  formTitle: { en: "Send an enquiry", kn: "ವಿಚಾರಣೆ ಕಳುಹಿಸಿ" },
  formNote: {
    en: "This form is not connected yet. For now, please call the school. The form will start reaching the office in the next stage of the site.",
    kn: "ಈ ನಮೂನೆ ಇನ್ನೂ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ. ಸದ್ಯಕ್ಕೆ ದಯವಿಟ್ಟು ಶಾಲೆಗೆ ಕರೆ ಮಾಡಿ. ಮುಂದಿನ ಹಂತದಲ್ಲಿ ನಮೂನೆ ಕಚೇರಿಗೆ ತಲುಪಲಿದೆ.",
  },
  fieldName: { en: "Your name", kn: "ನಿಮ್ಮ ಹೆಸರು" },
  fieldPhone: { en: "Phone number", kn: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ" },
  fieldEmail: { en: "Email (optional)", kn: "ಇಮೇಲ್ (ಐಚ್ಛಿಕ)" },
  fieldMessage: { en: "Your question", kn: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ" },
  fieldNamePlaceholder: { en: "For example, Lakshmi", kn: "ಉದಾಹರಣೆಗೆ, ಲಕ್ಷ್ಮಿ" },
  fieldPhonePlaceholder: { en: "10-digit mobile number", kn: "10 ಅಂಕಿಗಳ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ" },
  fieldMessagePlaceholder: {
    en: "For example, I would like to admit my daughter to Class 8.",
    kn: "ಉದಾಹರಣೆಗೆ, ನನ್ನ ಮಗಳನ್ನು 8ನೇ ತರಗತಿಗೆ ಸೇರಿಸಲು ಬಯಸುತ್ತೇನೆ.",
  },
  submit: { en: "Send enquiry", kn: "ವಿಚಾರಣೆ ಕಳುಹಿಸಿ" },
  submitDisabledNote: {
    en: "Not yet connected",
    kn: "ಇನ್ನೂ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ",
  },
};

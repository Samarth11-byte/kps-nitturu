/**
 * ─────────────────────────────────────────────────────────────
 *  ONE FILE FOR EVERY WORD ON THE SITE.
 *  English and Kannada sit side by side for each string, so a
 *  new notice or a changed line only ever has to be added here.
 *
 *  Everything in this file is real and confirmed by the school. If a fact
 *  is not known yet, it does not go on the site at all.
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
    kn: "ಶಾಲಾ ಶಿಕ್ಷಣ ಇಲಾಖೆಯ ಅಧೀನದಲ್ಲಿ ಕರ್ನಾಟಕ ಪಬ್ಲಿಕ್ ಸ್ಕೂಲ್ (KPSC)",
  } as Localized,
  motto: {
    en: "Learning with character",
    kn: "ಗುಣದೊಂದಿಗೆ ಕಲಿಕೆ",
  } as Localized,
  address: {
    en: ["Nitturu", "Hassan taluk, Hassan district", "Karnataka"],
    kn: ["ನಿಟ್ಟೂರು", "ಹಾಸನ ತಾಲೂಕು, ಹಾಸನ ಜಿಲ್ಲೆ", "ಕರ್ನಾಟಕ"],
  },
  phone: "9483821724",
  kseabCode: "124LL",
  established: { en: "2003-04", kn: "2003-04" } as Localized,
  classes: { en: "Classes 8 to 10", kn: "8ರಿಂದ 10ನೇ ತರಗತಿ" } as Localized,
  medium: { en: "Kannada and English medium", kn: "ಕನ್ನಡ ಮತ್ತು ಆಂಗ್ಲ ಮಾಧ್ಯಮ" } as Localized,
  classTimings: {
    en: "9:30 am to 4:30 pm",
    kn: "ಬೆಳಿಗ್ಗೆ 9:30ರಿಂದ ಸಂಜೆ 4:30",
  } as Localized,
};

/**
 * Pages that are built but not yet in the navigation, because the school has
 * not sent the content for them. Flip a flag to true and its page and nav item
 * come back together; nothing else has to change.
 */
export const pageFlags = {
  faculty: true,
  notices: false,
  events: false,
  gallery: false,
  /** Off until the school's login service is connected. See docs/admin-backend.md. */
  admin: false,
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



/* ── Navigation and shared interface words. ─────────────────── */

export const ui = {
  skipToContent: { en: "Skip to content", kn: "ಮುಖ್ಯ ಪಠ್ಯಕ್ಕೆ ಹೋಗಿ" },
  languageLabel: { en: "Language", kn: "ಭಾಷೆ" },
  menu: { en: "Menu", kn: "ಮೆನು" },
  close: { en: "Close", kn: "ಮುಚ್ಚಿ" },
  nav: {
    home: { en: "Home", kn: "ಮುಖಪುಟ" },
    about: { en: "About", kn: "ಶಾಲೆಯ ಬಗ್ಗೆ" },
    admissions: { en: "Admissions", kn: "ಪ್ರವೇಶ" },
    faculty: { en: "Faculty", kn: "ಶಿಕ್ಷಕರು" },
    notices: { en: "Notices", kn: "ಸೂಚನೆಗಳು" },
    events: { en: "Events", kn: "ಕಾರ್ಯಕ್ರಮಗಳು" },
    achievements: { en: "Achievements", kn: "ಸಾಧನೆಗಳು" },
    gallery: { en: "Gallery", kn: "ಚಿತ್ರಗಳು" },
    contact: { en: "Contact", kn: "ಸಂಪರ್ಕ" },
  },
  backHome: { en: "Back to home", kn: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" },
  footerQuickLinks: { en: "Pages", kn: "ಪುಟಗಳು" },
  footerContact: { en: "Contact", kn: "ಸಂಪರ್ಕ" },
  footerCodes: { en: "School code", kn: "ಶಾಲಾ ಸಂಕೇತ" },
  kseabLabel: { en: "KSEAB index", kn: "KSEAB ಸೂಚ್ಯಂಕ" },
  rights: {
    en: "Government of Karnataka · Department of School Education",
    kn: "ಕರ್ನಾಟಕ ಸರ್ಕಾರ · ಶಾಲಾ ಶಿಕ್ಷಣ ಇಲಾಖೆ",
  },
  notFoundTitle: { en: "This page does not exist", kn: "ಈ ಪುಟ ಇಲ್ಲ" },
  notFoundBody: {
    en: "The page you asked for has moved, or never existed. The home page has links to everything.",
    kn: "ನೀವು ಕೇಳಿದ ಪುಟ ಸ್ಥಳಾಂತರಗೊಂಡಿದೆ ಅಥವಾ ಎಂದೂ ಇರಲಿಲ್ಲ. ಮುಖಪುಟದಲ್ಲಿ ಎಲ್ಲದಕ್ಕೂ ಕೊಂಡಿಗಳಿವೆ.",
  },
};

/* ── Home. ──────────────────────────────────────────────────── */

export const home = {
  heroAlt: {
    en: "The school building at Nitturu with its name painted along the front, coconut palms behind the roof, and students lined up in the ground in front for the morning assembly.",
    kn: "ನಿಟ್ಟೂರಿನ ಶಾಲಾ ಕಟ್ಟಡ, ಮುಂಭಾಗದಲ್ಲಿ ಶಾಲೆಯ ಹೆಸರು ಬರೆದಿದೆ, ಛಾವಣಿಯ ಹಿಂದೆ ತೆಂಗಿನ ಮರಗಳು, ಮತ್ತು ಬೆಳಗಿನ ಸಭೆಗೆ ಮುಂದಿನ ಅಂಗಳದಲ್ಲಿ ಸಾಲಾಗಿ ನಿಂತಿರುವ ವಿದ್ಯಾರ್ಥಿಗಳು.",
  },
  plateEyebrow: { en: "Karnataka Public School · Hassan taluk", kn: "ಕರ್ನಾಟಕ ಪಬ್ಲಿಕ್ ಸ್ಕೂಲ್ · ಹಾಸನ ತಾಲೂಕು" },
  headline: {
    en: "Five 100% SSLC results in ten years.",
    kn: "ಹತ್ತು ವರ್ಷಗಳಲ್ಲಿ ಐದು ಬಾರಿ ಶೇ. 100ರಷ್ಟು ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ಫಲಿತಾಂಶ.",
  },
  headlineSub: {
    en: "A government high school for Classes 8 to 10 in Nitturu, Hassan taluk. Education here is free: textbooks, uniform and a hot midday meal. The results are a record you can check year by year.",
    kn: "ಇದು ಹಾಸನ ತಾಲೂಕಿನ ನಿಟ್ಟೂರಿನಲ್ಲಿರುವ 8ರಿಂದ 10ನೇ ತರಗತಿಗಳ ಸರ್ಕಾರಿ ಪ್ರೌಢಶಾಲೆ. ಇಲ್ಲಿ ಶಿಕ್ಷಣ ಉಚಿತ: ಪಠ್ಯಪುಸ್ತಕ, ಸಮವಸ್ತ್ರ ಮತ್ತು ಬಿಸಿ ಮಧ್ಯಾಹ್ನದ ಊಟ. ಫಲಿತಾಂಶವನ್ನು ವರ್ಷವಾರು ಪರಿಶೀಲಿಸಬಹುದು.",
  },
  ctaPrimary: { en: "How to admit your child", kn: "ಮಗುವನ್ನು ಸೇರಿಸುವುದು ಹೇಗೆ" },
  ctaSecondary: { en: "See the results", kn: "ಫಲಿತಾಂಶಗಳನ್ನು ನೋಡಿ" },
  factsLabel: { en: "At a glance", kn: "ಒಂದು ನೋಟದಲ್ಲಿ" },
  factEstablished: { en: "Established", kn: "ಸ್ಥಾಪನೆ" },
  factClasses: { en: "Classes", kn: "ತರಗತಿಗಳು" },
  factLatest: { en: "SSLC 2025-26", kn: "ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ 2025-26" },
  factPlace: { en: "Location", kn: "ಸ್ಥಳ" },
  factLatestValue: { en: "100% pass", kn: "ಶೇ. 100 ಉತ್ತೀರ್ಣ" },
  messageEyebrow: { en: "From the Headmistress", kn: "ಮುಖ್ಯೋಪಾಧ್ಯಾಯಿನಿಯವರಿಂದ" },
  messageBody: {
    en: "Every child who walks through our gate comes from a family that has trusted us with something precious. Our work is to keep that trust: steady teaching, a safe campus, and a word of encouragement on the days a child needs it. You are always welcome to visit, sit in a class, and ask us anything.",
    kn: "ನಮ್ಮ ಬಾಗಿಲು ದಾಟಿ ಒಳಗೆ ಬರುವ ಪ್ರತಿ ಮಗುವಿನ ಮನೆಯವರು ನಮ್ಮ ಮೇಲೆ ಅಮೂಲ್ಯವಾದ ನಂಬಿಕೆಯನ್ನು ಇಟ್ಟಿದ್ದಾರೆ. ಆ ನಂಬಿಕೆಯನ್ನು ಉಳಿಸುವುದೇ ನಮ್ಮ ಕೆಲಸ: ನಿಯಮಿತ ಬೋಧನೆ, ಸುರಕ್ಷಿತ ಆವರಣ, ಮತ್ತು ಮಗುವಿಗೆ ಅಗತ್ಯವಿರುವ ದಿನ ಪ್ರೋತ್ಸಾಹದ ಮಾತು. ನೀವು ಯಾವಾಗಲೂ ಶಾಲೆಗೆ ಬಂದು ತರಗತಿಯಲ್ಲಿ ಕುಳಿತು ನಮಗೆ ಏನನ್ನಾದರೂ ಕೇಳಬಹುದು.",
  },
  messageAttribution: {
    en: "Jyothi D, Headmistress, Karnataka Public School, Nitturu",
    kn: "ಜ್ಯೋತಿ ಡಿ., ಮುಖ್ಯೋಪಾಧ್ಯಾಯಿನಿ, ಕರ್ನಾಟಕ ಪಬ್ಲಿಕ್ ಸ್ಕೂಲ್, ನಿಟ್ಟೂರು",
  },
  messageLink: { en: "About the school", kn: "ಶಾಲೆಯ ಬಗ್ಗೆ" },
  freeBandEyebrow: { en: "Admissions", kn: "ಪ್ರವೇಶ" },
  freeBandTitle: { en: "Education here costs nothing.", kn: "ಇಲ್ಲಿ ಶಿಕ್ಷಣಕ್ಕೆ ಯಾವುದೇ ಶುಲ್ಕವಿಲ್ಲ." },
  freeBandBody: {
    en: "No admission fee, no tuition fee, no donation. Textbooks, uniform and the midday meal are provided by the school.",
    kn: "ಪ್ರವೇಶ ಶುಲ್ಕವಿಲ್ಲ, ಬೋಧನಾ ಶುಲ್ಕವಿಲ್ಲ, ದೇಣಿಗೆ ಇಲ್ಲ. ಪಠ್ಯಪುಸ್ತಕ, ಸಮವಸ್ತ್ರ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ಊಟವನ್ನು ಶಾಲೆಯೇ ಒದಗಿಸುತ್ತದೆ.",
  },
  freeBandCta: { en: "Admission details and documents", kn: "ಪ್ರವೇಶ ವಿವರಗಳು ಮತ್ತು ದಾಖಲೆಗಳು" },
  contactEyebrow: { en: "Visit us", kn: "ನಮ್ಮನ್ನು ಭೇಟಿ ಮಾಡಿ" },
  contactTitle: { en: "Come to the school office", kn: "ಶಾಲಾ ಕಛೇರಿಗೆ ಬನ್ನಿ" },
  contactNote: {
    en: "Parents are welcome without an appointment during office hours. Bring the child along if you are asking about admission.",
    kn: "ಕಛೇರಿ ಸಮಯದಲ್ಲಿ ಮುಂಚಿತ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಇಲ್ಲದೆಯೇ ಪೋಷಕರು ಬರಬಹುದು. ಪ್ರವೇಶದ ಬಗ್ಗೆ ಕೇಳಲು ಬಂದರೆ ಮಗುವನ್ನೂ ಕರೆತನ್ನಿ.",
  },
};

/* ── Results section (home and achievements). ───────────────── */

export const resultsSection = {
  eyebrow: { en: "SSLC results", kn: "ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ಫಲಿತಾಂಶ" },
  latestYear: "2025-26",
  latestLabel: {
    en: "SSLC 2025-26 · pass percentage",
    kn: "ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ 2025-26 · ಉತ್ತೀರ್ಣ ಶೇಖಡಾವಾರು",
  },
  title: {
    en: "Every student who sat the SSLC in 2025-26 passed.",
    kn: "2025-26ರಲ್ಲಿ ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ಪರೀಕ್ಷೆಗೆ ಹಾಜರಾದ ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿಯೂ ಉತ್ತೀರ್ಣರಾದರು.",
  },
  lead: {
    en: "That is the fifth 100% year in the last ten.",
    kn: "ಕಳೆದ ಹತ್ತು ವರ್ಷಗಳಲ್ಲಿ ಇದು ಐದನೇ ಶೇ. 100ರ ವರ್ಷ.",
  },
  stripLabel: { en: "Pass percentage, year by year", kn: "ವರ್ಷವಾರು ಉತ್ತೀರ್ಣ ಶೇಖಡಾವಾರು" },
  note: {
    en: "Results as published by the school. Percentages are of students who appeared for the examination.",
    kn: "ಫಲಿತಾಂಶಗಳು ಶಾಲೆ ಪ್ರಕಟಿಸಿದಂತೆ ಇವೆ. ಶೇಖಡಾವಾರುಗಳು ಪರೀಕ್ಷೆಗೆ ಹಾಜರಾದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತವೆ.",
  },
};



/* ── About. ─────────────────────────────────────────────────── */

export const about = {
  title: { en: "About the school", kn: "ಶಾಲೆಯ ಬಗ್ಗೆ" },
  intro: {
    en: "Karnataka Public School, Nitturu is a government high school in Hassan taluk, run by the Department of School Education under the Karnataka Public School scheme. Children from Nitturu and the villages around it study here in Classes 8 to 10, and the school is free for every one of them.",
    kn: "ಕರ್ನಾಟಕ ಪಬ್ಲಿಕ್ ಸ್ಕೂಲ್, ನಿಟ್ಟೂರು ಹಾಸನ ತಾಲೂಕಿನ ಸರ್ಕಾರಿ ಪ್ರೌಢಶಾಲೆ. ಇದು ಶಾಲಾ ಶಿಕ್ಷಣ ಇಲಾಖೆಯ ಕರ್ನಾಟಕ ಪಬ್ಲಿಕ್ ಸ್ಕೂಲ್ ಯೋಜನೆಯ ಅಡಿಯಲ್ಲಿ ನಡೆಯುತ್ತದೆ. ನಿಟ್ಟೂರು ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ಹಳ್ಳಿಗಳ ಮಕ್ಕಳು ಇಲ್ಲಿ 8ರಿಂದ 10ನೇ ತರಗತಿಯವರೆಗೆ ಓದುತ್ತಾರೆ, ಮತ್ತು ಪ್ರತಿ ಮಗುವಿಗೂ ಶಾಲೆ ಉಚಿತ.",
  },
  facts: {
    established: { en: "Established", kn: "ಸ್ಥಾಪನೆ" },
    classes: { en: "Classes", kn: "ತರಗತಿಗಳು" },
    medium: { en: "Medium", kn: "ಮಾಧ್ಯಮ" },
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
      kn: "ಬೆಳಿಗ್ಗೆ 9:30ರಿಂದ ಸಂಜೆ 4:30ರವರೆಗೆ ಪೂರ್ಣ ಶಾಲಾ ದಿನ, ನಡುವೆ ಮಧ್ಯಾಹ್ನದ ಊಟ.",
    },
    {
      en: "A class register and attendance that parents can ask about at any time.",
      kn: "ಪೋಷಕರು ಯಾವಾಗ ಬೇಕಾದರೂ ಕೇಳಬಹುದಾದ ತರಗತಿ ದಾಖಲೆ ಮತ್ತು ಹಾಜರಾತಿ.",
    },
    {
      en: "No child turned away for want of a document. The office will tell you what to bring and how to get it.",
      kn: "ದಾಖಲೆ ಇಲ್ಲ ಎಂದು ಯಾವ ಮಗುವನ್ನೂ ಹಿಂತಿರುಗಿಸುವುದಿಲ್ಲ. ಏನು ತರಬೇಕು, ಅದನ್ನು ಹೇಗೆ ಪಡೆಯಬೇಕು ಎಂದು ಕಛೇರಿ ತಿಳಿಸುತ್ತದೆ.",
    },
    {
      en: "Meetings with parents each term, and a headmistress who will take your call.",
      kn: "ಪ್ರತಿ ಅವಧಿಯಲ್ಲೂ ಪೋಷಕರ ಸಭೆ, ಮತ್ತು ನಿಮ್ಮ ಕರೆ ಸ್ವೀಕರಿಸುವ ಮುಖ್ಯೋಪಾಧ್ಯಾಯಿನಿ.",
    },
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
    kn: "ಶಾಲೆಯಲ್ಲಿ 8ರಿಂದ 10ನೇ ತರಗತಿಯವರೆಗೆ ತರಗತಿಗಳು ನಡೆಯುತ್ತವೆ.",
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
        en: "The school supplies uniform. Tell the office your child's size at admission.",
        kn: "ಸಮವಸ್ತ್ರವನ್ನು ಶಾಲೆಯೇ ಒದಗಿಸುತ್ತದೆ. ಪ್ರವೇಶದ ಸಮಯದಲ್ಲಿ ಮಗುವಿನ ಅಳತೆಯನ್ನು ಕಛೇರಿಗೆ ತಿಳಿಸಿ.",
      },
    },
    {
      title: { en: "Midday meal", kn: "ಮಧ್ಯಾಹ್ನದ ಊಟ" },
      body: {
        en: "A hot cooked meal is served every school day under PM Poshan, the national midday meal scheme.",
        kn: "ಪ್ರಧಾನಮಂತ್ರಿ ಪೋಷಣ್ ಎಂಬ ರಾಷ್ಟ್ರೀಯ ಮಧ್ಯಾಹ್ನದ ಊಟ ಯೋಜನೆಯಡಿ ಪ್ರತಿ ಶಾಲಾ ದಿನವೂ ಬಿಸಿ ಊಟ ನೀಡಲಾಗುತ್ತದೆ.",
      },
    },
  ],
  docsTitle: { en: "Documents to bring", kn: "ತರಬೇಕಾದ ದಾಖಲೆಗಳು" },
  docsNote: {
    en: "Bring what you have. If a document is missing, come anyway and the office will tell you how to get it.",
    kn: "ನಿಮ್ಮ ಬಳಿ ಇರುವುದನ್ನು ತನ್ನಿ. ಯಾವುದಾದರೂ ದಾಖಲೆ ಇಲ್ಲದಿದ್ದರೂ ಬನ್ನಿ, ಅದನ್ನು ಹೇಗೆ ಪಡೆಯಬೇಕೆಂದು ಕಛೇರಿ ತಿಳಿಸುತ್ತದೆ.",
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
      title: { en: "Come to the school office", kn: "ಶಾಲಾ ಕಛೇರಿಗೆ ಬನ್ನಿ" },
      body: {
        en: "Come during office hours with the child and the documents you have. No appointment is needed.",
        kn: "ಕಛೇರಿ ಸಮಯದಲ್ಲಿ ಮಗು ಮತ್ತು ನಿಮ್ಮ ಬಳಿ ಇರುವ ದಾಖಲೆಗಳೊಂದಿಗೆ ಬನ್ನಿ. ಮುಂಚಿತ ಅಪಾಯಿಂಟ್ಮೆಂಟ್ ಬೇಕಿಲ್ಲ.",
      },
    },
    {
      title: { en: "The office fills the admission register", kn: "ಕಛೇರಿ ಪ್ರವೇಶ ನೋಂದಣಿ ಪುಸ್ತಕ ಭರ್ತಿ ಮಾಡುತ್ತದೆ" },
      body: {
        en: "A teacher or the headmistress writes the child's details and gives you a receipt for the documents.",
        kn: "ಶಿಕ್ಷಕರು ಅಥವಾ ಮುಖ್ಯೋಪಾಧ್ಯಾಯಿನಿಯವರು ಮಗುವಿನ ವಿವರಗಳನ್ನು ಬರೆದು ದಾಖಲೆಗಳ ಸ್ವೀಕೃತಿ ಚೀಟಿ ನೀಡುತ್ತಾರೆ.",
      },
    },
    {
      title: { en: "The child starts class", kn: "ಮಗು ತರಗತಿಗೆ ಸೇರುತ್ತದೆ" },
      body: {
        en: "Textbooks and uniform are handed over, and the child is taken to the class on the same day or the next working day.",
        kn: "ಪಠ್ಯಪುಸ್ತಕ ಮತ್ತು ಸಮವಸ್ತ್ರ ನೀಡಿ, ಅದೇ ದಿನ ಅಥವಾ ಮುಂದಿನ ಕೆಲಸದ ದಿನ ಮಗುವನ್ನು ತರಗತಿಗೆ ಕರೆದೊಯ್ಯಲಾಗುತ್ತದೆ.",
      },
    },
  ],
  questionsTitle: { en: "Questions parents ask", kn: "ಪೋಷಕರು ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು" },
  faq: [
    {
      q: { en: "Is there any fee at all?", kn: "ಯಾವುದಾದರೂ ಶುಲ್ಕ ಇದೆಯೇ?" },
      a: {
        en: "No. Government schools do not charge admission or tuition fees. Textbooks, uniform and the midday meal are free.",
        kn: "ಇಲ್ಲ. ಸರ್ಕಾರಿ ಶಾಲೆಗಳು ಪ್ರವೇಶ ಶುಲ್ಕ ಅಥವಾ ಬೋಧನಾ ಶುಲ್ಕ ವಿಧಿಸುವುದಿಲ್ಲ. ಪಠ್ಯಪುಸ್ತಕ, ಸಮವಸ್ತ್ರ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ಊಟ ಉಚಿತ.",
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
        kn: "ಇಲ್ಲ. ವರ್ಗಾವಣೆ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಕೊನೆಯ ಅಂಕಪಟ್ಟಿ ತನ್ನಿ, ಮಗುವನ್ನು ಸೂಕ್ತ ತರಗತಿಗೆ ಸೇರಿಸಲಾಗುತ್ತದೆ.",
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
    en: "Seven teaching staff, the headmistress among them, and two support staff.",
    kn: "ಮುಖ್ಯೋಪಾಧ್ಯಾಯಿನಿಯವರೂ ಸೇರಿ ಏಳು ಬೋಧನಾ ಸಿಬ್ಬಂದಿ, ಮತ್ತು ಇಬ್ಬರು ಸಹಾಯಕ ಸಿಬ್ಬಂದಿ.",
  },
  degreeLabel: { en: "Qualification", kn: "ಅರ್ಹತೆ" },
  headTitle: { en: "Headmistress", kn: "ಮುಖ್ಯೋಪಾಧ್ಯಾಯಿನಿ" },
  teachersTitle: { en: "Teaching staff", kn: "ಬೋಧನಾ ಸಿಬ್ಬಂದಿ" },
  supportTitle: { en: "Support staff", kn: "ಸಹಾಯಕ ಸಿಬ್ಬಂದಿ" },
};

export type StaffMember = {
  /** Name as the school writes it, in English and in Kannada. */
  name: { en: string; kn: string };
  /** The list the person appears under on the Faculty page. */
  group: "headmistress" | "teaching" | "support";
  /** The subject they teach, or the post they hold. Left out for support staff, who have no subject. */
  line?: Localized;
  /** Qualification as the school lists it. */
  degree: Localized;
};

/** Names, subjects and qualifications as the school gave them. No dates of birth, no staff numbers, no joining dates. */
export const staff: StaffMember[] = [
  {
    name: { en: "Jyothi D", kn: "ಜ್ಯೋತಿ ಡಿ." },
    group: "headmistress",
    line: { en: "Kannada", kn: "ಕನ್ನಡ" },
    degree: { en: "KES", kn: "KES" },
  },
  {
    name: { en: "Zakira Banu G N", kn: "ಝಾಕಿರ ಬಾನು ಜಿ.ಎನ್." },
    group: "teaching",
    line: { en: "Physical Education", kn: "ದೈಹಿಕ ಶಿಕ್ಷಣ" },
    degree: { en: "B.A., B.P.Ed", kn: "B.A., B.P.Ed" },
  },
  {
    name: { en: "Vijaykumar M S", kn: "ವಿಜಯಕುಮಾರ ಎಂ.ಎಸ್." },
    group: "teaching",
    line: { en: "Social Science", kn: "ಸಾಮಾಜಿಕ ವಿಜ್ಞಾನ" },
    degree: { en: "M.A., B.Ed", kn: "M.A., B.Ed" },
  },
  {
    name: { en: "Chandrashekhar", kn: "ಚಂದ್ರಶೇಖರ" },
    group: "teaching",
    line: { en: "Kannada", kn: "ಕನ್ನಡ" },
    degree: { en: "M.A., M.Ed", kn: "M.A., M.Ed" },
  },
  {
    name: { en: "Kavitha", kn: "ಕವಿತ" },
    group: "teaching",
    line: { en: "English", kn: "ಆಂಗ್ಲ ಭಾಷೆ" },
    degree: { en: "M.A., M.Ed", kn: "M.A., M.Ed" },
  },
  {
    name: { en: "Goutham K R", kn: "ಗೌತಮ ಕೆ.ಆರ್." },
    group: "teaching",
    line: { en: "Mathematics", kn: "ಗಣಿತ" },
    degree: { en: "M.Sc., B.Ed", kn: "M.Sc., B.Ed" },
  },
  {
    name: { en: "Shailaja C D", kn: "ಶೈಲಜ ಸಿ.ಡಿ." },
    group: "teaching",
    line: { en: "Physical Education", kn: "ದೈಹಿಕ ಶಿಕ್ಷಣ" },
    degree: { en: "M.A., J.O.C.", kn: "M.A., J.O.C." },
  },
  {
    name: { en: "Prabhakar R A", kn: "ಪ್ರಭಾಕರ ಆರ್.ಎ." },
    group: "support",
    degree: { en: "S.S.L.C.", kn: "S.S.L.C." },
  },
  {
    name: { en: "Manjula M", kn: "ಮಂಜುಳ ಎಂ." },
    group: "support",
    degree: { en: "P.U.C.", kn: "P.U.C." },
  },
];

/* ── Notices. ───────────────────────────────────────────────── */

export type Notice = {
  id: string;
  date: string; // ISO date
  title: Localized;
  body: Localized;
};

export const noticesPage = {
  title: { en: "Notices", kn: "ಸೂಚನೆಗಳು" },
  intro: {
    en: "Announcements from the school office for parents and students. New notices appear at the top.",
    kn: "ಪೋಷಕರು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ಶಾಲಾ ಕಛೇರಿಯ ಪ್ರಕಟಣೆಗಳು. ಹೊಸ ಸೂಚನೆಗಳು ಮೇಲ್ಭಾಗದಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
  },
  empty: { en: "No notices yet.", kn: "ಇನ್ನೂ ಸೂಚನೆಗಳಿಲ್ಲ." },
};

export const notices: Notice[] = [];

/* ── Achievements. ──────────────────────────────────────────── */

export const achievementsPage = {
  title: { en: "Achievements", kn: "ಸಾಧನೆಗಳು" },
  intro: {
    en: "The school's SSLC results, year by year. Each figure is the percentage of students who appeared for the examination and passed.",
    kn: "ಶಾಲೆಯ ವರ್ಷವಾರು ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ಫಲಿತಾಂಶಗಳು. ಪ್ರತಿ ಅಂಕಿಅಂಶವೂ ಪರೀಕ್ಷೆಗೆ ಹಾಜರಾದ ವಿದ್ಯಾರ್ಥಿಗಳಲ್ಲಿ ಉತ್ತೀರ್ಣರಾದವರ ಶೇಖಡಾವಾರು ಆಗಿದೆ.",
  },
  note: {
    en: "Results are as the school published them. Sports and cultural achievements will be added when the school sends them.",
    kn: "ಫಲಿತಾಂಶಗಳು ಶಾಲೆ ಪ್ರಕಟಿಸಿದಂತೆ ಇವೆ. ಕ್ರೀಡಾ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಸಾಧನೆಗಳನ್ನು ಶಾಲೆ ಕಳುಹಿಸಿದ ನಂತರ ಸೇರಿಸಲಾಗುತ್ತದೆ.",
  },
};

/* ── Gallery. ───────────────────────────────────────────────── */

export const galleryPage = {
  title: { en: "Gallery", kn: "ಚಿತ್ರಗಳು" },
  intro: {
    en: "Photographs of the school, the classrooms and school events.",
    kn: "ಶಾಲೆಯ, ತರಗತಿ ಕೊಠಡಿಗಳ ಮತ್ತು ಶಾಲಾ ಕಾರ್ಯಕ್ರಮಗಳ ಭಾವಚಿತ್ರಗಳು.",
  },
  note: {
    en: "Photographs of students are not published without written permission from a parent.",
    kn: "ಪೋಷಕರ ಲಿಖಿತ ಅನುಮತಿ ಇಲ್ಲದೆ ವಿದ್ಯಾರ್ಥಿಗಳ ಭಾವಚಿತ್ರಗಳನ್ನು ಪ್ರಕಟಿಸುವುದಿಲ್ಲ.",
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
];

/* ── Contact. ───────────────────────────────────────────────── */

export const contactPage = {
  title: { en: "Contact", kn: "ಸಂಪರ್ಕ" },
  intro: {
    en: "The school office answers questions about admission, documents, attendance and the midday meal. Call us, or come to the school.",
    kn: "ಪ್ರವೇಶ, ದಾಖಲೆಗಳು, ಹಾಜರಾತಿ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ಊಟದ ಬಗ್ಗೆ ಶಾಲಾ ಕಛೇರಿ ಉತ್ತರ ನೀಡುತ್ತದೆ. ನಮಗೆ ಕರೆ ಮಾಡಿ, ಅಥವಾ ಶಾಲೆಗೆ ಬನ್ನಿ.",
  },
  addressTitle: { en: "Address", kn: "ವಿಳಾಸ" },
  phoneTitle: { en: "Phone", kn: "ದೂರವಾಣಿ" },
  timingsTitle: { en: "Timings", kn: "ಸಮಯ" },
  classTimingsLabel: { en: "School hours", kn: "ಶಾಲಾ ಸಮಯ" },
  visitTitle: { en: "Visiting the school", kn: "ಶಾಲೆಗೆ ಭೇಟಿ" },
  visitBody: {
    en: "Come to the office first. The headmistress or a teacher will take you to the class you want to see. Visitors are asked to sign the register at the gate.",
    kn: "ಮೊದಲು ಕಛೇರಿಗೆ ಬನ್ನಿ. ಮುಖ್ಯೋಪಾಧ್ಯಾಯಿನಿಯವರು ಅಥವಾ ಶಿಕ್ಷಕರು ನೀವು ನೋಡಲು ಬಯಸುವ ತರಗತಿಗೆ ಕರೆದೊಯ್ಯುತ್ತಾರೆ. ಸಂದರ್ಶಕರು ಬಾಗಿಲಿನಲ್ಲಿರುವ ದಾಖಲೆ ಪುಸ್ತಕಕ್ಕೆ ಸಹಿ ಹಾಕಬೇಕು.",
  },
};

/* ── Events. ────────────────────────────────────────────────── */

export const eventsPage = {
  title: { en: "Events", kn: "ಕಾರ್ಯಕ್ರಮಗಳು" },
  intro: {
    en: "What has happened at the school, added by the teachers as it happens.",
    kn: "ಶಾಲೆಯಲ್ಲಿ ನಡೆದ ಕಾರ್ಯಕ್ರಮಗಳು, ಶಿಕ್ಷಕರು ಸೇರಿಸಿದಂತೆ.",
  },
  empty: { en: "No events yet.", kn: "ಇನ್ನೂ ಕಾರ್ಯಕ್ರಮಗಳಿಲ್ಲ." },
  addedBy: { en: "Added by the school", kn: "ಶಾಲೆಯಿಂದ ಸೇರಿಸಲಾಗಿದೆ" },
};

/* ── Faculty sign-in and the event form. ────────────────────── */

export const adminPage = {
  title: { en: "Faculty sign in", kn: "ಶಿಕ್ಷಕರ ಪ್ರವೇಶ" },
  intro: {
    en: "Teachers sign in here to add an event to the school's Events page. Accounts are made by the school office.",
    kn: "ಶಾಲೆಯ ಕಾರ್ಯಕ್ರಮಗಳ ಪುಟಕ್ಕೆ ಕಾರ್ಯಕ್ರಮ ಸೇರಿಸಲು ಶಿಕ್ಷಕರು ಇಲ್ಲಿ ಪ್ರವೇಶಿಸಿ. ಖಾತೆಗಳನ್ನು ಶಾಲಾ ಕಛೇರಿ ತೆರೆಯುತ್ತದೆ.",
  },
  emailLabel: { en: "Email", kn: "ಇಮೇಲ್" },
  passwordLabel: { en: "Password", kn: "ಗುಪ್ತಪದ" },
  signIn: { en: "Sign in", kn: "ಪ್ರವೇಶಿಸಿ" },
  signingIn: { en: "Signing in…", kn: "ಪ್ರವೇಶಿಸಲಾಗುತ್ತಿದೆ…" },
  signOut: { en: "Sign out", kn: "ಹೊರಬನ್ನಿ" },
  signedInAs: { en: "Signed in as", kn: "ಪ್ರವೇಶಿಸಿರುವವರು" },
  forgot: {
    en: "Forgotten your password? Ask the school office to set a new one.",
    kn: "ಗುಪ್ತಪದ ಮರೆತಿರಾ? ಹೊಸದನ್ನು ಹಾಕಲು ಶಾಲಾ ಕಛೇರಿಗೆ ಹೇಳಿ.",
  },
  newEventTitle: { en: "Add an event", kn: "ಕಾರ್ಯಕ್ರಮ ಸೇರಿಸಿ" },
  nameLabel: { en: "Event name", kn: "ಕಾರ್ಯಕ್ರಮದ ಹೆಸರು" },
  nameHint: {
    en: "Write it in Kannada or in English. The page shows it exactly as you write it.",
    kn: "ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಬರೆಯಿರಿ. ನೀವು ಬರೆದಂತೆಯೇ ಪುಟದಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.",
  },
  dateLabel: { en: "Date", kn: "ದಿನಾಂಕ" },
  photoLabel: { en: "Photo", kn: "ಭಾವಚಿತ್ರ" },
  photoHint: {
    en: "One photo, JPG or PNG, up to 8 MB. It is shrunk before it goes up.",
    kn: "ಒಂದು ಭಾವಚಿತ್ರ, JPG ಅಥವಾ PNG, 8 MB ವರೆಗೆ. ಮೇಲೆ ಹೋಗುವ ಮೊದಲು ಗಾತ್ರ ಕಡಿಮೆ ಮಾಡಲಾಗುತ್ತದೆ.",
  },
  choosePhoto: { en: "Choose a photo", kn: "ಭಾವಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ" },
  publish: { en: "Publish", kn: "ಪ್ರಕಟಿಸಿ" },
  publishing: { en: "Publishing…", kn: "ಪ್ರಕಟಿಸಲಾಗುತ್ತಿದೆ…" },
  published: { en: "Added to the Events page.", kn: "ಕಾರ್ಯಕ್ರಮಗಳ ಪುಟಕ್ಕೆ ಸೇರಿಸಲಾಗಿದೆ." },
  onSiteTitle: { en: "Events on the site", kn: "ಸೈಟ್‌ನಲ್ಲಿರುವ ಕಾರ್ಯಕ್ರಮಗಳು" },
  remove: { en: "Remove", kn: "ತೆಗೆದುಹಾಕಿ" },
  notConnected: {
    en: "The school's login service is not connected yet, so this page cannot sign anyone in.",
    kn: "ಶಾಲೆಯ ಪ್ರವೇಶ ಸೇವೆ ಇನ್ನೂ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ, ಆದ್ದರಿಂದ ಈ ಪುಟ ಯಾರನ್ನೂ ಪ್ರವೇಶಿಸಲು ಬಿಡುವುದಿಲ್ಲ.",
  },
  errEmail: { en: "Enter your email address.", kn: "ನಿಮ್ಮ ಇಮೇಲ್ ಬರೆಯಿರಿ." },
  errPassword: { en: "Enter your password.", kn: "ನಿಮ್ಮ ಗುಪ್ತಪದ ಬರೆಯಿರಿ." },
  errWrong: {
    en: "That email and password do not match an account. Check both and try again.",
    kn: "ಆ ಇಮೇಲ್ ಮತ್ತು ಗುಪ್ತಪದ ಯಾವುದೇ ಖಾತೆಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ. ಎರಡನ್ನೂ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  },
  errName: { en: "Write the event name.", kn: "ಕಾರ್ಯಕ್ರಮದ ಹೆಸರು ಬರೆಯಿರಿ." },
  errDate: { en: "Pick the date.", kn: "ದಿನಾಂಕ ಆಯ್ಕೆಮಾಡಿ." },
  errPhoto: { en: "Choose a photo.", kn: "ಭಾವಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ." },
  errPhotoType: { en: "That file is not a JPG or PNG photo.", kn: "ಆ ಕಡತ JPG ಅಥವಾ PNG ಭಾವಚಿತ್ರವಲ್ಲ." },
  errPhotoSize: { en: "That photo is over 8 MB. Choose a smaller one.", kn: "ಆ ಭಾವಚಿತ್ರ 8 MB ಗಿಂತ ದೊಡ್ಡದು. ಚಿಕ್ಕದನ್ನು ಆಯ್ಕೆಮಾಡಿ." },
  errGeneric: { en: "That did not go through. Try again.", kn: "ಅದು ಆಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ." },
  demoBanner: {
    en: "Demo build. Nothing here is saved to the school's site.",
    kn: "ಪ್ರದರ್ಶನ ಆವೃತ್ತಿ. ಇಲ್ಲಿನ ಯಾವುದೂ ಶಾಲೆಯ ಸೈಟ್‌ಗೆ ಉಳಿಯುವುದಿಲ್ಲ.",
  },
};

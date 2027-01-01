import { toppers, toppersSection } from "../content/site";
import { useLanguage } from "../lib/language";

export function ToppersList() {
  const { t } = useLanguage();

  return (
    <ol className="divide-y divide-forest-900/12 border-y border-forest-900/12">
      {toppers.map((topper) => (
        <li
          key={topper.name.en}
          className="grid grid-cols-[3.1rem_1fr_auto] items-center gap-4 py-4 sm:grid-cols-[3.8rem_1fr_auto] sm:gap-6 sm:py-5"
        >
          <span className="text-right">
            <span className="block font-serif text-[1.5rem] leading-none text-forest-900 sm:text-[2rem]">
              {topper.marks}
            </span>
            <span className="mt-1 block text-[8.5px] uppercase tracking-[0.1em] text-ink-soft sm:text-[9px]">
              {t(toppersSection.marksLabel)}
            </span>
          </span>
          <span className="min-w-0">
            <span className="block font-serif text-[1.05rem] leading-snug text-forest-900 sm:text-[1.2rem]">
              {t(topper.name)}
            </span>
            <span className="mt-1 block text-[11px] uppercase tracking-[0.1em] text-ink-soft">
              {topper.year}
            </span>
          </span>
          <span className="font-serif text-[0.98rem] text-clay-700 sm:text-[1.15rem]">
            {topper.percent}
          </span>
        </li>
      ))}
    </ol>
  );
}

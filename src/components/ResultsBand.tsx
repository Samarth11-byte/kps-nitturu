import { formatPercent, resultsSection, sslcResults } from "../content/site";
import { useLanguage } from "../lib/language";

/**
 * The results as their own designed moment: this year's percentage large,
 * then the ten years quietly beneath it. No breakdown is shown because the
 * school has not published one; add it here only when it does.
 */
export function ResultsBand() {
  const { t } = useLanguage();
  const latest = sslcResults[sslcResults.length - 1];

  return (
    <section aria-labelledby="results" className="bg-forest-900 text-cream-100">
      <div className="wrap py-14 md:py-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sage-300">
          {t(resultsSection.eyebrow)}
        </p>

        <div className="mt-6 grid gap-8 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-cream-200/65">
              {t(resultsSection.latestLabel)}
            </p>
            <p className="mt-3 font-serif text-[5.5rem] leading-[0.82] tracking-[-0.02em] text-cream-50 sm:text-[7.5rem] lg:text-[9rem]">
              {formatPercent(latest.percent).replace("%", "")}
              <span className="text-[0.38em] tracking-normal">%</span>
            </p>
          </div>
          <div className="max-w-md lg:pb-3">
            <h2
              id="results"
              className="font-serif text-[1.35rem] leading-snug text-cream-50 sm:text-[1.6rem]"
            >
              {t(resultsSection.title)}
            </h2>
            <p className="mt-3 text-[14px] leading-7 text-cream-200/85">{t(resultsSection.lead)}</p>
          </div>
        </div>

        <div className="mt-12 border-t border-cream-100/15 pt-7">
          <p className="text-[11px] uppercase tracking-[0.16em] text-cream-200/60">
            {t(resultsSection.stripLabel)}
          </p>
          <ol className="mt-5 grid grid-cols-5 gap-x-2 gap-y-6 sm:grid-cols-10 sm:gap-3">
            {sslcResults.map((result) => {
              const height = Math.max(8, Math.round(((result.percent - 50) / 50) * 100));
              return (
                <li key={result.year}>
                  <div className="flex h-14 items-end border-b border-cream-100/25 sm:h-20" aria-hidden="true">
                    <div
                      className={`w-full ${
                        result.percent === 100 ? "bg-cream-100" : "bg-sage-500/70"
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <p className="mt-2 font-serif text-[11.5px] tabular-nums text-cream-50 sm:text-[13px]">
                    {formatPercent(result.percent)}
                  </p>
                  <p className="text-[9px] tracking-[0.04em] text-sage-300 sm:text-[10.5px]">
                    {result.year}
                  </p>
                </li>
              );
            })}
          </ol>
          <p className="mt-7 max-w-xl text-[11.5px] leading-5 text-cream-200/75">
            {t(resultsSection.note)}
          </p>
        </div>
      </div>
    </section>
  );
}

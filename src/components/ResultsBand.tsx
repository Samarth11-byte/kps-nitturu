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
      <div className="wrap band">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-sage-300">
          {t(resultsSection.eyebrow)}
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-20">
          <div>
            <p className="text-[10.5px] uppercase tracking-[0.18em] text-cream-200/60">
              {t(resultsSection.latestLabel)}
            </p>
            <p className="num mt-4 font-serif text-[5.5rem] font-normal leading-[0.8] tracking-[-0.035em] text-cream-50 sm:text-[7.5rem] lg:text-[9rem]">
              {formatPercent(latest.percent).replace("%", "")}
              <span className="text-[0.34em] tracking-normal">%</span>
            </p>
          </div>
          <div className="max-w-md lg:border-l lg:border-cream-100/15 lg:pb-2 lg:pl-14">
            <h2
              id="results"
              className="font-serif text-[1.35rem] leading-snug text-cream-50 sm:text-[1.6rem]"
            >
              {t(resultsSection.title)}
            </h2>
            <p className="mt-3 text-[14px] leading-7 text-cream-200/85">{t(resultsSection.lead)}</p>
          </div>
        </div>

        <div className="mt-14 border-t border-cream-100/15 pt-8">
          <p className="text-[10.5px] uppercase tracking-[0.18em] text-cream-200/60">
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
                  <p className="num mt-2.5 font-serif text-[11.5px] text-cream-50 sm:text-[13px]">
                    {formatPercent(result.percent)}
                  </p>
                  <p className="num text-[9px] tracking-[0.04em] text-sage-300 sm:text-[10px]">
                    {result.year}
                  </p>
                </li>
              );
            })}
          </ol>
          <p className="mt-8 max-w-[56ch] text-[11.5px] leading-[1.7] text-cream-200/70">
            {t(resultsSection.note)}
          </p>
        </div>
      </div>
    </section>
  );
}

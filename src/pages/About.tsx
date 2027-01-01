import { about, config } from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { PageHeader, SectionTitle } from "../components/PageHeader";

export default function About() {
  const { t } = useLanguage();
  useDocumentTitle(t(about.title));

  return (
    <>
      <PageHeader title={t(about.title)} intro={t(about.intro)} eyebrow={t(config.department)} />

      <section className="border-b border-forest-900/10 bg-cream-50">
        <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-6 py-8 sm:grid-cols-3 sm:gap-x-0 sm:divide-x sm:divide-forest-900/12 lg:grid-cols-5">
          {[
            { label: about.facts.established, value: config.established },
            { label: about.facts.classes, value: config.classes },
            { label: about.facts.medium, value: config.medium },
            { label: about.facts.hours, value: config.classTimings },
            { label: about.facts.code, value: { en: config.kseabCode, kn: config.kseabCode } },
          ].map((fact, index) => (
            <div key={index} className={index === 0 ? "sm:pr-6" : "sm:px-6 sm:last:pr-0"}>
              <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                {t(fact.label)}
              </dt>
              <dd className="mt-1.5 font-serif text-[15px] leading-snug text-forest-900">
                {t(fact.value)}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap grid gap-12 py-12 md:py-16 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div>
          <SectionTitle title={t(about.valuesTitle)} />
          <ul className="mt-6 divide-y divide-forest-900/10 border-y border-forest-900/10">
            {about.values.map((value, index) => (
              <li key={index} className="flex gap-5 py-5">
                <span className="mt-1 font-serif text-[13px] text-clay-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-[14.5px] leading-7 text-ink">{t(value)}</p>
              </li>
            ))}
          </ul>
        </div>

        <aside>
          <div className="border border-forest-900/15 bg-cream-100 p-6 sm:p-7">
            <h2 className="font-serif text-[1.15rem] leading-snug text-forest-900">
              {t(about.visionTitle)}
            </h2>
            <p className="mt-3 text-[14px] leading-7 text-ink-soft">{t(about.visionBody)}</p>
          </div>
        </aside>
      </section>
    </>
  );
}

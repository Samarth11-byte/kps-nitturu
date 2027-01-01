import { about, config } from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { PageHeader, SectionTitle } from "../components/PageHeader";

export default function About() {
  const { t } = useLanguage();
  useDocumentTitle(t(about.title));

  const facts = [
    { label: about.facts.established, value: config.established },
    { label: about.facts.classes, value: config.classes },
    { label: about.facts.medium, value: config.medium },
    { label: about.facts.hours, value: config.classTimings },
    { label: about.facts.code, value: { en: config.kseabCode, kn: config.kseabCode } },
  ];

  return (
    <>
      <PageHeader title={t(about.title)} intro={t(about.intro)} eyebrow={t(config.department)} />

      <section className="border-b border-forest-900/10 bg-cream-50">
        <dl className="wrap grid grid-cols-2 gap-y-7 py-9 sm:grid-cols-3 lg:grid-cols-5 lg:gap-y-0">
          {facts.map((fact, index) => (
            <div
              key={index}
              className={
                index === 0
                  ? "lg:pr-6"
                  : "lg:border-l lg:border-forest-900/12 lg:pl-6 lg:pr-6 lg:last:pr-0"
              }
            >
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                {t(fact.label)}
              </dt>
              <dd className="mt-2 font-serif text-[15px] leading-snug text-forest-900">
                {t(fact.value)}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap grid gap-14 py-14 md:py-20 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <div>
          <SectionTitle title={t(about.valuesTitle)} />
          <ul className="mt-8 border-t border-forest-900/12">
            {about.values.map((value, index) => (
              <li
                key={index}
                className="grid grid-cols-[2.5rem_1fr] gap-x-5 border-b border-forest-900/12 py-6"
              >
                <span className="num pt-1 text-[11.5px] tracking-[0.08em] text-clay-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="max-w-[58ch] text-[14.5px] leading-[1.85] text-ink">{t(value)}</p>
              </li>
            ))}
          </ul>
        </div>

        <aside>
          <div className="border-t-2 border-clay-600/40 bg-cream-100 px-6 py-7 sm:px-8">
            <h2 className="font-serif text-[1.15rem] leading-snug text-forest-900">
              {t(about.visionTitle)}
            </h2>
            <p className="mt-3 text-[13.5px] leading-[1.85] text-ink-soft">{t(about.visionBody)}</p>
          </div>
        </aside>
      </section>
    </>
  );
}

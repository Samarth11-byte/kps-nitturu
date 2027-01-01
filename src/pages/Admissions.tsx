import { Link } from "react-router-dom";
import { admissions, config, ui } from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { Note, PageHeader, SectionTitle } from "../components/PageHeader";

export default function Admissions() {
  const { t } = useLanguage();
  useDocumentTitle(t(admissions.title));

  return (
    <>
      <PageHeader
        title={t(admissions.title)}
        intro={t(admissions.intro)}
        eyebrow={t(config.department)}
      />

      {/* Free provisions */}
      <section aria-labelledby="free" className="wrap py-12 md:py-16">
        <p className="mb-8 max-w-2xl border-l-2 border-forest-900/20 pl-4 text-[14.5px] leading-7 text-ink">
          {t(admissions.classesLine)}
        </p>
        <SectionTitle id="free" title={t(admissions.freeTitle)} />
        <div className="mt-8 grid gap-px border border-forest-900/12 bg-forest-900/12 sm:grid-cols-3">
          {admissions.free.map((item, index) => (
            <div key={index} className="bg-cream-50 p-6 sm:p-7">
              <span className="font-serif text-[13px] text-clay-700">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-serif text-[1.1rem] text-forest-900">{t(item.title)}</h3>
              <p className="mt-2 text-[14px] leading-7 text-ink-soft">{t(item.body)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Documents */}
      <section aria-labelledby="documents" className="border-y border-forest-900/10 bg-cream-100/60">
        <div className="wrap py-12 md:py-16">
          <div className="max-w-2xl">
            <SectionTitle id="documents" title={t(admissions.docsTitle)} />
            <div className="mt-4">
              <Note>{t(admissions.docsNote)}</Note>
            </div>
          </div>
          <ol className="mt-8 grid gap-x-12 sm:grid-cols-2">
            {admissions.docs.map((doc, index) => (
              <li key={index} className="flex gap-4 border-t border-forest-900/10 py-4">
                <span className="mt-0.5 w-6 shrink-0 font-serif text-[13px] text-clay-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-[14.5px] leading-7 text-ink">{t(doc)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Steps */}
      <section aria-labelledby="steps" className="wrap py-12 md:py-16">
        <SectionTitle id="steps" title={t(admissions.stepsTitle)} />
        <ol className="mt-8 grid gap-8 sm:grid-cols-3 sm:gap-10">
          {admissions.steps.map((step, index) => (
            <li key={index} className="border-t border-forest-900/20 pt-5">
              <span className="font-serif text-[13px] text-clay-700">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-serif text-[1.1rem] leading-snug text-forest-900">
                {t(step.title)}
              </h3>
              <p className="mt-2 text-[14px] leading-7 text-ink-soft">{t(step.body)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Questions parents ask */}
      <section aria-labelledby="faq" className="border-t border-forest-900/10 bg-cream-50">
        <div className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SectionTitle id="faq" title={t(admissions.questionsTitle)} />
          <dl className="divide-y divide-forest-900/10 border-y border-forest-900/10">
            {admissions.faq.map((item, index) => (
              <div key={index} className="py-5">
                <dt className="font-serif text-[1.05rem] leading-snug text-forest-900">{t(item.q)}</dt>
                <dd className="mt-2 text-[14.5px] leading-7 text-ink-soft">{t(item.a)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-forest-900">
        <div className="wrap flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl font-serif text-[1.15rem] leading-snug text-cream-50 sm:text-[1.3rem]">
            {t(admissions.intro)}
          </p>
          <Link
            to="/contact"
            className="btn shrink-0 border border-cream-50 bg-cream-50 text-forest-900 hover:bg-cream-200"
          >
            {t(ui.nav.contact)}
          </Link>
        </div>
      </section>
    </>
  );
}

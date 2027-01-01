import { Link } from "react-router-dom";
import { admissions, config, contactPage, ui } from "../content/site";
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
      <section aria-labelledby="free" className="wrap band">
        <p className="mb-10 max-w-[60ch] border-l border-clay-600/45 pl-4 text-[14.5px] leading-[1.8] text-ink">
          {t(admissions.classesLine)}
        </p>
        <SectionTitle id="free" title={t(admissions.freeTitle)} />
        <div className="mt-9 grid gap-y-9 border-t border-forest-900/15 pt-9 sm:grid-cols-3 sm:gap-y-0">
          {admissions.free.map((item, index) => (
            <div
              key={index}
              className={
                index === 0
                  ? "sm:pr-8"
                  : "sm:border-l sm:border-forest-900/12 sm:pl-8 sm:pr-8 sm:last:pr-0"
              }
            >
              <span className="num text-[11.5px] tracking-[0.08em] text-clay-700">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-serif text-[1.12rem] text-forest-900">{t(item.title)}</h3>
              <p className="mt-2 max-w-[42ch] text-[13.5px] leading-[1.8] text-ink-soft">
                {t(item.body)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Documents */}
      <section aria-labelledby="documents" className="border-y border-forest-900/12 bg-cream-100">
        <div className="wrap band">
          <div className="max-w-[62ch]">
            <SectionTitle id="documents" title={t(admissions.docsTitle)} />
            <div className="mt-5">
              <Note>{t(admissions.docsNote)}</Note>
            </div>
          </div>
          <ol className="mt-10 max-w-3xl border-t border-forest-900/12">
            {admissions.docs.map((doc, index) => (
              <li
                key={index}
                className="grid grid-cols-[2.5rem_1fr] gap-x-5 border-b border-forest-900/12 py-4"
              >
                <span className="num pt-0.5 text-[11.5px] tracking-[0.08em] text-clay-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="max-w-[62ch] text-[14.5px] leading-[1.75] text-ink">{t(doc)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Steps */}
      <section aria-labelledby="steps" className="wrap band">
        <SectionTitle id="steps" title={t(admissions.stepsTitle)} />
        <ol className="mt-10 grid gap-10 border-t border-forest-900/15 pt-8 sm:grid-cols-3 sm:gap-12">
          {admissions.steps.map((step, index) => (
            <li key={index}>
              <span className="num text-[11.5px] tracking-[0.08em] text-clay-700">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-serif text-[1.12rem] leading-snug text-forest-900">
                {t(step.title)}
              </h3>
              <p className="mt-2.5 max-w-[40ch] text-[13.5px] leading-[1.8] text-ink-soft">
                {t(step.body)}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Questions parents ask */}
      <section aria-labelledby="faq" className="border-t border-forest-900/12 bg-cream-50">
        <div className="wrap band grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionTitle id="faq" title={t(admissions.questionsTitle)} />
            <div className="mt-8 border-t border-forest-900/12 pt-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                {t(contactPage.phoneTitle)}
              </p>
              <a
                href={`tel:${config.phone}`}
                className="num mt-2 block w-fit font-serif text-[1.3rem] text-forest-900 underline decoration-forest-900/20 decoration-1 underline-offset-[6px] transition-colors hover:decoration-forest-900/60"
              >
                {config.phone}
              </a>
            </div>
          </div>
          <dl className="border-t border-forest-900/12">
            {admissions.faq.map((item, index) => (
              <div key={index} className="border-b border-forest-900/12 py-6">
                <dt className="max-w-[46ch] font-serif text-[1.06rem] leading-snug text-forest-900">
                  {t(item.q)}
                </dt>
                <dd className="mt-2.5 max-w-[62ch] text-[14px] leading-[1.85] text-ink-soft">
                  {t(item.a)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-forest-900">
        <div className="wrap grid gap-8 py-12 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-16 sm:py-14">
          <p className="max-w-[46rem] font-serif text-[1.2rem] leading-[1.45] text-cream-50 sm:text-[1.32rem]">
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

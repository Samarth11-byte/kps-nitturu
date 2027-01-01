import { Link } from "react-router-dom";
import { config, contactPage, home, notices, ui } from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { NoticeList, NoticesLink } from "../components/NoticeList";

export default function Home() {
  const { t } = useLanguage();
  useDocumentTitle(t(ui.nav.home));

  const facts = [
    { label: home.factEstablished, value: config.established },
    { label: home.factClasses, value: config.classes },
    { label: home.factMedium, value: config.medium },
    { label: home.factTimings, value: config.classTimings },
  ];

  const latest = notices.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-forest-900/10 bg-cream-100">
        <div className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-20">
          <div className="rise">
            <p className="eyebrow">{t(home.eyebrow)}</p>
            <h1 className="mt-4 text-[2rem] leading-[1.12] sm:text-[2.7rem] lg:text-[3.1rem]">
              {t(config.name)}
            </h1>
            <p className="mt-3 font-serif text-[1.15rem] italic text-forest-700 sm:text-[1.35rem]">
              {t(config.motto)}
            </p>
            <p className="mt-6 max-w-xl text-[15px] leading-7 text-ink-soft sm:text-[16px]">
              {t(home.intro)}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/admissions" className="btn btn-primary w-full sm:w-auto">
                {t(home.ctaPrimary)}
              </Link>
              <Link to="/contact" className="btn btn-ghost w-full sm:w-auto">
                {t(home.ctaSecondary)}
              </Link>
            </div>
          </div>

          <figure className="lg:pl-4">
            <div className="border border-forest-900/15 bg-cream-50 p-2.5">
              <div className="flex aspect-[4/3] items-center justify-center border border-dashed border-forest-900/25 bg-cream-200/60">
                <span className="px-6 text-center text-[11px] uppercase tracking-[0.18em] text-ink-soft">
                  {t(ui.placeholderPhoto)}
                </span>
              </div>
            </div>
            <figcaption className="mt-3 text-[12.5px] text-ink-soft">
              {t(config.name)} · {t({ en: config.address.en[1], kn: config.address.kn[1] })}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Four quick facts */}
      <section aria-labelledby="facts" className="border-b border-forest-900/10 bg-cream-50">
        <div className="wrap py-10 md:py-12">
          <h2 id="facts" className="eyebrow">
            {t(home.factsLabel)}
          </h2>
          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4 sm:gap-x-0 sm:divide-x sm:divide-forest-900/12">
            {facts.map((fact, index) => (
              <div key={index} className={index === 0 ? "sm:pr-6" : "sm:px-6 sm:last:pr-0"}>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                  {t(fact.label)}
                </dt>
                <dd className="mt-2 font-serif text-[16px] leading-snug text-forest-900 sm:text-[17px]">
                  {t(fact.value)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Head teacher's message */}
      <section className="border-b border-forest-900/10 bg-cream-50">
        <div className="wrap grid gap-8 py-12 md:py-16 lg:grid-cols-[13rem_1fr] lg:gap-14">
          <div className="order-2 hidden lg:order-1 lg:block">
            <div className="flex aspect-square w-36 items-center justify-center border border-forest-900/15 bg-cream-200/70 sm:w-40 lg:w-full">
              <span className="px-4 text-center text-[10px] uppercase tracking-[0.16em] text-ink-soft">
                {t(ui.placeholderPhoto)}
              </span>
            </div>
          </div>
          <div className="order-1 max-w-2xl lg:order-2">
            <p className="eyebrow">{t(home.messageEyebrow)}</p>
            <blockquote className="mt-4 border-l-2 border-forest-900/20 pl-5">
              <p className="font-serif text-[1.1rem] leading-8 text-forest-900 sm:text-[1.25rem] sm:leading-9">
                {t(home.messageBody)}
              </p>
              <footer className="mt-4 text-[13px] font-medium text-ink-soft">
                {t(home.messageAttribution)}
              </footer>
            </blockquote>
            <Link to="/about" className="link-underline mt-6 text-[13.5px]">
              {t(home.messageLink)} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Latest three notices */}
      <section aria-labelledby="latest-notices" className="border-b border-forest-900/10 bg-cream-100/60">
        <div className="wrap py-12 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{t(home.noticesEyebrow)}</p>
              <h2 id="latest-notices" className="mt-3 text-[1.55rem] sm:text-[1.9rem]">
                {t(home.noticesTitle)}
              </h2>
            </div>
            <NoticesLink />
          </div>
          <p className="mt-4 max-w-xl text-[12.5px] leading-6 text-ink-soft">{t(home.noticesNote)}</p>
          <div className="mt-7">
            <NoticeList items={latest} clamp />
          </div>
        </div>
      </section>

      {/* Admissions band */}
      <section className="bg-forest-900">
        <div className="wrap grid gap-8 py-12 md:grid-cols-[1.3fr_0.7fr] md:items-center md:py-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sage-300">
              {t(home.freeBandEyebrow)}
            </p>
            <h2 className="mt-3 font-serif text-[1.6rem] leading-tight text-cream-50 sm:text-[2rem]">
              {t(home.freeBandTitle)}
            </h2>
            <p className="mt-4 max-w-xl text-[14.5px] leading-7 text-cream-200/85">
              {t(home.freeBandBody)}
            </p>
          </div>
          <div className="md:justify-self-end">
            <Link
              to="/admissions"
              className="btn border border-cream-50 bg-cream-50 text-forest-900 hover:bg-cream-200"
            >
              {t(home.freeBandCta)}
            </Link>
          </div>
        </div>
      </section>

      {/* Contact strip with timings */}
      <section aria-labelledby="visit" className="bg-cream-100">
        <div className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow">{t(home.contactEyebrow)}</p>
            <h2 id="visit" className="mt-3 text-[1.5rem] sm:text-[1.85rem]">
              {t(home.contactTitle)}
            </h2>
            <p className="mt-4 max-w-md text-[14.5px] leading-7 text-ink-soft">{t(home.contactNote)}</p>
            <Link to="/contact" className="link-underline mt-6 text-[13.5px]">
              {t(ui.nav.contact)} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                {t(contactPage.addressTitle)}
              </dt>
              <dd className="mt-2 text-[14.5px] leading-7 text-ink">
                {config.address.en.map((line, index) => (
                  <span key={line} className="block">
                    {t({ en: line, kn: config.address.kn[index] })}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                {t(contactPage.classTimingsLabel)}
              </dt>
              <dd className="mt-2 text-[14.5px] leading-7 text-ink">{t(config.classTimings)}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                {t(contactPage.officeTimingsLabel)}
              </dt>
              <dd className="mt-2 text-[14.5px] leading-7 text-ink">{t(config.officeTimings)}</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}

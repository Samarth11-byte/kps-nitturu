import { Link } from "react-router-dom";
import {
  config,
  contactPage,
  home,
  notices,
  toppersSection,
  ui,
} from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { NoticeList, NoticesLink } from "../components/NoticeList";
import { ResultsBand } from "../components/ResultsBand";
import { ToppersList } from "../components/ToppersList";

export default function Home() {
  const { t } = useLanguage();
  useDocumentTitle(t(ui.nav.home));

  const facts = [
    { label: home.factEstablished, value: config.established },
    { label: home.factClasses, value: config.classes },
    { label: home.factLatest, value: home.factLatestValue },
    { label: home.factPlace, value: config.place },
  ];

  const latest = notices.slice(0, 3);

  return (
    <>
      {/* 1. The school, full bleed */}
      <section className="bg-forest-950">
        <div className="h-[38vh] min-h-[220px] max-h-[300px] w-full overflow-hidden sm:h-[46vh] sm:max-h-[430px] lg:h-[52vh] lg:max-h-[520px]">
          <img
            src="/hero-building.webp"
            srcSet="/hero-building-640.webp 640w, /hero-building.webp 1280w"
            sizes="100vw"
            width={1280}
            height={360}
            alt={t(home.heroAlt)}
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="wrap relative">
          <div className="relative -mt-12 inline-block bg-forest-900 px-6 py-5 sm:-mt-16 sm:px-9 sm:py-7">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-sage-300 sm:text-[10px]">
              {t(home.plateEyebrow)}
            </p>
            <p
              lang="kn"
              className="mt-2.5 text-[1.1rem] leading-snug text-cream-50 sm:text-[1.35rem]"
            >
              {config.nameKannada}
            </p>
            <p className="mt-1 font-serif text-[0.95rem] text-cream-200/85 sm:text-[1.05rem]">
              {config.nameEnglish}
            </p>
          </div>
        </div>
      </section>

      {/* 2. The headline */}
      <section className="border-b border-forest-900/10 bg-cream-100">
        <div className="wrap pb-12 pt-8 sm:pb-16 sm:pt-10">
          <h1 className="max-w-[19ch] text-[2.1rem] leading-[1.06] tracking-[-0.01em] sm:text-[3rem] lg:text-[3.85rem]">
            {t(home.headline)}
          </h1>

          <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
            <p className="max-w-2xl text-[15px] leading-7 text-ink-soft sm:text-[16.5px] sm:leading-8">
              {t(home.headlineSub)}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/admissions" className="btn btn-primary w-full sm:w-auto">
                {t(home.ctaPrimary)}
              </Link>
              <Link to="/achievements" className="btn btn-ghost w-full sm:w-auto">
                {t(home.ctaSecondary)}
              </Link>
            </div>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-forest-900/15 pt-6 sm:grid-cols-4 sm:gap-x-0 sm:divide-x sm:divide-forest-900/12">
            {facts.map((fact, index) => (
              <div key={index} className={index === 0 ? "sm:pr-6" : "sm:px-6 sm:last:pr-0"}>
                <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                  {t(fact.label)}
                </dt>
                <dd className="mt-1.5 font-serif text-[15px] leading-snug text-forest-900 sm:text-[16.5px]">
                  {t(fact.value)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Results */}
      <ResultsBand />

      {/* 4. Head teacher, narrow column */}
      <section className="bg-cream-50">
        <div className="wrap py-14 md:py-20">
          <div className="max-w-2xl lg:ml-16">
            <p className="eyebrow">{t(home.messageEyebrow)}</p>
            <blockquote className="mt-5">
              <p className="font-serif text-[1.22rem] leading-[1.6] text-forest-900 sm:text-[1.55rem]">
                {t(home.messageBody)}
              </p>
              <footer className="mt-5 text-[11px] uppercase tracking-[0.12em] text-ink-soft">
                {t(home.messageAttribution)}
              </footer>
            </blockquote>
            <Link to="/about" className="link-underline mt-7 text-[13.5px]">
              {t(home.messageLink)} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Toppers */}
      <section className="border-y border-forest-900/10 bg-cream-100/70">
        <div className="wrap grid gap-9 py-14 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">{t(toppersSection.eyebrow)}</p>
            <h2 className="mt-3 text-[1.65rem] sm:text-[2.1rem]">{t(toppersSection.title)}</h2>
            <p className="mt-4 max-w-sm text-[13.5px] leading-7 text-ink-soft">
              {t(toppersSection.note)}
            </p>
          </div>
          <ToppersList />
        </div>
      </section>

      {/* 6. Notices */}
      <section aria-labelledby="latest-notices" className="bg-cream-50">
        <div className="wrap py-14 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{t(home.noticesEyebrow)}</p>
              <h2 id="latest-notices" className="mt-3 text-[1.55rem] sm:text-[1.9rem]">
                {t(home.noticesTitle)}
              </h2>
            </div>
            <NoticesLink />
          </div>
          <p className="mt-4 max-w-xl text-[12.5px] leading-6 text-ink-soft">
            {t(home.noticesNote)}
          </p>
          <div className="mt-7">
            <NoticeList items={latest} clamp />
          </div>
        </div>
      </section>

      {/* 7. Admissions */}
      <section className="border-y border-forest-900/15 bg-cream-200/50">
        <div className="wrap grid gap-8 py-12 md:grid-cols-[1.25fr_0.75fr] md:items-center md:py-16">
          <div>
            <p className="eyebrow">{t(home.freeBandEyebrow)}</p>
            <h2 className="mt-3 font-serif text-[1.7rem] leading-tight text-forest-900 sm:text-[2.15rem]">
              {t(home.freeBandTitle)}
            </h2>
            <p className="mt-4 max-w-xl text-[14.5px] leading-7 text-ink-soft">
              {t(home.freeBandBody)}
            </p>
          </div>
          <div className="md:justify-self-end">
            <Link to="/admissions" className="btn btn-primary w-full sm:w-auto">
              {t(home.freeBandCta)}
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Contact strip */}
      <section aria-labelledby="visit" className="bg-cream-50">
        <div className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow">{t(home.contactEyebrow)}</p>
            <h2 id="visit" className="mt-3 text-[1.5rem] sm:text-[1.85rem]">
              {t(home.contactTitle)}
            </h2>
            <p className="mt-4 max-w-md text-[14.5px] leading-7 text-ink-soft">
              {t(home.contactNote)}
            </p>
            <Link to="/contact" className="link-underline mt-6 text-[13.5px]">
              {t(ui.nav.contact)} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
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
              <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                {t(contactPage.classTimingsLabel)}
              </dt>
              <dd className="mt-2 text-[14.5px] leading-7 text-ink">{t(config.classTimings)}</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}

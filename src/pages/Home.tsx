import { Link } from "react-router-dom";
import { config, contactPage, home, ui } from "../content/site";
import { asset } from "../lib/asset";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { ResultsBand } from "../components/ResultsBand";

export default function Home() {
  const { t, lang } = useLanguage();
  useDocumentTitle(t(ui.nav.home));

  const facts = [
    { label: home.factEstablished, value: config.established },
    { label: home.factClasses, value: config.classes },
    { label: home.factLatest, value: home.factLatestValue },
    { label: home.factPlace, value: config.place },
  ];

  return (
    <>
      {/* 1. The school, full bleed */}
      <section className="bg-forest-950">
        <div className="h-[320px] w-full overflow-hidden sm:h-[460px] lg:h-[560px]">
          <img
            src={asset("hero-building.webp")}
            srcSet={`${asset("hero-building-640.webp")} 598w, ${asset("hero-building.webp")} 1194w`}
            sizes="100vw"
            width={1194}
            height={796}
            alt={t(home.heroAlt)}
            fetchPriority="high"
            className="h-full w-full object-cover object-[center_100%]"
          />
        </div>
        <div className="bg-forest-900">
          <div className="wrap flex flex-col gap-4 py-5 sm:flex-row sm:items-end sm:justify-between sm:py-6">
            <div>
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-sage-300 sm:text-[10px]">
                {t(home.plateEyebrow)}
              </p>
              <p
                lang="kn"
                className="mt-2.5 text-[1.2rem] leading-snug text-cream-50 sm:text-[1.45rem]"
              >
                {config.nameKannada}
              </p>
              <p className="mt-1 font-serif text-[0.95rem] tracking-[0.01em] text-cream-200/85 sm:text-[1.05rem]">
                {config.nameEnglish}
              </p>
            </div>
            <div className="hidden shrink-0 border-l border-cream-100/15 pl-6 sm:block">
              <p className="text-[9.5px] uppercase tracking-[0.2em] text-cream-200/55">
                {t(home.factEstablished)}
              </p>
              <p className="num mt-1.5 font-serif text-[1.1rem] text-cream-50">
                {t(config.established)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The headline */}
      <section className="border-b border-forest-900/10 bg-cream-100">
        <div className="wrap pb-14 pt-12 sm:pb-16 sm:pt-16">
          <h1
            className={`max-w-[19ch] leading-[1.02] ${
              lang === "kn"
                ? "text-[clamp(1.8rem,4.1vw,3.15rem)]"
                : "text-[clamp(2.15rem,5vw,3.9rem)]"
            }`}
          >
            {t(home.headline)}
          </h1>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-14">
            <p className="max-w-[54ch] text-[15px] leading-[1.85] text-ink-soft sm:text-[16.5px]">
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

          <dl className="mt-12 grid grid-cols-2 gap-y-7 border-t border-forest-900/15 pt-7 sm:grid-cols-4 sm:gap-y-0">
            {facts.map((fact, index) => (
              <div
                key={index}
                className={
                  index === 0
                    ? "sm:pr-6"
                    : "sm:border-l sm:border-forest-900/12 sm:pl-6 sm:pr-6 sm:last:pr-0"
                }
              >
                <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                  {t(fact.label)}
                </dt>
                <dd className="mt-2 font-serif text-[15px] leading-snug text-forest-900 sm:text-[16.5px]">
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
        <div className="wrap band">
          <div className="max-w-[40rem] lg:ml-16">
            <p className="eyebrow">{t(home.messageEyebrow)}</p>
            <blockquote className="mt-6">
              <p className="font-serif text-[1.25rem] leading-[1.55] text-forest-900 sm:text-[1.45rem]">
                {t(home.messageBody)}
              </p>
              <footer className="mt-6 flex max-w-[26rem] items-start gap-3 text-[10.5px] uppercase leading-[1.7] tracking-[0.16em] text-ink-soft">
                <span aria-hidden="true" className="mt-[0.6em] h-px w-6 shrink-0 bg-clay-600/45" />
                {t(home.messageAttribution)}
              </footer>
            </blockquote>
            <Link to="/about" className="link-underline mt-8 text-[13px]">
              {t(home.messageLink)} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Admissions */}
      <section className="border-y border-forest-900/12 bg-cream-100">
        <div className="wrap grid gap-8 py-12 md:grid-cols-[1.3fr_0.7fr] md:items-end md:py-16">
          <div>
            <p className="eyebrow">{t(home.freeBandEyebrow)}</p>
            <h2 className="mt-4 max-w-[30ch] text-[clamp(1.55rem,2.8vw,2.25rem)] leading-[1.12]">
              {t(home.freeBandTitle)}
            </h2>
            <p className="mt-5 max-w-[56ch] text-[14.5px] leading-[1.8] text-ink-soft">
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
        <div className="wrap band grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div>
            <p className="eyebrow">{t(home.contactEyebrow)}</p>
            <h2 id="visit" className="mt-4 text-[clamp(1.5rem,2.4vw,1.95rem)] leading-[1.15]">
              {t(home.contactTitle)}
            </h2>
            <p className="mt-5 max-w-[46ch] text-[14.5px] leading-[1.8] text-ink-soft">
              {t(home.contactNote)}
            </p>
            <Link to="/contact" className="link-underline mt-7 text-[13px]">
              {t(ui.nav.contact)} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <dl className="grid gap-x-10 gap-y-7 border-t border-forest-900/15 pt-7 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                {t(contactPage.addressTitle)}
              </dt>
              <dd className="mt-2 text-[14.5px] leading-[1.8] text-ink">
                {config.address.en.map((line, index) => (
                  <span key={line} className="block">
                    {t({ en: line, kn: config.address.kn[index] })}
                  </span>
                ))}
              </dd>
            </div>
            <div className="border-t border-forest-900/10 pt-6 sm:col-span-2">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                {t(contactPage.classTimingsLabel)}
              </dt>
              <dd className="num mt-2 text-[14.5px] leading-[1.8] text-ink">
                {t(config.classTimings)}
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}

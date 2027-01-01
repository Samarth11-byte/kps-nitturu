import { achievementsPage, config, toppersSection } from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { Note, PageHeader } from "../components/PageHeader";
import { ResultsBand } from "../components/ResultsBand";
import { ToppersList } from "../components/ToppersList";

export default function Achievements() {
  const { t } = useLanguage();
  useDocumentTitle(t(achievementsPage.title));

  return (
    <>
      <PageHeader
        title={t(achievementsPage.title)}
        intro={t(achievementsPage.intro)}
        eyebrow={t(config.department)}
      />

      <ResultsBand />

      <section className="wrap grid gap-9 py-12 md:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="eyebrow">{t(toppersSection.eyebrow)}</p>
          <h2 className="mt-3 text-[1.6rem] sm:text-[2rem]">{t(toppersSection.title)}</h2>
          <p className="mt-4 max-w-sm text-[13.5px] leading-7 text-ink-soft">
            {t(toppersSection.note)}
          </p>
        </div>
        <ToppersList />
      </section>

      <section className="wrap pb-14 md:pb-16">
        <div className="max-w-2xl">
          <Note>{t(achievementsPage.note)}</Note>
        </div>
      </section>
    </>
  );
}

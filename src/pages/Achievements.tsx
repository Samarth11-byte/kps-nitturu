import { achievementsPage, config } from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { PageHeader } from "../components/PageHeader";
import { ResultsBand } from "../components/ResultsBand";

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

      <section className="wrap py-12 md:py-14">
        <p className="max-w-[64ch] border-t border-forest-900/12 pt-5 text-[12.5px] leading-[1.8] text-ink-soft">
          {t(achievementsPage.note)}
        </p>
      </section>
    </>
  );
}

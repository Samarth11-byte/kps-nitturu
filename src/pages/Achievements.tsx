import { achievementsPage, config } from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { Note, PageHeader } from "../components/PageHeader";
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

      <section className="wrap pb-14 md:pb-16">
        <div className="max-w-2xl">
          <Note>{t(achievementsPage.note)}</Note>
        </div>
      </section>
    </>
  );
}

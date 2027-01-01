import { config, notices, noticesPage } from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { NoticeList } from "../components/NoticeList";
import { Note, PageHeader } from "../components/PageHeader";

export default function Notices() {
  const { t } = useLanguage();
  useDocumentTitle(t(noticesPage.title));

  const sorted = [...notices].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <>
      <PageHeader
        title={t(noticesPage.title)}
        intro={t(noticesPage.intro)}
        eyebrow={t(config.department)}
      />

      <section className="wrap py-12 md:py-16">
        <div className="max-w-2xl">
          <Note>{t(noticesPage.note)}</Note>
        </div>
        <div className="mt-8">
          {sorted.length > 0 ? (
            <NoticeList items={sorted} />
          ) : (
            <p className="text-ink-soft">{t(noticesPage.empty)}</p>
          )}
        </div>
      </section>
    </>
  );
}

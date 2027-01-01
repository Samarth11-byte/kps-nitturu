import { achievements, achievementsPage, config } from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { Note, PageHeader } from "../components/PageHeader";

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

      <section className="wrap py-12 md:py-16">
        <div className="max-w-2xl">
          <Note>{t(achievementsPage.note)}</Note>
        </div>

        <ol className="mt-8 divide-y divide-forest-900/10 border-y border-forest-900/10">
          {achievements.map((entry, index) => (
            <li key={index} className="grid gap-2 py-6 sm:grid-cols-[8rem_1fr] sm:gap-8 sm:py-7">
              <span className="font-serif text-[13px] text-clay-700">{t(entry.year)}</span>
              <div>
                <h2 className="font-serif text-[1.2rem] leading-snug text-forest-900">
                  {t(entry.title)}
                </h2>
                <p className="mt-2 max-w-2xl text-[14.5px] leading-7 text-ink-soft">
                  {t(entry.body)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

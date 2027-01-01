import { config, facultyPage, staff, ui } from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { Note, PageHeader, SectionTitle } from "../components/PageHeader";

export default function Faculty() {
  const { t } = useLanguage();
  useDocumentTitle(t(facultyPage.title));

  return (
    <>
      <PageHeader
        title={t(facultyPage.title)}
        intro={t(facultyPage.intro)}
        eyebrow={t(config.department)}
      />

      <section className="wrap py-12 md:py-16">
        <Note>{t(facultyPage.note)}</Note>

        <div className="mt-10">
          <SectionTitle title={t(facultyPage.headTitle)} />
          <div className="mt-6 flex flex-col gap-6 border border-forest-900/15 bg-cream-100 p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-8">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center border border-forest-900/15 bg-cream-200/70">
              <span className="px-2 text-center text-[9px] uppercase tracking-[0.14em] text-ink-soft">
                {t(ui.placeholderPhoto)}
              </span>
            </div>
            <div>
              <p className="font-serif text-[1.2rem] text-forest-900">{t(ui.nameToBeAdded)}</p>
              <p className="mt-1 text-[13.5px] uppercase tracking-[0.12em] text-ink-soft">
                {t(staff[0].role)} · {t(staff[0].subject)}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <SectionTitle title={t(facultyPage.teachersTitle)} />
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {staff.slice(1).map((member, index) => (
              <li key={index} className="border border-forest-900/12 bg-cream-50 p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-forest-900/12 bg-cream-200/60">
                    <span aria-hidden="true" className="text-[10px] uppercase tracking-[0.1em] text-ink-soft">
                      {String(index + 2).padStart(2, "0")}
                    </span>
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-forest-900">{t(ui.nameToBeAdded)}</p>
                    <p className="mt-0.5 text-[12.5px] leading-5 text-ink-soft">
                      {t(member.role)}
                      <span className="mx-1.5 text-forest-900/30">·</span>
                      {t(member.subject)}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

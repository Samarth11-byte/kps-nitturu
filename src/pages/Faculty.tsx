import { config, facultyPage, staff } from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { PageHeader, SectionTitle } from "../components/PageHeader";

export default function Faculty() {
  const { t, lang } = useLanguage();
  useDocumentTitle(t(facultyPage.title));

  return (
    <>
      <PageHeader
        title={t(facultyPage.title)}
        intro={t(facultyPage.intro)}
        eyebrow={t(config.department)}
      />

      <section className="wrap py-12 md:py-16">
        <SectionTitle title={t(facultyPage.headTitle)} />
        <ul className="mt-6 divide-y divide-forest-900/10 border-y border-forest-900/10">
          {staff.map((member) => (
            <li key={member.name} className="py-5">
              <p className="font-serif text-[1.2rem] text-forest-900">
                {lang === "kn" ? member.kn : member.name}
              </p>
              <p className="mt-1 text-[13px] uppercase tracking-[0.12em] text-ink-soft">
                {t(member.role)}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

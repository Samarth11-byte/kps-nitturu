import { config, facultyPage, staff } from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { PageHeader, SectionTitle } from "../components/PageHeader";

/**
 * Off by `pageFlags.faculty` until the school's list arrives. Add each person
 * to `staff` in src/content/site.ts with a name in both languages, a role and
 * the degree the school gives, then flip the flag: nothing here needs editing.
 */
export default function Faculty() {
  const { t } = useLanguage();
  useDocumentTitle(t(facultyPage.title));

  const headmistress = staff.filter((member) => member.role.en === "Headmistress");
  const teachers = staff.filter((member) => member.role.en !== "Headmistress");

  const row = (member: (typeof staff)[number], index: number) => (
    <li key={member.name.en} className="grid gap-1 py-5 sm:grid-cols-[2.5rem_1fr_auto] sm:items-baseline sm:gap-6">
      <span className="font-serif text-[13px] text-clay-700">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span>
        <span className="block font-serif text-[1.2rem] leading-snug text-forest-900">
          {t(member.name)}
        </span>
        <span className="mt-1 block text-[12.5px] uppercase tracking-[0.12em] text-ink-soft">
          {t(member.role)}
        </span>
      </span>
      {member.degree && (
        <span className="text-[13.5px] text-ink sm:text-right">{t(member.degree)}</span>
      )}
    </li>
  );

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
          {headmistress.map(row)}
        </ul>

        {teachers.length > 0 && (
          <>
            <div className="mt-12">
              <SectionTitle title={t(facultyPage.teachersTitle)} />
            </div>
            <ul className="mt-6 divide-y divide-forest-900/10 border-y border-forest-900/10">
              {teachers.map(row)}
            </ul>
          </>
        )}
      </section>
    </>
  );
}

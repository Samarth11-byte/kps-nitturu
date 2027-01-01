import { config, facultyPage, staff } from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { PageHeader, SectionTitle } from "../components/PageHeader";

/**
 * Every person in `staff` (src/content/site.ts) is listed under the group they
 * belong to: headmistress, teaching staff, support staff. Add a person there and
 * they appear here; nothing on this page needs editing.
 */
export default function Faculty() {
  const { t } = useLanguage();
  useDocumentTitle(t(facultyPage.title));

  const group = (name: "headmistress" | "teaching" | "support") =>
    staff.filter((member) => member.group === name);

  const headmistress = group("headmistress");
  const teachers = group("teaching");
  const support = group("support");

  const list = (members: typeof staff) => (
    <ul className="mt-6 divide-y divide-forest-900/10 border-y border-forest-900/10">
      {members.map((member, index) => (
        <li
          key={member.name.en}
          className="grid gap-1 py-5 sm:grid-cols-[2.5rem_1fr_auto] sm:items-baseline sm:gap-6"
        >
          <span className="font-serif text-[13px] text-clay-700">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span>
            <span className="block font-serif text-[1.2rem] leading-snug text-forest-900">
              {t(member.name)}
            </span>
            {member.line && (
              <span className="mt-1 block text-[12.5px] uppercase tracking-[0.12em] text-ink-soft">
                {t(member.line)}
              </span>
            )}
          </span>
          <span className="text-[13.5px] text-ink sm:text-right">{t(member.degree)}</span>
        </li>
      ))}
    </ul>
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
        {list(headmistress)}

        {teachers.length > 0 && (
          <>
            <div className="mt-12">
              <SectionTitle title={t(facultyPage.teachersTitle)} />
            </div>
            {list(teachers)}
          </>
        )}

        {support.length > 0 && (
          <>
            <div className="mt-12">
              <SectionTitle title={t(facultyPage.supportTitle)} />
            </div>
            {list(support)}
          </>
        )}
      </section>
    </>
  );
}

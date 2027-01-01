import { config, contactPage } from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { PageHeader } from "../components/PageHeader";

export default function Contact() {
  const { t } = useLanguage();
  useDocumentTitle(t(contactPage.title));

  /**
   * PASS TWO: an enquiry form goes here once it can actually reach the office —
   * a Firebase `enquiries` collection with { name, phone, email, message,
   * createdAt }, plus an admin screen for the school. Until then the page sends
   * parents to the phone number, which is a channel that already works.
   */

  return (
    <>
      <PageHeader
        title={t(contactPage.title)}
        intro={t(contactPage.intro)}
        eyebrow={t(config.department)}
      />

      <section className="wrap band grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <p className="eyebrow">{t(contactPage.phoneTitle)}</p>
          <a
            href={`tel:${config.phone}`}
            className="num mt-3 block w-fit font-serif text-[clamp(2rem,4.2vw,2.9rem)] leading-none tracking-[-0.01em] text-forest-900 underline decoration-forest-900/20 decoration-1 underline-offset-[10px] transition-colors hover:decoration-forest-900/60"
          >
            {config.phone}
          </a>

          <dl className="mt-12 border-t border-forest-900/15">
            <div className="grid gap-1 border-b border-forest-900/12 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft sm:pt-1.5">
                {t(contactPage.addressTitle)}
              </dt>
              <dd className="text-[14.5px] leading-[1.8] text-ink">
                {config.address.en.map((line, index) => (
                  <span key={line} className="block">
                    {t({ en: line, kn: config.address.kn[index] })}
                  </span>
                ))}
              </dd>
            </div>

            <div className="grid gap-1 border-b border-forest-900/12 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft sm:pt-1.5">
                {t(contactPage.timingsTitle)}
              </dt>
              <dd className="text-[14.5px] leading-[1.8] text-ink">
                <span className="text-ink-soft">{t(contactPage.classTimingsLabel)}: </span>
                <span className="num">{t(config.classTimings)}</span>
              </dd>
            </div>
          </dl>

          <a href={`tel:${config.phone}`} className="btn btn-primary mt-9 w-full sm:w-auto">
            {t(contactPage.phoneTitle)} {config.phone}
          </a>
        </div>

        <aside className="self-start border-t-2 border-clay-600/40 bg-cream-100 px-6 py-7 sm:px-8">
          <h2 className="font-serif text-[1.2rem] leading-snug text-forest-900">
            {t(contactPage.visitTitle)}
          </h2>
          <p className="mt-3 max-w-[46ch] text-[14px] leading-[1.85] text-ink-soft">
            {t(contactPage.visitBody)}
          </p>
        </aside>
      </section>
    </>
  );
}

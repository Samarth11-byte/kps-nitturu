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

      <section className="wrap grid gap-12 py-12 md:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <dl className="divide-y divide-forest-900/10 border-y border-forest-900/10">
            <div className="py-5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                {t(contactPage.addressTitle)}
              </dt>
              <dd className="mt-2 text-[15px] leading-7 text-ink">
                {config.address.en.map((line, index) => (
                  <span key={line} className="block">
                    {t({ en: line, kn: config.address.kn[index] })}
                  </span>
                ))}
              </dd>
            </div>

            <div className="py-5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                {t(contactPage.phoneTitle)}
              </dt>
              <dd className="mt-2 text-[15px] leading-7 text-ink">
                <a href={`tel:${config.phone}`} className="link-underline text-[15px]">
                  {config.phone}
                </a>
              </dd>
            </div>

            <div className="py-5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                {t(contactPage.timingsTitle)}
              </dt>
              <dd className="mt-2 space-y-2 text-[15px] leading-7 text-ink">
                <span className="block">
                  <span className="text-ink-soft">{t(contactPage.classTimingsLabel)}: </span>
                  {t(config.classTimings)}
                </span>
              </dd>
            </div>
          </dl>

          <div className="mt-8">
            <a href={`tel:${config.phone}`} className="btn btn-primary w-full sm:w-auto">
              {t(contactPage.phoneTitle)} {config.phone}
            </a>
          </div>
        </div>

        <div className="border-l-2 border-forest-900/20 pl-5 lg:pl-8">
          <h2 className="font-serif text-[1.2rem] text-forest-900">{t(contactPage.visitTitle)}</h2>
          <p className="mt-2 text-[14.5px] leading-7 text-ink-soft">{t(contactPage.visitBody)}</p>
        </div>
      </section>
    </>
  );
}

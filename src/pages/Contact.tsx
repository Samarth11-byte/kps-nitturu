import type { FormEvent } from "react";
import { config, contactPage } from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { PageHeader } from "../components/PageHeader";

export default function Contact() {
  const { t } = useLanguage();
  useDocumentTitle(t(contactPage.title));

  /**
   * PASS TWO: this form is deliberately not wired.
   * Connect it to Firebase — a new document in the `enquiries` collection
   * with { name, phone, email, message, createdAt } — and email the school
   * office. Until then the submit button stays disabled and the note below
   * tells parents to call instead.
   */
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <>
      <PageHeader
        title={t(contactPage.title)}
        intro={t(contactPage.intro)}
        eyebrow={t(config.department)}
      />

      <section className="wrap grid gap-12 py-12 md:py-16 lg:grid-cols-[1fr_1fr] lg:gap-16">
        {/* Details */}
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
                {t(contactPage.emailTitle)}
              </dt>
              <dd className="mt-2 break-words text-[15px] leading-7 text-ink">{config.email}</dd>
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
                <span className="block">
                  <span className="text-ink-soft">{t(contactPage.officeTimingsLabel)}: </span>
                  {t(config.officeTimings)}
                </span>
              </dd>
            </div>
          </dl>

          <div className="mt-8 border-l-2 border-forest-900/20 pl-5">
            <h2 className="font-serif text-[1.1rem] text-forest-900">{t(contactPage.visitTitle)}</h2>
            <p className="mt-2 text-[14px] leading-7 text-ink-soft">{t(contactPage.visitBody)}</p>
          </div>
        </div>

        {/* Enquiry form: present, not yet connected */}
        <div className="border border-forest-900/15 bg-cream-100 p-6 sm:p-8">
          <h2 className="font-serif text-[1.3rem] text-forest-900">{t(contactPage.formTitle)}</h2>
          <p
            id="form-not-connected"
            className="mt-3 border-l-2 border-clay-600/60 bg-cream-50 px-3 py-2 text-[12.5px] leading-6 text-clay-700"
          >
            {t(contactPage.formNote)}
          </p>

          <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="enquiry-name" className="block text-[12.5px] font-medium text-forest-900">
                {t(contactPage.fieldName)}
              </label>
              <input
                id="enquiry-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder={t(contactPage.fieldNamePlaceholder)}
                className="field mt-1.5"
                aria-describedby="form-not-connected"
              />
            </div>

            <div>
              <label htmlFor="enquiry-phone" className="block text-[12.5px] font-medium text-forest-900">
                {t(contactPage.fieldPhone)}
              </label>
              <input
                id="enquiry-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder={t(contactPage.fieldPhonePlaceholder)}
                className="field mt-1.5"
                aria-describedby="form-not-connected"
              />
            </div>

            <div>
              <label htmlFor="enquiry-email" className="block text-[12.5px] font-medium text-forest-900">
                {t(contactPage.fieldEmail)}
              </label>
              <input
                id="enquiry-email"
                name="email"
                type="email"
                autoComplete="email"
                className="field mt-1.5"
                aria-describedby="form-not-connected"
              />
            </div>

            <div>
              <label htmlFor="enquiry-message" className="block text-[12.5px] font-medium text-forest-900">
                {t(contactPage.fieldMessage)}
              </label>
              <textarea
                id="enquiry-message"
                name="message"
                rows={4}
                placeholder={t(contactPage.fieldMessagePlaceholder)}
                className="field mt-1.5 resize-y"
                aria-describedby="form-not-connected"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                disabled
                aria-describedby="form-not-connected"
                className="btn cursor-not-allowed border border-forest-900/20 bg-cream-200 text-ink-soft"
              >
                {t(contactPage.submit)}
              </button>
              <span className="text-[12px] text-ink-soft">{t(contactPage.submitDisabledNote)}</span>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

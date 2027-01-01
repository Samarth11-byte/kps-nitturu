import { config, galleryItems, galleryPage, ui } from "../content/site";
import { asset } from "../lib/asset";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { Note, PageHeader } from "../components/PageHeader";

export default function Gallery() {
  const { t } = useLanguage();
  useDocumentTitle(t(galleryPage.title));

  return (
    <>
      <PageHeader
        title={t(galleryPage.title)}
        intro={t(galleryPage.intro)}
        eyebrow={t(config.department)}
      />

      <section className="wrap py-12 md:py-16">
        <div className="max-w-2xl">
          <Note>{t(galleryPage.note)}</Note>
        </div>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <li key={index}>
              <figure>
                {item.src ? (
                  <img
                    src={asset(item.src)}
                    alt={item.alt ? t(item.alt) : t(item.caption)}
                    className="aspect-[4/3] w-full border border-forest-900/15 object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center border border-forest-900/15 bg-cream-200/60">
                    <span className="px-4 text-center text-[10px] uppercase tracking-[0.16em] text-ink-soft">
                      {t(ui.placeholderPhoto)}
                    </span>
                  </div>
                )}
                <figcaption className="mt-2.5 text-[13.5px] text-ink-soft">{t(item.caption)}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

import { Link } from "react-router-dom";
import { config, contactPage, ui } from "../content/site";
import { useLanguage } from "../lib/language";
import { navItems } from "../lib/nav";
import { Crest } from "./Header";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-forest-950 text-cream-100">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12 md:py-16">
        <div>
          <div className="flex items-center gap-3">
            <Crest className="h-10 w-10 shrink-0" />
            <p className="font-serif text-lg leading-snug text-cream-50">{t(config.name)}</p>
          </div>
          <address className="mt-5 not-italic text-[13.5px] leading-7 text-cream-200/85">
            {config.address.en.map((line, index) => (
              <span key={line} className="block">
                {t({ en: line, kn: config.address.kn[index] })}
              </span>
            ))}
          </address>
          <p className="mt-4 text-[13px] text-cream-200/70">{t(config.department)}</p>
        </div>

        <nav aria-label={t(ui.footerQuickLinks)}>
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sage-300">
            {t(ui.footerQuickLinks)}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-[13.5px] text-cream-100/90 underline-offset-4 hover:text-cream-50 hover:underline"
                >
                  {t(ui.nav[item.key])}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sage-300">
            {t(ui.footerContact)}
          </h2>
          <ul className="mt-4 space-y-3 text-[13.5px] text-cream-100/90">
            <li>
              <span className="block text-[11px] uppercase tracking-[0.12em] text-cream-200/60">
                {t(contactPage.phoneTitle)}
              </span>
              <a href={`tel:${config.phone}`} className="hover:text-cream-50">
                {config.phone}
              </a>
            </li>
            <li>
              <span className="block text-[11px] uppercase tracking-[0.12em] text-cream-200/60">
                {t(ui.footerCodes)}
              </span>
              <span className="block">{t(ui.diseLabel)}: {config.diseCode}</span>
              <span className="block">{t(ui.kseabLabel)}: {config.kseabCode}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-100/15 bg-forest-900">
        <div className="wrap flex items-start gap-3 py-4">
          <span className="mt-0.5 shrink-0 border border-sage-300/50 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-sage-300">
            {t(ui.previewLabel)}
          </span>
          <p className="text-[12.5px] leading-6 text-cream-100/80">{t(ui.previewBanner)}</p>
        </div>
      </div>

      <div className="border-t border-cream-100/15">
        <div className="wrap py-5 text-[12px] text-cream-200/60">
          <p>{t(ui.rights)}</p>
        </div>
      </div>
    </footer>
  );
}

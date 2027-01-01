import { Link } from "react-router-dom";
import { config, contactPage, ui } from "../content/site";
import { useLanguage } from "../lib/language";
import { navItems } from "../lib/nav";
import { Crest } from "./Header";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-forest-950 text-cream-100">
      <div className="wrap grid gap-10 pb-12 pt-14 md:grid-cols-[1.5fr_0.75fr_1fr] md:gap-14 md:pb-14 md:pt-16">
        <div>
          <div className="flex items-center gap-3.5">
            <Crest className="h-10 w-10 shrink-0" />
            <p className="font-serif text-[1.15rem] leading-snug tracking-[-0.01em] text-cream-50">
              {t(config.name)}
            </p>
          </div>
          <address className="mt-6 not-italic text-[13px] leading-[1.9] text-cream-200/80">
            {config.address.en.map((line, index) => (
              <span key={line} className="block">
                {t({ en: line, kn: config.address.kn[index] })}
              </span>
            ))}
          </address>
          <p className="mt-5 max-w-[32ch] text-[12px] leading-[1.8] text-cream-200/55">
            {t(config.scheme)}
          </p>
        </div>

        <nav aria-label={t(ui.footerQuickLinks)}>
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sage-300">
            {t(ui.footerQuickLinks)}
          </h2>
          <ul className="mt-5 space-y-3">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-[13.5px] text-cream-100/85 transition-colors hover:text-cream-50"
                >
                  {t(ui.nav[item.key])}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sage-300">
            {t(ui.footerContact)}
          </h2>
          <dl className="mt-5 space-y-4 text-[13.5px]">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.16em] text-cream-200/55">
                {t(contactPage.phoneTitle)}
              </dt>
              <dd className="mt-1">
                <a
                  href={`tel:${config.phone}`}
                  className="num text-[14.5px] text-cream-50 transition-colors hover:text-sage-200"
                >
                  {config.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.16em] text-cream-200/55">
                {t(ui.footerCodes)}
              </dt>
              <dd className="mt-1 text-cream-100/85">
                {t(ui.kseabLabel)}: <span className="num">{config.kseabCode}</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="border-t border-cream-100/12">
        <div className="wrap flex flex-col gap-2 py-5 text-[11.5px] tracking-[0.01em] text-cream-200/55 sm:flex-row sm:items-center sm:justify-between">
          <p>{t(ui.rights)}</p>
          <p className="hidden sm:block">{t(config.place)}</p>
        </div>
      </div>
    </footer>
  );
}

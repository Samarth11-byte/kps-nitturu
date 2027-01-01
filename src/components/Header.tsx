import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { config, ui } from "../content/site";
import { useLanguage } from "../lib/language";
import { navItems } from "../lib/nav";

export function Crest({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="3" fill="#0d3527" />
      <path d="M8.5 13.2c3.6-1.7 7.4-1.7 11.5 0v15.4c-4.1-1.7-7.9-1.7-11.5 0V13.2Z" fill="#fcfaf3" />
      <path
        d="M31.5 13.2c-3.6-1.7-7.4-1.7-11.5 0v15.4c4.1-1.7 7.9-1.7 11.5 0V13.2Z"
        fill="#cfdacd"
      />
      <path d="M20 13.6v14.6" stroke="#0d3527" strokeWidth="1.1" />
    </svg>
  );
}

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();

  const base =
    "px-2.5 py-1.5 text-[11.5px] font-medium tracking-[0.01em] transition-colors sm:px-3.5 sm:text-[12.5px]";

  return (
    <div
      role="group"
      aria-label={t(ui.languageLabel)}
      className="flex items-center rounded-[2px] border border-forest-900/20"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`${base} ${
          lang === "en"
            ? "bg-forest-900 text-cream-50"
            : "text-forest-900 hover:bg-forest-900/6"
        }`}
      >
        <span className="sm:hidden">EN</span>
        <span className="hidden sm:inline">English</span>
      </button>
      <span aria-hidden="true" className="h-4 w-px bg-forest-900/25" />
      <button
        type="button"
        onClick={() => setLang("kn")}
        aria-pressed={lang === "kn"}
        lang="kn"
        className={`${base} ${
          lang === "kn"
            ? "bg-forest-900 text-cream-50"
            : "text-forest-900 hover:bg-forest-900/6"
        }`}
      >
        ಕನ್ನಡ
      </button>
    </div>
  );
}

export function Header() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-forest-900/15 bg-cream-50/95 backdrop-blur-sm">
      <div className="wrap flex h-[68px] items-center justify-between gap-3 xl:h-[80px]">
        <Link to="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <Crest className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
          <span className="min-w-0">
            <span className="line-clamp-2 font-serif text-[13.5px] leading-[1.2] tracking-[-0.01em] text-forest-900 sm:line-clamp-1 sm:text-[17.5px]">
              {t(config.name)}
            </span>
            <span className="mt-1 hidden truncate text-[9.5px] uppercase tracking-[0.19em] text-ink-soft sm:block sm:text-[10px]">
              {t(config.departmentShort)}
            </span>
          </span>
        </Link>

        <nav aria-label={t(ui.menu)} className="hidden items-center gap-6 xl:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `relative py-1 text-[12.5px] font-medium tracking-[0.01em] transition-colors ${
                  isActive
                    ? "text-forest-900 after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:bg-forest-900/70"
                    : "text-ink-soft hover:text-forest-900"
                }`
              }
            >
              {t(ui.nav[item.key])}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-forest-900/25 text-forest-900 xl:hidden"
          >
            <span className="sr-only">{open ? t(ui.close) : t(ui.menu)}</span>
            <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true" focusable="false">
              {open ? (
                <path
                  d="M4 4l12 12M16 4L4 16"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 5.5h14M3 10h14M3 14.5h14"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-forest-900/15 bg-cream-50 xl:hidden">
          <nav aria-label={t(ui.menu)} className="wrap pb-6 pt-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-forest-900/10 py-3.5 text-[15px] ${
                    isActive ? "font-semibold text-forest-900" : "text-ink"
                  }`
                }
              >
                {t(ui.nav[item.key])}
                <span aria-hidden="true" className="text-ink-soft">
                  &rarr;
                </span>
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

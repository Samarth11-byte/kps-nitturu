import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { ui } from "../content/site";
import { useLanguage } from "../lib/language";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** A new route should start at the top of the page. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

export function Layout() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-dvh flex-col bg-cream-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:bg-forest-900 focus:px-4 focus:py-2 focus:text-sm focus:text-cream-50"
      >
        {t(ui.skipToContent)}
      </a>

      <p className="border-b border-clay-600/25 bg-cream-200/70 px-5 py-2 text-center text-[11.5px] leading-snug text-clay-700 sm:text-[12px]">
        {t(ui.previewBanner)}
      </p>

      <Header />
      <ScrollToTop />

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

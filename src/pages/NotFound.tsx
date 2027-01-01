import { Link } from "react-router-dom";
import { config, ui } from "../content/site";
import { useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";

export default function NotFound() {
  const { t } = useLanguage();
  useDocumentTitle(t(ui.notFoundTitle));

  return (
    <section className="wrap py-20 md:py-28">
      <p className="eyebrow">{t(config.department)}</p>
      <h1 className="mt-4 max-w-2xl text-[1.9rem] sm:text-[2.5rem]">{t(ui.notFoundTitle)}</h1>
      <p className="mt-4 max-w-xl text-[15px] leading-7 text-ink-soft">{t(ui.notFoundBody)}</p>
      <Link to="/" className="btn btn-primary mt-8">
        {t(ui.backHome)}
      </Link>
    </section>
  );
}

import { useEffect } from "react";
import { config } from "../content/site";
import { useLanguage } from "./language";

/** "Admissions · [School name]" in the browser tab. */
export function useDocumentTitle(pageTitle: string) {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = `${pageTitle} · ${t(config.name)}`;
  }, [pageTitle, t]);
}

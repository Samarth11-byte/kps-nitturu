import { type Notice } from "../content/site";
import { formatDate, useLanguage } from "../lib/language";

export function NoticeList({ items, clamp = false }: { items: Notice[]; clamp?: boolean }) {
  const { lang, t } = useLanguage();

  if (items.length === 0) return null;

  return (
    <ol className="divide-y divide-forest-900/10 border-y border-forest-900/10">
      {items.map((notice) => (
        <li key={notice.id}>
          <article className="grid gap-2 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8 sm:py-7">
            <div className="flex items-center gap-3 sm:block">
              <time
                dateTime={notice.date}
                className="block text-[12.5px] font-medium uppercase tracking-[0.08em] text-ink-soft"
              >
                {formatDate(notice.date, lang)}
              </time>
            </div>
            <div>
              <h3 className="font-serif text-[1.15rem] leading-snug text-forest-900 sm:text-[1.25rem]">
                {t(notice.title)}
              </h3>
              <p
                className={`mt-2 text-[14.5px] leading-7 text-ink-soft ${
                  clamp ? "line-clamp-3" : ""
                }`}
              >
                {t(notice.body)}
              </p>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}

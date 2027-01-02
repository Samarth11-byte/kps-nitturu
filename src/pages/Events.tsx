import { useEffect, useState } from "react";
import { config, eventsPage } from "../content/site";
import { eventsBackend } from "../lib/events";
import type { SchoolEvent } from "../lib/events";
import { formatDate, useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { PageHeader } from "../components/PageHeader";

export default function Events() {
  const { t, lang } = useLanguage();
  useDocumentTitle(t(eventsPage.title));

  const [events, setEvents] = useState<SchoolEvent[] | null>(null);

  useEffect(() => {
    let live = true;
    eventsBackend
      .list()
      .then((items) => live && setEvents(items))
      .catch(() => live && setEvents([]));
    return () => {
      live = false;
    };
  }, []);

  return (
    <>
      <PageHeader
        title={t(eventsPage.title)}
        intro={t(eventsPage.intro)}
        eyebrow={t(config.department)}
      />

      <section className="wrap py-12 md:py-16">
        {events === null ? null : events.length === 0 ? (
          <p className="max-w-2xl text-ink-soft">{t(eventsPage.empty)}</p>
        ) : (
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <li key={event.id}>
                <figure>
                  <img
                    src={event.photo}
                    alt={event.name}
                    className="aspect-[4/3] w-full border border-forest-900/15 object-cover"
                  />
                  <figcaption className="mt-3">
                    <span className="block font-serif text-[1.15rem] leading-snug text-forest-900">
                      {event.name}
                    </span>
                    <span className="mt-1 block text-[13px] text-ink-soft">
                      {formatDate(event.date, lang)}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

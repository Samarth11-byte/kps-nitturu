import { useEffect, useRef, useState } from "react";
import { adminPage } from "../content/site";
import { eventsBackend, shrinkPhoto } from "../lib/events";
import type { SchoolEvent, Session } from "../lib/events";
import { formatDate, useLanguage } from "../lib/language";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { Note, PageHeader, SectionTitle } from "../components/PageHeader";

const field =
  "mt-2 block w-full border border-forest-900/25 bg-cream-50 px-3 py-2.5 text-[15px] text-ink outline-none focus:border-forest-900/60";
const label = "block text-[12px] uppercase tracking-[0.14em] text-ink-soft";
const button =
  "inline-flex items-center justify-center bg-forest-900 px-5 py-2.5 text-[14px] text-cream-50 transition hover:bg-forest-800 disabled:opacity-60";

export default function Admin() {
  const { t, lang } = useLanguage();
  useDocumentTitle(t(adminPage.title));

  const backend = eventsBackend;
  const [session, setSession] = useState<Session | null>(null);
  const [checked, setChecked] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [signInError, setSignInError] = useState<string | null>(null);

  const [events, setEvents] = useState<SchoolEvent[]>([]);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [published, setPublished] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let live = true;
    backend
      .session()
      .then((found) => {
        if (!live) return;
        setSession(found);
        setChecked(true);
      })
      .catch(() => live && setChecked(true));
    return () => {
      live = false;
    };
  }, [backend]);

  useEffect(() => {
    if (!session) return;
    let live = true;
    backend
      .list()
      .then((items) => live && setEvents(items))
      .catch(() => live && setEvents([]));
    return () => {
      live = false;
    };
  }, [backend, session]);

  const onSignIn = async (event: React.FormEvent) => {
    event.preventDefault();
    setSignInError(null);
    if (!email.trim()) return setSignInError(t(adminPage.errEmail));
    if (!password.trim()) return setSignInError(t(adminPage.errPassword));
    setSigningIn(true);
    try {
      setSession(await backend.signIn(email, password));
      setPassword("");
    } catch {
      setSignInError(t(adminPage.errWrong));
    } finally {
      setSigningIn(false);
    }
  };

  const onPickPhoto = async (file: File | undefined) => {
    setFormError(null);
    if (!file) {
      setPhoto(null);
      setPreview(null);
      return;
    }
    if (!/^image\/(jpeg|png)$/.test(file.type)) {
      setFormError(t(adminPage.errPhotoType));
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setFormError(t(adminPage.errPhotoSize));
      return;
    }
    setPhoto(file);
    setPreview(URL.createObjectURL(await shrinkPhoto(file)));
  };

  const onPublish = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormError(null);
    setPublished(false);
    if (!name.trim()) return setFormError(t(adminPage.errName));
    if (!date) return setFormError(t(adminPage.errDate));
    if (!photo) return setFormError(t(adminPage.errPhoto));
    setPublishing(true);
    try {
      const added = await backend.add({
        name,
        date,
        photo,
        by: session?.email ?? "",
      });
      setEvents((current) => [added, ...current].sort((a, b) => (a.date < b.date ? 1 : -1)));
      setName("");
      setDate("");
      setPhoto(null);
      setPreview(null);
      if (fileInput.current) fileInput.current.value = "";
      setPublished(true);
    } catch {
      setFormError(t(adminPage.errGeneric));
    } finally {
      setPublishing(false);
    }
  };

  const onRemove = async (id: string) => {
    try {
      await backend.remove(id);
      setEvents((current) => current.filter((item) => item.id !== id));
    } catch {
      setFormError(t(adminPage.errGeneric));
    }
  };

  return (
    <>
      <PageHeader title={t(adminPage.title)} intro={t(adminPage.intro)} eyebrow={t(adminPage.title)} />

      <section className="wrap py-12 md:py-16">
        <div className="max-w-[34rem]">
          {backend.demo && <Note>{t(adminPage.demoBanner)}</Note>}

          {!backend.configured && (
            <p className="mt-6 border-l border-clay-600/50 pl-4 text-[14px] leading-7 text-ink">
              {t(adminPage.notConnected)}
            </p>
          )}

          {backend.configured && checked && !session && (
            <form onSubmit={onSignIn} className="mt-8 space-y-5">
              <div>
                <label className={label} htmlFor="admin-email">
                  {t(adminPage.emailLabel)}
                </label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  className={field}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
              <div>
                <label className={label} htmlFor="admin-password">
                  {t(adminPage.passwordLabel)}
                </label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  className={field}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </div>
              {signInError && <p className="text-[14px] text-clay-700">{signInError}</p>}
              <button type="submit" className={button} disabled={signingIn}>
                {signingIn ? t(adminPage.signingIn) : t(adminPage.signIn)}
              </button>
              <p className="text-[13px] leading-6 text-ink-soft">{t(adminPage.forgot)}</p>
            </form>
          )}

          {backend.configured && session && (
            <>
              <div className="mt-8 flex flex-wrap items-baseline justify-between gap-3 border-y border-forest-900/12 py-3">
                <p className="text-[13px] text-ink-soft">
                  {t(adminPage.signedInAs)} <span className="text-ink">{session.email}</span>
                </p>
                <button
                  type="button"
                  className="text-[13px] text-forest-900 underline underline-offset-4"
                  onClick={async () => {
                    await backend.signOut();
                    setSession(null);
                  }}
                >
                  {t(adminPage.signOut)}
                </button>
              </div>

              <div className="mt-10">
                <SectionTitle title={t(adminPage.newEventTitle)} />
              </div>

              <form onSubmit={onPublish} className="mt-6 space-y-5">
                <div>
                  <label className={label} htmlFor="event-name">
                    {t(adminPage.nameLabel)}
                  </label>
                  <input
                    id="event-name"
                    className={field}
                    maxLength={120}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                  <p className="mt-2 text-[12.5px] leading-6 text-ink-soft">{t(adminPage.nameHint)}</p>
                </div>
                <div>
                  <label className={label} htmlFor="event-date">
                    {t(adminPage.dateLabel)}
                  </label>
                  <input
                    id="event-date"
                    type="date"
                    className={field}
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                  />
                </div>
                <div>
                  <span className={label}>{t(adminPage.photoLabel)}</span>
                  <input
                    id="event-photo"
                    ref={fileInput}
                    type="file"
                    accept="image/jpeg,image/png"
                    className="sr-only"
                    onChange={(event) => onPickPhoto(event.target.files?.[0])}
                  />
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <label
                      htmlFor="event-photo"
                      className="cursor-pointer border border-forest-900/25 bg-cream-100 px-3 py-2 text-[13px] text-ink hover:border-forest-900/50"
                    >
                      {t(adminPage.choosePhoto)}
                    </label>
                    {photo && <span className="text-[13px] text-ink-soft">{photo.name}</span>}
                  </div>
                  <p className="mt-2 text-[12.5px] leading-6 text-ink-soft">{t(adminPage.photoHint)}</p>
                  {preview && (
                    <img
                      src={preview}
                      alt=""
                      className="mt-3 aspect-[4/3] w-full max-w-[18rem] border border-forest-900/15 object-cover"
                    />
                  )}
                </div>
                {formError && <p className="text-[14px] text-clay-700">{formError}</p>}
                {published && <p className="text-[14px] text-forest-900">{t(adminPage.published)}</p>}
                <button type="submit" className={button} disabled={publishing}>
                  {publishing ? t(adminPage.publishing) : t(adminPage.publish)}
                </button>
              </form>

              <div className="mt-14">
                <SectionTitle title={t(adminPage.onSiteTitle)} />
                <ul className="mt-6 divide-y divide-forest-900/10 border-y border-forest-900/10">
                  {events.map((event) => (
                    <li key={event.id} className="flex items-center gap-4 py-4">
                      <img
                        src={event.photo}
                        alt=""
                        className="h-14 w-[4.6rem] shrink-0 border border-forest-900/15 object-cover"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-serif text-[1.05rem] text-forest-900">
                          {event.name}
                        </span>
                        <span className="mt-0.5 block text-[12.5px] text-ink-soft">
                          {formatDate(event.date, lang)}
                        </span>
                      </span>
                      <button
                        type="button"
                        className="text-[12.5px] text-clay-700 underline underline-offset-4"
                        onClick={() => onRemove(event.id)}
                      >
                        {t(adminPage.remove)}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}

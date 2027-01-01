import type { ReactNode } from "react";

export function PageHeader({
  title,
  intro,
  eyebrow,
}: {
  title: string;
  intro: string;
  eyebrow: string;
}) {
  return (
    <section className="border-b border-forest-900/10 bg-cream-100">
      <div className="wrap py-11 md:py-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-[1.95rem] leading-[1.15] sm:text-[2.5rem] lg:text-[3rem]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-[1rem] leading-7 text-ink-soft sm:text-[1.05rem]">
          {intro}
        </p>
      </div>
    </section>
  );
}

/** A quiet bordered note for placeholder and sample copy. */
export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="border-l-2 border-clay-600/60 bg-cream-100/70 px-4 py-3 text-[13px] leading-6 text-ink-soft">
      {children}
    </p>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  id,
}: {
  eyebrow?: string;
  title: string;
  id?: string;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="mt-3 text-[1.55rem] sm:text-[1.9rem]">
        {title}
      </h2>
    </div>
  );
}

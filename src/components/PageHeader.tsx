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
      <div className="wrap pb-12 pt-10 md:pb-16 md:pt-14">
        <div className="flex items-start gap-4">
          <span aria-hidden="true" className="mt-[0.62em] h-px w-9 shrink-0 bg-clay-600/45" />
          <p className="eyebrow">{eyebrow}</p>
        </div>
        <h1 className="mt-5 max-w-[24ch] text-[clamp(2rem,4.4vw,3.3rem)] leading-[1.06]">
          {title}
        </h1>
        <p className="mt-6 max-w-[38rem] text-[1rem] leading-[1.8] text-ink-soft sm:text-[1.05rem]">
          {intro}
        </p>
      </div>
    </section>
  );
}

/** A quiet note: a single hairline and small type, no box. */
export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="border-l border-forest-900/25 pl-4 text-[13.5px] leading-6 text-ink-soft">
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
    <div className="max-w-[30rem]">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="mt-3 text-[clamp(1.45rem,2.3vw,2rem)] leading-[1.15]">
        {title}
      </h2>
    </div>
  );
}

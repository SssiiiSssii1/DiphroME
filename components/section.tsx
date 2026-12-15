import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  /** Small hand-written label, e.g. a path or index. */
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
}: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-28 py-14 sm:py-20 ${className ?? ""}`}
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <header className="mb-10 max-w-2xl">
          <p className="script text-[19px] leading-none text-yellow">{eyebrow}</p>
          <h2
            id={headingId}
            className="display chalk-glow mt-2 text-balance text-3xl leading-tight text-[#f4f2e6] sm:text-[2.7rem]"
          >
            {title}
          </h2>
          {intro ? (
            <p className="mt-4 text-pretty leading-relaxed text-muted">{intro}</p>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  );
}

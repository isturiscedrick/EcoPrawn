import type { ReactNode } from "react";

interface PageHeroProps {
  kicker: string;
  title: ReactNode;
  lead: string;
  actions?: ReactNode;
  visual?: ReactNode;
}

const GRID_STYLE = {
  backgroundImage:
    "radial-gradient(ellipse at 22% 58%, color-mix(in srgb, var(--ep-accent) 12%, transparent), transparent 42%), radial-gradient(ellipse at 78% 24%, color-mix(in srgb, var(--ep-secondary-accent) 10%, transparent), transparent 46%), linear-gradient(120deg, transparent 25%, color-mix(in srgb, var(--ep-accent) 3.5%, transparent) 50%, transparent 75%)",
  backgroundSize: "auto, auto, 100% 100%",
  WebkitMaskImage: "radial-gradient(ellipse at 50% 48%, black 24%, transparent 82%)",
  maskImage: "radial-gradient(ellipse at 50% 48%, black 24%, transparent 82%)",
} as const;

/** Landing-style hero shared by the About and Contact pages. */
export function PageHero({ kicker, title, lead, actions, visual }: PageHeroProps) {
  return (
    <section data-page-hero="" className="ep-editorial-page-hero relative isolate overflow-hidden text-[var(--ep-text)]">
      <div
        aria-hidden="true"
        className="ep-public-hero-grid pointer-events-none absolute inset-x-0 -top-[10%] -z-10 h-[120%] opacity-[0.16]"
        style={GRID_STYLE}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 ep-hero-atmosphere" />

<<<<<<< HEAD
      <div className="ep-public-page-hero-inner relative z-10 mx-auto grid w-full">
        <div data-page-hero-copy="">
          <p data-page-kicker="">
            <span aria-hidden="true" className="ep-pulse-dot h-2 w-2 rounded-full bg-[var(--ep-accent)]" />
            {kicker}
          </p>
          <h1 data-page-hero-headline="" className="ep-font-display">
            {title}
          </h1>
          <p data-page-lead="">{lead}</p>
          {actions && <div data-page-hero-actions="">{actions}</div>}
        </div>
        {visual && (
          <div data-page-hero-visual="" aria-hidden="true">
            {visual}
          </div>
        )}
=======
      <div className="ep-editorial-page-hero-inner relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-start px-4 pb-10 pt-24 text-left sm:px-8 sm:pb-16 sm:pt-28 lg:pb-20 lg:pt-32">
        <p
          data-page-kicker=""
          className="mb-4 inline-flex max-w-full flex-wrap items-center justify-start gap-2 rounded-full border border-[var(--ep-line)] bg-[var(--ep-surface)] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] sm:px-4 sm:text-[11px] sm:tracking-[0.16em] text-[var(--ep-accent)] shadow-sm"
        >
          <span aria-hidden="true" className="ep-pulse-dot h-2 w-2 rounded-full bg-[var(--ep-accent)]" />
          {kicker}
        </p>

        <h1 data-page-hero-headline="" className="ep-font-display w-full max-w-[1000px] text-balance text-[clamp(2.35rem,10vw,4.75rem)] sm:text-[clamp(40px,5.2vw,76px)] font-bold leading-[1.04] tracking-[-0.05em] text-[var(--ep-text)]">
          {title}
        </h1>

        <p data-page-lead="" className="mt-4 max-w-[42rem] text-pretty text-base leading-[1.75] text-[var(--ep-text-muted)] sm:mt-6 sm:text-lg">
          {lead}
        </p>
>>>>>>> 71cc17f2fea078420f46e7f53ee3b633ae0e9eda
      </div>
    </section>
  );
}
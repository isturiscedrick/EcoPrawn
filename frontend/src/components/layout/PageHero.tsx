import type { ReactNode } from "react";

interface PageHeroProps {
  kicker?: string;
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

      <div className="ep-public-page-hero-inner relative z-10 mx-auto grid w-full">
        <div data-page-hero-copy="">
          {kicker && (
            <p data-page-kicker="">
              <span aria-hidden="true" className="ep-pulse-dot h-2 w-2 rounded-full bg-[var(--ep-accent)]" />
              {kicker}
            </p>
          )}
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
      </div>
    </section>
  );
}

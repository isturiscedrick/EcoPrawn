import "@/styles/marketing.css";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { PublicSectionHeading } from "@/components/layout/PublicSectionHeading";
import { Icon, IconChip, type IconName } from "@/components/ui/Icon";
import { objectives, features } from "@/content/site";

const SECTION_PAD = "px-4 py-16 sm:px-8 sm:py-20 lg:py-24";
const SECTION_HEADER_MARGIN = "mb-10 sm:mb-14";

// Same eyebrow / heading scale as the landing sections.
const eyebrow = "mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em]";
const heading =
  "ep-font-display text-[clamp(28px,3.6vw,42px)] font-semibold leading-[1.12] tracking-tight";
const OBJECTIVE_ICONS: Record<string, IconName> = {
  "01": "droplet",
  "02": "camera",
  "03": "utensils",
};
const FEATURE_ICONS: Record<string, IconName> = {
  "01": "gauge",
  "02": "eye",
  "03": "utensils",
};

export function AboutPage() {
  return (
    <div className="ep-landing ep-about-page">
      <a
        href="#main"
        className="sr-only z-[120] rounded-lg bg-[var(--ep-accent)] px-4 py-2 text-sm font-semibold text-[var(--ep-on-accent)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        <PageHero
          title={
            <>
              <span>One platform.</span>
              <br className="hidden sm:block" />
              <span data-page-hero-accent="">Three systems.</span>
            </>
          }
          lead="AIoT tools for indoor white shrimp farming."
          actions={
            <>
              <a href="#systems">
                Explore systems <Icon name="arrow-right" size={16} />
              </a>
              <Link to="/contact">
                Contact the team <Icon name="arrow-up-right" size={16} />
              </Link>
            </>
          }
        />

        {/* =========================================================
            OBJECTIVES
        ========================================================= */}
        <section id="objectives" className={`w-full box-border scroll-mt-[140px] md:scroll-mt-[150px] ${SECTION_PAD}`}>
          <div className="ep-about-content-frame mx-auto w-full max-w-[1200px]">
            <PublicSectionHeading
              eyebrow="Why Ecoprawn"
              title="A connected view of everyday shrimp farming."
              description="Water monitoring, camera assessment, and precision feeding in one workspace."
              className="mb-8 max-w-[48rem] sm:mb-10"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {objectives.map((objective) => (
                <div key={objective.num} className="h-full">
                  <article className="ep-public-card group h-full rounded-2xl border border-[var(--ep-line)] bg-[var(--ep-surface)] p-6 shadow-[0_12px_28px_-24px_rgba(15,23,42,0.16)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--ep-accent)] hover:shadow-[0_18px_32px_-24px_rgba(15,23,42,0.22)]">
                    <IconChip
                      name={OBJECTIVE_ICONS[objective.num] ?? "layers"}
                      tone="brand"
                      size={20}
                      className="mb-5"
                    />

                    <h3 className="ep-font-display mb-2 text-xl font-semibold leading-tight transition-colors duration-200 group-hover:text-[var(--ep-accent)]">
                      {objective.title}
                    </h3>

                    <p className="text-base leading-relaxed text-[var(--ep-text-muted)]">
                      {objective.body}
                    </p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            SYSTEMS: deep-water band, same tokens as the landing readings band
        ========================================================= */}
        <section
          id="systems"
          className={`relative isolate box-border w-full max-w-none mx-0 scroll-mt-[140px] overflow-hidden bg-[var(--ep-deep)] text-[var(--ep-on-deep)] ${SECTION_PAD}`}
          style={{
            backgroundColor: "var(--ep-deep)",
            backgroundImage:
              "radial-gradient(ellipse at 12% 8%, rgba(69,197,179,.14), transparent 42%), radial-gradient(ellipse at 88% 76%, rgba(0,0,0,.28), transparent 48%)",
            backgroundRepeat: "no-repeat",
            backgroundSize: "100% 100%",
            backgroundPosition: "center",
          }}
        >
          <div className="ep-about-content-frame mx-auto w-full max-w-[1200px]">
            <div>
              <div className={`max-w-[700px] ${SECTION_HEADER_MARGIN}`}>
                <div className={`${eyebrow} text-[var(--ep-on-deep-muted)]`}>
                  <span aria-hidden="true" className="h-2 w-2 bg-[var(--ep-zone)]" />
                  What&apos;s running
                </div>

                <h2 className={heading}>
                  Three systems,
                  <br className="hidden sm:block" />
                  one production cycle.
                </h2>

                <p className="mt-3 max-w-[36rem] text-lg leading-relaxed text-[var(--ep-on-deep-muted)]">
                  Monitor conditions, assess growth, and manage feeding.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, i) => (
                <div key={feature.index} className="h-full">
                  <article className="ep-public-card group h-full rounded-2xl border border-white/20 bg-white/[0.06] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--ep-marker)] hover:bg-white/[0.09]">
                    <div className="mb-5 flex items-center gap-4">
                      <span
                        aria-hidden="true"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/35 text-[var(--ep-marker)]"
                      >
                        <Icon name={FEATURE_ICONS[feature.index] ?? "layers"} size={19} />
                      </span>
                      <div className="min-w-0">
                        <div className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ep-on-deep-muted)]">
                          System {String(i + 1).padStart(2, "0")}
                        </div>
                        <h3 className="ep-font-display text-xl font-semibold leading-tight transition-colors duration-200 group-hover:text-[var(--ep-marker)] sm:text-2xl">
                          {feature.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex min-w-0 flex-col gap-3 border-t border-white/15 pt-5">
                      {feature.points.map((point) => (
                        <div key={point.bold} className="flex min-w-0 gap-3">
                          <span aria-hidden="true" className="shrink-0 text-[var(--ep-marker)]">
                            ›
                          </span>
                          <span className="min-w-0 break-words text-sm leading-relaxed text-[var(--ep-on-deep-muted)] sm:text-base">
                            <b className="font-semibold text-[var(--ep-on-deep)]">{point.bold}</b>{" "}
                            {point.body}
                          </span>
                        </div>
                      ))}
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <SiteFooter />
    </div>
  );
}

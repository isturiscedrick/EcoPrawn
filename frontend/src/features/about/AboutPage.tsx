import "@/styles/marketing.css";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { PublicSectionHeading } from "@/components/layout/PublicSectionHeading";
import { Icon, IconChip, type IconName } from "@/components/ui/Icon";
import { SectionNav } from "./SectionNav";
import { AquacultureIllustration } from "@/components/illustrations/AquacultureIllustration";
import { objectives, features, inScope, outOfScope } from "@/content/site";

const SECTION_PAD = "px-4 py-16 sm:px-8 sm:py-20 lg:py-24";
const SECTION_HEADER_MARGIN = "mb-10 sm:mb-14";

// Same eyebrow / heading scale as the landing sections.
const eyebrow = "mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em]";
const heading =
  "ep-font-display text-[clamp(28px,3.6vw,42px)] font-semibold leading-[1.12] tracking-tight";
const lead = "mt-3 max-w-[36rem] text-lg leading-relaxed text-[var(--ep-text-muted)]";

const OBJECTIVE_ICONS: Record<string, IconName> = {
  "01": "cpu",
  "02": "droplet",
  "03": "utensils",
  "04": "camera",
  "05": "layers",
};
const FEATURE_ICONS: Record<string, IconName> = {
  "01": "wrench",
  "02": "gauge",
  "03": "eye",
  "04": "repeat",
  "05": "leaf",
};

export function AboutPage() {
  return (
    <div className="ep-landing ep-about-page flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only z-[120] rounded-lg bg-[var(--ep-accent)] px-4 py-2 text-sm font-semibold text-[var(--ep-on-accent)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader />

      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <PageHero
          title={
            <>
              <span>One platform.</span>
              <br className="hidden sm:block" />
              <span data-page-hero-accent="">Five systems.</span>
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
          visual={
            <div className="ep-about-orbit-visual">
              <span className="ep-about-orbit ep-about-orbit-a" />
              <span className="ep-about-orbit ep-about-orbit-b" />
              <span className="ep-about-orbit ep-about-orbit-c" />
              <span className="ep-about-orbit-node ep-about-orbit-node-one" />
              <span className="ep-about-orbit-node ep-about-orbit-node-two" />
              <span className="ep-about-orbit-node ep-about-orbit-node-three" />
              <span className="ep-about-orbit-core">
                <Icon name="droplet" size={42} strokeWidth={1.6} />
                <Icon name="waves" size={34} strokeWidth={1.7} />
              </span>
            </div>
          }
        />

        <SectionNav />

        {/* =========================================================
            OBJECTIVES
        ========================================================= */}
        <section id="objectives" className={`w-full box-border scroll-mt-[140px] md:scroll-mt-[150px] ${SECTION_PAD}`}>
          <div className="ep-about-content-frame mx-auto w-full max-w-[1200px]">
            <PublicSectionHeading
              eyebrow="Why EcoPrawn"
              title="A connected view of everyday shrimp farming."
              description="Water sensors, camera estimates, feeding controls, and contained water routing in one system."
              className="mb-8 max-w-[48rem] sm:mb-10"
            />
            <div>
              <div className="ep-public-card ep-about-objective mb-6 rounded-3xl border border-l-4 border-[var(--ep-line)] border-l-[var(--ep-accent)] bg-[var(--ep-surface)] px-6 py-8 shadow-[0_16px_30px_-28px_rgba(15,23,42,0.18)] sm:px-10 sm:py-10">
                <div className="mb-3 text-sm font-semibold text-[var(--ep-text-muted)]">
                  General objective
                </div>

                <p className="ep-font-display max-w-[52rem] text-xl font-medium leading-relaxed sm:text-2xl">
                  AIoT monitoring and feeding tools for indoor white shrimp farms.
                </p>
              </div>
            </div>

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
                  Five modules,
                  <br className="hidden sm:block" />
                  one production cycle.
                </h2>

                <p className="mt-3 max-w-[36rem] text-lg leading-relaxed text-[var(--ep-on-deep-muted)]">
                  Five parts of one farm workflow.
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
                          System module {String(i + 1).padStart(2, "0")}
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

        <section className="ep-about-journey px-4 py-14 sm:px-8 sm:py-20" aria-labelledby="ep-about-journey-title">
          <div className="mx-auto w-full max-w-[1200px]">
            <div>
              <div className="mb-10 max-w-[42rem]">
                <div className={`${eyebrow} text-[var(--ep-text-muted)]`}>
                  <span aria-hidden="true" className="h-2 w-2 bg-[var(--ep-accent)]" />
                  Operational flow
                </div>
                <h2 id="ep-about-journey-title" className={heading}>How the modules work together.</h2>
                <p className={lead}>Monitor, assess, respond, and route.</p>
              </div>
            </div>
            <AquacultureIllustration variant="about" className="ep-about-workflow-illustration" />
            <ol className="ep-about-journey-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { step: "01", title: "Monitor", body: "Track five water parameters against thresholds.", icon: "activity" as const },
                { step: "02", title: "Assess", body: "Review qualified camera estimates; biomass needs an approved count.", icon: "eye" as const },
                { step: "03", title: "Respond", body: "Low measured DO can trigger backup aeration; forecasts advise only.", icon: "sliders-horizontal" as const },
                { step: "04", title: "Route", body: "Send exchange water to holding or irrigation. Wetland trials are deferred.", icon: "leaf" as const },
              ].map((item) => (
                <li key={item.step} className="ep-public-card ep-about-journey-card rounded-2xl border border-[var(--ep-line)] bg-[var(--ep-surface)] p-5 sm:p-6">
                  <div className="mb-8 flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[.16em] text-[var(--ep-accent)]">{item.step}</span>
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--ep-tint)] text-[var(--ep-accent)]"><Icon name={item.icon} size={21} /></span>
                  </div>
                  <h3 className="ep-font-display text-xl font-semibold text-[var(--ep-text)]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ep-text-muted)]">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`w-full box-border ${SECTION_PAD}`} aria-labelledby="ep-about-feasibility-title">
          <div className="ep-about-content-frame mx-auto w-full max-w-[1200px]">
            <PublicSectionHeading
              eyebrow="Feasibility snapshot"
              title="Planning figures, with assumptions in view."
              description="Feasibility-study projections, not measured farm results."
              className="mb-8 max-w-[48rem] sm:mb-10"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  label: "Initial setup",
                  value: "₱27,550–₱34,650",
                  detail: "Includes ₱500 deployment. Aerator, enclosures, wiring, and SMS are not priced.",
                },
                {
                  label: "Annual pond operating cost",
                  value: "₱17,436",
                  detail: "One localized 20 m² pond · three cycles per year.",
                },
                {
                  label: "Single-pond scenario",
                  value: "₱13,284–₱20,964 / year",
                  detail: "Projected net · 20 m² · 3 cycles · 80% survival · 32 kg/cycle · ₱320–₱400/kg.",
                },
                {
                  label: "Five-pond scenario",
                  value: "₱66,420–₱104,820 / year",
                  detail: "Projected net across five 20 m² ponds, one controller. Payback estimate: 1–1.5 cycles.",
                },
              ].map((item) => (
                <article key={item.label} className="ep-public-card rounded-2xl border border-[var(--ep-line)] bg-[var(--ep-surface)] p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ep-text-muted)]">{item.label}</p>
                  <p className="mt-3 break-words text-xl font-semibold leading-tight text-[var(--ep-accent)]">{item.value}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ep-text-muted)]">{item.detail}</p>
                </article>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[var(--ep-text-muted)]">
              Estimates depend on these assumptions; EcoPrawn production results have not been measured.
            </p>
          </div>
        </section>

        {/* =========================================================
            SCOPE / LIMITATIONS
        ========================================================= */}
        <section id="scope" className={`w-full box-border scroll-mt-[140px] md:scroll-mt-[150px] ${SECTION_PAD}`}>
          <div className="ep-about-content-frame mx-auto w-full max-w-[1200px]">
            <div>
              <div className={`max-w-[700px] ${SECTION_HEADER_MARGIN}`}>
                <div className={`${eyebrow} text-[var(--ep-text-muted)]`}>
                  <span aria-hidden="true" className="h-2 w-2 bg-[var(--ep-accent)]" />
                  Boundaries
                </div>

                <h2 className={heading}>Scope and limitations.</h2>

                <p className={lead}>
                  Stated plainly, so expectations line up with what the system
                  actually does.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {/* In scope: solid outline */}
              <div className="h-full">
                <article className="ep-public-card h-full rounded-2xl border-2 border-[var(--ep-primary)] bg-[var(--ep-surface)] p-6 sm:p-8">
                  <div className="mb-6 flex items-center justify-between gap-3">
                    <h3 className="ep-font-display flex items-center gap-3 text-2xl font-semibold">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ep-accent)] text-[var(--ep-on-status)]">
                        <Icon name="check" size={18} strokeWidth={2.5} />
                      </span>
                      In scope
                    </h3>

                    <span className="rounded-full border-2 border-[var(--ep-accent)] px-3 py-1 text-sm font-semibold text-[var(--ep-accent)]">
                      Included
                    </span>
                  </div>

                  <div>
                    {inScope.map((item, index) => (
                      <div
                        key={item.title}
                        className={`py-4 ${index !== 0 ? "border-t border-[var(--ep-line)]" : "pt-0"}`}
                      >
                        <div className="flex gap-3">
                          <span className="mt-0.5 text-sm font-semibold tabular-nums text-[var(--ep-accent)]">
                            0{index + 1}
                          </span>

                          <div>
                            <b className="mb-1 block text-base font-semibold">{item.title}</b>
                            <span className="text-base leading-relaxed text-[var(--ep-text-muted)]">
                              {item.body}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              </div>

              {/* Out of scope: dashed outline, a second signal beyond colour */}
              <div className="h-full">
                <article className="ep-public-card ep-about-outscope h-full rounded-2xl border border-dashed border-[var(--ep-line)] bg-[var(--ep-surface)] p-6 shadow-[0_12px_28px_-24px_rgba(15,23,42,0.16)] sm:p-8">
                  <div className="mb-6 flex items-center justify-between gap-3">
                    <h3 className="ep-font-display flex items-center gap-3 text-2xl font-semibold">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--ep-accent)] text-[var(--ep-on-status)]">
                        <Icon name="x" size={18} strokeWidth={2.5} />
                      </span>
                      Out of scope
                    </h3>

                    <span className="rounded-full border-2 border-[var(--ep-accent)] px-3 py-1 text-sm font-semibold text-[var(--ep-accent)]">
                      Excluded
                    </span>
                  </div>

                  <div>
                    {outOfScope.map((item, index) => (
                      <div
                        key={item.title}
                        className={`py-4 ${index !== 0 ? "border-t border-[var(--ep-line)]" : "pt-0"}`}
                      >
                        <div className="flex gap-3">
                          <span className="mt-0.5 text-sm font-semibold tabular-nums text-[var(--ep-accent)]">
                            0{index + 1}
                          </span>

                          <div>
                            <b className="mb-1 block text-base font-semibold">{item.title}</b>
                            <span className="text-base leading-relaxed text-[var(--ep-text-muted)]">
                              {item.body}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

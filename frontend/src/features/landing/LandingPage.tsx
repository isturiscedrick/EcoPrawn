import "@/styles/marketing.css";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BookDemoLink } from "@/components/layout/BookDemoLink";
import { PublicSectionHeading } from "@/components/layout/PublicSectionHeading";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/ui/Icon";
import { heroReadoutUnits } from "@/config/sensors";
import { heroReadouts } from "@/content/landing-preview";
import { pct, targetRangeFor, ZONES } from "./landing-preview-utils";
import { platformCapabilities } from "./landing-content";

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ep-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ep-bg)]";

const eyebrow =
  "mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em]";

export function LandingPage() {
  return (
    <div className="ep-landing ep-business-landing">
      <a
        href="#main"
        className={`sr-only z-[120] rounded-lg bg-[var(--ep-accent)] px-4 py-2 text-sm font-semibold text-[var(--ep-on-accent)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 ${focusRing}`}
      >
        Skip to content
      </a>
      <SiteHeader />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        {/* HERO — left-aligned story with open space for the product section below */}
        <section id="top" className="ep-hero ep-aquaculture-hero ep-cloudnexus-hero ep-reference-hero ep-editorial-hero relative isolate overflow-hidden" aria-label="Ecoprawn smart aquaculture introduction">
          <div aria-hidden="true" className="ep-cloudnexus-orb ep-cloudnexus-orb-one" />
          <div aria-hidden="true" className="ep-cloudnexus-orb ep-cloudnexus-orb-two" />
          <div className="ep-cloudnexus-hero-inner mx-auto w-full px-5 pb-10 pt-14 sm:px-8 sm:pb-14 sm:pt-16 lg:px-10 lg:pt-20">
            <div data-hero="text" className="ep-editorial-hero-copy mx-auto flex max-w-[1180px] flex-col items-start text-left">
              <h1 data-hero="headline" className="ep-font-display ep-cloudnexus-headline max-w-[900px] text-[clamp(38px,5.5vw,76px)] font-semibold leading-[1.02] tracking-[-0.065em]">
                Shrimp farming,
                <span className="block ep-cloudnexus-highlight">always in range.</span>
              </h1>
              <p data-hero="lead" className="mt-5 max-w-[610px] text-sm leading-[1.8] text-[var(--ep-text-muted)] sm:mt-6 sm:text-base">
                AIoT monitoring, camera-assisted growth estimates, and precision feeding for indoor white shrimp farms.
              </p>
              <div data-hero="cta" className="mt-7 flex w-full flex-col items-start justify-start gap-3 sm:w-auto sm:flex-row">
                <BookDemoLink className={`ep-book-demo-link-hero w-full sm:w-auto ${focusRing}`} />
                <a href="#platform-signals" className={`ep-hero-explore-platform inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 sm:w-auto ${focusRing}`}>
                  Explore the platform <Icon name="arrow-right" size={15} />
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* CONTENT GUIDE: direct paths into the main product story */}
        <nav id="platform-signals" aria-label="Explore Ecoprawn" className="ep-platform-ribbon border-y border-[var(--ep-line)] bg-[var(--ep-surface)] px-5 py-4 sm:px-8">
          <div className="mx-auto grid max-w-[1180px] grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-0">
            {[
              { number: "01", label: "Water quality", detail: "Read farm signals", href: "#readings" },
              { number: "02", label: "Farm tools", detail: "Explore three pillars", href: "#capabilities" },
              { number: "03", label: "Questions", detail: "Quick answers", href: "#faq" },
            ].map((item, index) => (
              <a key={item.number} href={item.href} className="ep-platform-ribbon-item group flex items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-[var(--ep-tint)] sm:px-4">
                <span className="ep-platform-ribbon-number">{item.number}</span>
                <span className="min-w-0">
                  <strong className="block text-sm font-semibold text-[var(--ep-text)] group-hover:text-[var(--ep-accent)]">{item.label}</strong>
                  <span className="mt-0.5 block text-xs text-[var(--ep-text-muted)]">{item.detail}</span>
                </span>
                {index !== 2 && <span aria-hidden="true" className="ep-platform-ribbon-divider hidden sm:block" />}
              </a>
            ))}
          </div>
        </nav>
        {/* WATER QUALITY */}
        <section
          id="readings"
          aria-labelledby="readings-title"
          className="ep-readings-section relative isolate overflow-hidden"
        >
          <div
            aria-hidden="true"
            data-readings-bg=""
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 12% 8%, rgba(69,197,179,.10), transparent 42%), radial-gradient(ellipse at 88% 76%, rgba(0,0,0,.28), transparent 48%)",
            }}
          />

          <div className="mx-auto w-full max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-24">
            <PublicSectionHeading
              eyebrow="Farm visibility"
              title="Monitor. Respond. Plan ahead."
              description="Track five water parameters against configured thresholds and review their history."
              className="ep-readings-intro max-w-[40rem]"
              eyebrowClassName="ep-readings-kicker"
              titleClassName="ep-readings-title"
              descriptionClassName="ep-readings-description"
              id="readings-title"
            />

            <dl className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {heroReadouts.map((r) => {
                const zone = ZONES[r.label];
                const value = parseFloat(r.value);
                const zoneLeft = zone ? pct(zone.lo, zone.min, zone.max) : 0;
                const zoneWidth = zone
                  ? pct(zone.hi, zone.min, zone.max) - zoneLeft
                  : 0;
                const markerLeft = zone ? pct(value, zone.min, zone.max) : 0;
                const inRange = zone
                  ? value >= zone.lo && value <= zone.hi
                  : true;
                const range = targetRangeFor(r.label);
                return (
                  <div
                    key={r.label}
                    data-reading=""
                    data-hover-lift=""
                    className="ep-public-card ep-reading-card h-full rounded-2xl border p-5 transition-colors duration-200"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <dt className="text-base font-semibold">{r.label}</dt>
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/40 px-2 py-0.5 text-xs font-semibold">
                        {inRange ? (
                          <Icon name="check" size={12} strokeWidth={2.5} />
                        ) : (
                          <span aria-hidden="true">!</span>
                        )}
                        {inRange ? "In range" : "Out of range"}
                      </span>
                    </div>

                    <dd className="mt-3 text-4xl font-semibold tabular-nums">
                      <span data-countto={r.value}>{r.value}</span>
                      <span className="ml-1 text-base font-medium text-[var(--ep-on-deep-muted)]">
                        {heroReadoutUnits[r.label]}
                      </span>
                    </dd>

                    <div
                      aria-hidden="true"
                      className="relative mx-2 mt-6 h-2 rounded-full bg-white/25"
                    >
                      <div
                        data-zone=""
                        className="absolute inset-y-0 rounded-full bg-[var(--ep-zone)]"
                        style={{ left: `${zoneLeft}%`, width: `${zoneWidth}%` }}
                      />
                      <div
                        data-marker=""
                        className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2"
                        style={{ left: `${markerLeft}%` }}
                      >
                        <span
                          data-ping=""
                          className="absolute inset-0 rounded-full border-2 border-[var(--ep-marker)] opacity-0"
                        />
                        <span className="absolute inset-0 rounded-full border-2 border-white bg-[var(--ep-marker)]" />
                      </div>
                    </div>

                    {zone && (
                      <div
                        aria-hidden="true"
                        className="mt-2.5 flex justify-between text-xs tabular-nums text-[var(--ep-on-deep-muted)]"
                      >
                        <span>{zone.min}</span>
                        <span>{zone.max}</span>
                      </div>
                    )}

                    {range && (
                      <p className="mt-2 text-sm text-[var(--ep-on-deep-muted)]">
                        Target {range}
                      </p>
                    )}
                  </div>
                );
              })}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 text-sm text-[var(--ep-on-deep-muted)]">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-2 w-8 rounded-full bg-[var(--ep-zone)]" />
                Target zone
              </span>
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-3.5 w-3.5 rounded-full border-2 border-white bg-[var(--ep-marker)]" />
                Current reading
              </span>
            </div>
          </div>
        </section>

        {/* BUSINESS CAPABILITIES */}
        <section
          id="capabilities"
          aria-labelledby="capabilities-title"
          className="ep-business-capabilities bg-[var(--ep-bg)] px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <div data-reveal="" className="mb-12 grid gap-5 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
              <div>
                <div className={`${eyebrow} text-[var(--ep-text-muted)]`}>
                  <span aria-hidden="true" className="h-2 w-2 bg-[var(--ep-accent)]" />
                  THREE PILLARS. ONE CONNECTED FARM.
                </div>
                <h2 id="capabilities-title" className="ep-font-display max-w-[560px] text-[clamp(30px,4vw,48px)] font-semibold leading-[1.08] tracking-tight">
                  Three tools for a clearer view.
                </h2>
              </div>
              <p className="max-w-[560px] text-base leading-relaxed text-[var(--ep-text-muted)] lg:justify-self-end lg:text-lg">
                Monitor water, assess growth, and plan feeding in one workspace.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {platformCapabilities.map((capability) => (
                <article
                  key={capability.title}
                  data-business-card=""
                  className="ep-public-card flex min-h-[290px] flex-col rounded-2xl border border-[var(--ep-line)] bg-[var(--ep-surface)] p-6"
                >
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--ep-tint)] text-[var(--ep-secondary)]">
                    <Icon name={capability.icon} size={23} />
                  </span>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[.14em] text-[var(--ep-accent)]">
                    {capability.category}
                  </p>
                  <h3 className="ep-font-display mb-3 text-xl font-semibold text-[var(--ep-text)]">
                    {capability.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ep-text-muted)]">
                    {capability.description}
                  </p>
                  <div data-capability-detail="" className="mt-auto flex items-center gap-3 border-t border-[var(--ep-line)] pt-4">
                    <span className="text-xs font-semibold text-[var(--ep-text)]">
                      {capability.detail}
                    </span>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--ep-line)] bg-[var(--ep-tint)] px-5 py-5 sm:px-7">
              <div>
                <p className="font-semibold text-[var(--ep-text)]">Controlled water exchange</p>
                <p className="mt-1 text-sm text-[var(--ep-text-muted)]">Route collected water to holding or irrigation; wetland trials are deferred.</p>
              </div>
              <Link to="/about" className={`inline-flex min-h-10 items-center gap-2 rounded-lg border border-[var(--ep-line)] bg-[var(--ep-surface)] px-4 py-2 text-sm font-semibold text-[var(--ep-text)] hover:border-[var(--ep-accent)] hover:text-[var(--ep-accent)] ${focusRing}`}>
                View platform details <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          </div>
        </section>

        <section id="faq" aria-labelledby="faq-title" className="ep-reference-faq bg-[var(--ep-tint)] px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto grid w-full max-w-[1180px] gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-[var(--ep-accent)]">Questions, answered</p>
              <h2 id="faq-title" className="ep-font-display max-w-[12ch] text-[clamp(30px,3.6vw,44px)] font-semibold leading-[1.08] tracking-tight">Good questions.<br />Clear answers.</h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ep-text-muted)]">A few things to know before you get started.</p>
              <Link to="/contact" className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--ep-accent)] ${focusRing}`}>Talk to our team <Icon name="arrow-right" size={15} /></Link>
            </div>
            <div className="divide-y divide-[var(--ep-line)] border-y border-[var(--ep-line)]">
              {[
                ["Which water parameters are monitored?", "Dissolved oxygen, pH, temperature, salinity, and water level are checked against configured thresholds."],
                ["How does camera assessment work?", "A camera estimates size and weight from qualified captures on a scale-marked tray. Biomass requires an approved stock count."],
                ["What controls feeding and aeration?", "Feeding uses approved schedules, daily caps, and a manual pause. Low measured oxygen can trigger backup aeration; forecasts are advisory."],
                ["Where does exchange water go?", "It is routed to holding or irrigation. Wetland and mangrove trials are deferred, and discharge safety must be tested."],
                ["Is the dashboard showing real farm data?", "No. The public dashboard uses illustrative example data."],
              ].map(([question, answer]) => (
                <details key={question} className="ep-reference-faq-item group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-sm font-semibold text-[var(--ep-text)] marker:hidden">
                    {question}
                    <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[var(--ep-line)] text-[var(--ep-accent)] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-[52rem] pb-5 pr-12 text-sm leading-relaxed text-[var(--ep-text-muted)]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div className="ep-reference-final-cta">
          <CtaBand secondaryHref="/about" secondaryLabel="See how it works" />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

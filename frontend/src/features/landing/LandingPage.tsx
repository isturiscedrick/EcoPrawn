import "@/styles/marketing.css";
import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CtaBand } from "@/components/CtaBand";
import { Icon, type IconName } from "@/components/ui/Icon";
import { heroReadoutUnits } from "@/config/sensors";
import { heroReadouts } from "@/content/landing-preview";
import { DashboardShowcasePreview } from "./DashboardShowcasePreview";
import { pct, targetRangeFor, ZONES } from "./landing-preview-utils";
import { platformCapabilities, STEPS } from "./landing-content";

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ep-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ep-bg)]";

const eyebrow =
  "mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em]";

<<<<<<< HEAD
const platformCapabilities: {
  icon: IconName;
  category: string;
  title: string;
  description: string;
  detail: string;
}[] = [
  {
    icon: "waves",
    category: "01 / Monitor",
    title: "Your water, in clear view.",
    description: "See the readings that matter and spot changes before they become problems.",
    detail: "Live water quality · Tank status",
  },
  {
    icon: "camera",
    category: "02 / Understand",
    title: "Look closer, without missing.",
    description: "Keep growth scans, biomass estimates, and tank trends together in one place.",
    detail: "Growth records · Farm trends",
  },
  {
    icon: "utensils",
    category: "03 / Plan",
    title: "The right amount, right time.",
    description: "Plan feeding around each tank and keep daily operations moving smoothly.",
    detail: "Feeding schedules · Feed use",
  },
];





=======
>>>>>>> 71cc17f2fea078420f46e7f53ee3b633ae0e9eda
export function LandingPage() {
  const processDetailsRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const compactViewport = window.matchMedia("(max-width: 639px)");
    const syncProcessDetails = () => {
      processDetailsRef.current?.querySelectorAll("details").forEach((item) => {
        if (compactViewport.matches) item.removeAttribute("open");
        else item.setAttribute("open", "");
      });
    };

    syncProcessDetails();
    compactViewport.addEventListener("change", syncProcessDetails);
    return () => compactViewport.removeEventListener("change", syncProcessDetails);
  }, []);

  return (
    <div className="ep-landing ep-business-landing flex min-h-screen flex-col">
      <a
        href="#main"
        className={`sr-only z-[120] rounded-lg bg-[var(--ep-accent)] px-4 py-2 text-sm font-semibold text-[var(--ep-on-accent)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 ${focusRing}`}
      >
        Skip to content
      </a>
      <SiteHeader />

      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
<<<<<<< HEAD
        {/* HERO */}
        <section id="top" className="ep-hero ep-aquaculture-hero ep-cloudnexus-hero ep-reference-hero relative isolate overflow-hidden" aria-label="EcoPrawn smart aquaculture introduction">
          <div aria-hidden="true" className="ep-cloudnexus-orb ep-cloudnexus-orb-one" />
          <div aria-hidden="true" className="ep-cloudnexus-orb ep-cloudnexus-orb-two" />
          <div className="ep-cloudnexus-hero-inner ep-reference-hero-inner mx-auto w-full px-5 pb-10 pt-14 sm:px-8 sm:pb-14 sm:pt-16 lg:px-10 lg:pt-20">
            <div data-hero="text" className="mx-auto flex max-w-[900px] flex-col items-center text-center">
=======
        {/* HERO — centered product-first composition inspired by CloudNexus */}
        <section id="top" className="ep-hero ep-aquaculture-hero ep-cloudnexus-hero ep-editorial-hero relative isolate overflow-hidden" aria-label="EcoPrawn smart aquaculture introduction">
          <div aria-hidden="true" className="ep-cloudnexus-orb ep-cloudnexus-orb-one" />
          <div aria-hidden="true" className="ep-cloudnexus-orb ep-cloudnexus-orb-two" />
          <div className="ep-cloudnexus-hero-inner mx-auto w-full px-5 pb-10 pt-14 sm:px-8 sm:pb-14 sm:pt-16 lg:px-10 lg:pt-20">
            <div data-hero="text" className="ep-editorial-hero-copy mx-auto flex max-w-[1180px] flex-col items-start text-left">
>>>>>>> 71cc17f2fea078420f46e7f53ee3b633ae0e9eda
              <p className="ep-cloudnexus-eyebrow mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[10px] font-bold uppercase tracking-[.16em] sm:text-[11px]">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--ep-accent)] shadow-[0_0_0_4px_color-mix(in_srgb,var(--ep-accent)_12%,transparent)]" />
                Smart shrimp farming
              </p>
              <h1 data-hero="headline" className="ep-font-display ep-cloudnexus-headline max-w-[900px] text-[clamp(38px,5.5vw,76px)] font-semibold leading-[1.02] tracking-[-0.065em]">
<<<<<<< HEAD
                Shrimp farming
                <span className="block ep-cloudnexus-highlight">always in range.</span>
              </h1>
              <p data-hero="lead" className="mx-auto mt-5 max-w-[660px] text-sm leading-[1.8] text-[var(--ep-text-muted)] sm:mt-6 sm:text-base">
                Monitor water quality, feeding, and shrimp growth in one clear view.
              </p>
              <div data-hero="cta" className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
                <Link
                  to="/contact"
                  hash="contact-form"
                  aria-label="Book a demo"
                  title="Book a demo"
                  data-book-demo-entry=""
                  className={`ep-hero-book-demo inline-flex min-h-11 w-full items-center justify-between gap-0 border px-0 py-0 text-sm font-semibold transition-all duration-200 sm:w-auto ${focusRing}`}
=======
                A clearer view of
                <span className="block ep-cloudnexus-highlight">your shrimp farm.</span>
              </h1>
              <p data-hero="lead" className="mt-5 max-w-[610px] text-sm leading-[1.8] text-[var(--ep-text-muted)] sm:mt-6 sm:text-base">
                Monitor water quality, track growth, and coordinate everyday farm operations from one connected workspace.
              </p>
              <div data-hero="cta" className="mt-7 flex w-full flex-col items-start justify-start gap-3 sm:w-auto sm:flex-row">
                <AuthLink
                  mode="signin"
                  aria-label="Open EcoPrawn dashboard sign in"
                  aria-haspopup="dialog"
                  title="Open EcoPrawn dashboard sign in"
                  data-dashboard-entry=""
                  className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[var(--ep-accent)] bg-[var(--ep-accent)] px-6 py-3 text-sm font-semibold text-[var(--ep-on-accent)] shadow-[0_9px_24px_-12px_rgba(8,126,139,.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--ep-accent-hover)] hover:shadow-[0_14px_30px_-12px_rgba(8,126,139,.42)] active:translate-y-0 sm:w-auto ${focusRing}`}
>>>>>>> 71cc17f2fea078420f46e7f53ee3b633ae0e9eda
                >
                  <span className="ep-hero-book-demo-label">Book a demo</span>
                  <span aria-hidden="true" className="ep-hero-book-demo-arrow">
                    <Icon name="arrow-right" size={16} />
                  </span>
                </Link>
                <a href="#platform-signals" className={`ep-hero-explore-platform inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 sm:w-auto ${focusRing}`}>
                  Explore the platform <Icon name="arrow-right" size={15} />
                </a>
              </div>
            </div>

            <div className="ep-cloudnexus-preview-wrap ep-reference-dashboard mx-auto mt-10 w-full max-w-[1240px] sm:mt-12 lg:mt-14">
              <DashboardShowcasePreview />
              <p className="mt-3 text-center text-[10px] text-[var(--ep-text-muted)]">
                Dashboard preview · All figures and activity shown are example data
              </p>
            </div>
          </div>
        </section>

        {/* PLATFORM SIGNALS */}
        <section id="platform-signals" aria-label="Connected EcoPrawn capabilities" className="ep-platform-ribbon border-y border-[var(--ep-line)] bg-[var(--ep-surface)] px-5 py-5 sm:px-8">
          <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-0">
            {[
              { number: "01", label: "Water", detail: "Quality monitoring" },
              { number: "02", label: "Growth", detail: "Biomass and scans" },
              { number: "03", label: "Feeding", detail: "Daily farm routines" },
            ].map((item, index) => (
              <div key={item.number} className="ep-platform-ribbon-item flex items-center gap-4 px-2 py-2 sm:px-6">
                <span className="ep-platform-ribbon-number">{item.number}</span>
                <span className="min-w-0">
                  <strong className="block text-sm font-semibold text-[var(--ep-text)]">{item.label}</strong>
                  <span className="mt-0.5 block text-xs text-[var(--ep-text-muted)]">{item.detail}</span>
                </span>
                {index !== 2 && <span aria-hidden="true" className="ep-platform-ribbon-divider hidden sm:block" />}
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Monitor, respond, and plan ahead" className="ep-illustration-strip ep-reference-pillars border-b border-[var(--ep-line)] bg-[var(--ep-tint)] px-5 py-5 sm:px-8">
          <div className="mx-auto max-w-[1180px]">
            <div className="ep-reference-pillars-heading mb-6">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[.16em] text-[var(--ep-accent)]">Farm clarity, every day</p>
              <h2 className="ep-font-display text-2xl font-semibold tracking-tight text-[var(--ep-text)]">Monitor. Respond. Plan ahead.</h2>
            </div>
            <div className="ep-reference-pillar-grid grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-0">
              {[
                { icon: "waves" as const, label: "Monitor", detail: "Water conditions at a glance." },
                { icon: "bell-ring" as const, label: "Respond", detail: "Catch changes and act sooner." },
                { icon: "chart-bars-trend" as const, label: "Plan ahead", detail: "Make the next decision with confidence." },
              ].map((item) => (
                <div key={item.label} className="ep-reference-pillar flex items-center gap-3 px-2 py-2 sm:px-6">
                  <Icon name={item.icon} size={17} />
                  <span>
                    <strong className="block text-sm font-semibold text-[var(--ep-text)]">{item.label}</strong>
                    <span className="mt-0.5 block text-xs text-[var(--ep-text-muted)]">{item.detail}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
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
            <div data-reveal="" className="ep-readings-intro max-w-[40rem]">
              <div className={`${eyebrow} ep-readings-kicker`}>
                <span aria-hidden="true" className="h-2 w-2 bg-[var(--ep-zone)]" />
                FARM VISIBILITY
              </div>
              <h2
                id="readings-title"
                className="ep-readings-title ep-font-display text-[clamp(28px,3.6vw,42px)] font-semibold leading-[1.12] tracking-tight"
              >
                Monitor. Respond. Plan ahead.
              </h2>
              <p className="ep-readings-description mt-3 text-lg leading-relaxed">
                Keep the vital signs of your farm visible, so your next move is never a guess.
              </p>
            </div>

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
                    className="ep-reading-card h-full rounded-2xl border p-5 transition-colors duration-200"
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
                  ONE FARM. THREE SMART TOOLS.
                </div>
                <h2 id="capabilities-title" className="ep-font-display max-w-[560px] text-[clamp(30px,4vw,48px)] font-semibold leading-[1.08] tracking-tight">
                  Everything you need to stay in control.
                </h2>
              </div>
              <p className="max-w-[560px] text-base leading-relaxed text-[var(--ep-text-muted)] lg:justify-self-end lg:text-lg">
                Make daily farm decisions with connected monitoring, feeding, and growth tools.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {platformCapabilities.map((capability) => (
                <article
                  key={capability.title}
                  data-business-card=""
                  className="flex min-h-[290px] flex-col rounded-2xl border border-[var(--ep-line)] bg-[var(--ep-surface)] p-6"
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
                <p className="font-semibold text-[var(--ep-text)]">A more complete view of the production cycle</p>
                <p className="mt-1 text-sm text-[var(--ep-text-muted)]">Biofloc treatment and effluent routing complete the loop.</p>
              </div>
              <Link to="/about" className={`inline-flex min-h-10 items-center gap-2 rounded-lg border border-[var(--ep-line)] bg-[var(--ep-surface)] px-4 py-2 text-sm font-semibold text-[var(--ep-text)] hover:border-[var(--ep-accent)] hover:text-[var(--ep-accent)] ${focusRing}`}>
                View platform details <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          </div>
        </section>

        <section id="dashboard-preview" aria-labelledby="farm-view-title" className="ep-reference-farm-view bg-[var(--ep-bg)] px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto grid w-full max-w-[1180px] items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-[var(--ep-accent)]">A connected farm</p>
              <h2 id="farm-view-title" className="ep-font-display max-w-[15ch] text-[clamp(30px,3.6vw,44px)] font-semibold leading-[1.08] tracking-tight">
                Your farm in view. You in control.
              </h2>
              <p className="mt-4 max-w-[34rem] text-base leading-relaxed text-[var(--ep-text-muted)]">
                Move from a single tank reading to the bigger picture with a dashboard built for everyday farm work.
              </p>
              <div className="ep-reference-farm-art mt-8" aria-hidden="true">
                <svg viewBox="0 0 720 320" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="farm-glass" x1="0" y1="0" x2="1" y2="1">
                      <stop stopColor="#c5e1d7" />
                      <stop offset="1" stopColor="#477d73" />
                    </linearGradient>
                    <linearGradient id="farm-water" x1="0" y1="0" x2="0.8" y2="1">
                      <stop stopColor="#3c8580" />
                      <stop offset="1" stopColor="#123f45" />
                    </linearGradient>
                  </defs>
                  <rect width="720" height="320" fill="url(#farm-glass)" />
                  <path d="M0 0h720L438 116H248L0 34Z" fill="#d8e9df" fillOpacity=".42" />
                  <path d="M0 34 248 116m472-82L438 116M0 34h720M60 0l214 116M205 0l153 116M360 0l74 116M515 0l-38 116M660 0l-143 116" fill="none" stroke="#f1faf5" strokeOpacity=".62" strokeWidth="5" />
                  <path d="M92 0v157m158-41v68m190-68v68m185-184v196M0 75h720m-720 78h720" fill="none" stroke="#32645f" strokeOpacity=".44" strokeWidth="4" />
                  <path d="M0 180h720v140H0z" fill="url(#farm-water)" />
                  <path d="M0 204c84-17 141 17 226 0s145-16 226 0 157 12 268-3M0 250c102-14 145 13 245 0s153-14 246 0 142 12 229-2M0 291c82-11 149 11 231 0s160-11 244 0 160 8 245-2" fill="none" stroke="#afe2d9" strokeOpacity=".38" strokeWidth="4" />
                  <path d="M554 166c28-12 57-12 86 0v14h-86z" fill="#d8e8dc" fillOpacity=".74" />
                  <g stroke="#d7e9df" strokeOpacity=".55" strokeWidth="3" fill="none">
                    <path d="M570 165v-30h54v30M580 135v30m18-30v30m18-30v30M570 149h54" />
                  </g>
                  <g>
                    <ellipse cx="382" cy="145" rx="26" ry="30" fill="#713f2c" />
                    <path d="M359 145c-2-29 12-45 31-42 17 2 24 17 20 34-8-7-17-12-27-13-7 11-14 17-24 21Z" fill="#20372f" />
                    <path d="M347 179c8-18 20-26 39-26 20 0 33 11 40 30l17 57-91 4-14-65Z" fill="#146f69" />
                    <path d="m356 178-30 39-41 5 1 11 51 3 39-37m55-8 31 34 31 6-2 11-43-4-42-34" fill="none" stroke="#b87754" strokeLinecap="round" strokeWidth="14" />
                    <path d="m360 235-9 68h24l21-64m22-1 14 65h24l-4-76" fill="#253b3a" />
                    <path d="M281 230h34v37h-34z" fill="#b9ded5" fillOpacity=".72" stroke="#e6f4ee" strokeWidth="3" />
                  </g>
                </svg>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-4">
                {[
                  ["Qualified growth", "Track scans, biomass, and growth over time."],
                  ["Connected checking", "Keep sensor readings close to each tank."],
                  ["Responsible reuse", "Review treatment and discharge activity."],
                ].map(([title, detail]) => (
                  <div key={title} className="border-t border-[var(--ep-line)] pt-3">
                    <strong className="block text-xs font-semibold text-[var(--ep-text)]">{title}</strong>
                    <span className="mt-1 block text-[11px] leading-relaxed text-[var(--ep-text-muted)]">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
            <section className="ep-reference-farm-data" aria-labelledby="farm-data-title">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="ep-reference-farm-label text-[10px] font-bold uppercase tracking-[.16em]">Live overview</p>
                  <h3 id="farm-data-title" className="mt-1 text-lg font-semibold">Every tank, in view.</h3>
                </div>
                <span className="ep-reference-farm-count rounded-full px-3 py-1 text-[10px] font-semibold">6 tanks</span>
              </div>
              <table className="ep-reference-farm-table mt-4 text-xs">
                <caption className="sr-only">Example readings for four tanks</caption>
                <thead>
                  <tr>
                    <th scope="col">Tank</th>
                    <th scope="col">Oxygen</th>
                    <th scope="col">pH</th>
                    <th scope="col">Temperature</th>
                  </tr>
                </thead>
                <tbody>
                {[
                  ["Tank A1", "6.8", "7.9", "28.1°"],
                  ["Tank A2", "6.5", "7.8", "28.4°"],
                  ["Tank B1", "4.9", "7.6", "29.0°"],
                  ["Tank B2", "6.4", "8.0", "27.9°"],
                ].map(([tank, oxygen, ph, temperature], index) => (
                  <tr key={tank}>
                    <th scope="row">
                      <span className="ep-reference-tank-indicator" data-attention={index === 2 ? "true" : undefined} aria-hidden="true" />
                      {tank}
                      {index === 2 && <span className="sr-only">, needs attention</span>}
                    </th>
                    <td>{oxygen}</td>
                    <td>{ph}</td>
                    <td>{temperature}</td>
                  </tr>
                ))}
                </tbody>
              </table>
              <p className="ep-reference-farm-note mt-5 border-t border-white/10 pt-4 text-[10px]">Example data · readings are illustrative</p>
            </section>
          </div>
        </section>

        {/* PROCESS: four stages in a responsive, static grid */}
        <section
          id="process"
          aria-labelledby="process-title"
          className="bg-[var(--ep-bg)] px-5 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <div data-reveal="" className="mb-14 max-w-[40rem]">
              <div className={`${eyebrow} text-[var(--ep-text-muted)]`}>
                <span aria-hidden="true" className="h-2 w-2 bg-[var(--ep-accent)]" />
                The loop
              </div>
              <h2
                id="process-title"
                className="ep-font-display text-[clamp(28px,3.6vw,42px)] font-semibold leading-[1.12] tracking-tight"
              >
                From sensing to sustainability.
              </h2>
            </div>

            <div data-process-viewport="" className="ep-process-viewport relative lg:border-t lg:border-[var(--ep-line)]">
              <ol ref={processDetailsRef} data-process-track="" className="ep-process-track grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                {STEPS.map((s) => (
                  <li
                    key={s.step}
                    data-step=""
                    data-hover-lift=""
                    className="group relative border-t border-[var(--ep-line)] pt-4 transition-colors duration-200 hover:border-[var(--ep-accent)] lg:border-t-0 lg:pt-8"
                  >
                    <span
                      aria-hidden="true"
                      data-step-node=""
                      className="absolute -top-[5px] left-0 hidden h-2.5 w-2.5 bg-[var(--ep-accent)] lg:block"
                    />
                    <details open className="ep-process-disclosure">
                      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
                        <span className="text-xs font-semibold tabular-nums tracking-wide text-[var(--ep-text-muted)]">
                          {s.step}
                        </span>
                        <span className="ep-font-display min-w-0 flex-1 text-lg font-semibold text-[var(--ep-text)] transition-colors duration-200 group-hover:text-[var(--ep-accent)]">
                          {s.title}
                        </span>
                        <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--ep-tint)] text-[var(--ep-secondary)]">
                          <Icon name={s.icon} size={19} />
                        </span>
                        <span aria-hidden="true" className="ep-process-disclosure-indicator ml-1 text-sm text-[var(--ep-text-muted)]">+</span>
                      </summary>
                      <p className="ep-process-disclosure-body pt-2 text-sm leading-relaxed text-[var(--ep-text-muted)] sm:text-base">
                        {s.body}
                      </p>
                    </details>
                  </li>
                ))}
              </ol>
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
                ["What can EcoPrawn monitor?", "EcoPrawn brings dissolved oxygen, pH, temperature, salinity, and water level readings together with tank and farm activity."],
                ["Does EcoPrawn work with connected tanks?", "The dashboard is designed to show tank information and connected ESP32 equipment status in one place."],
                ["Can I track shrimp growth and feeding?", "Yes. Growth records, biomass estimates, and feeding operations are part of the farm workspace."],
                ["Is the dashboard showing real farm data?", "No. The public landing page uses example figures only. Sign in to view your own workspace."],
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

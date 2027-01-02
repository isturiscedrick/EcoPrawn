import "@/styles/marketing.css";
import "@/styles/marketing/landing-style.css";
import "@/styles/marketing/landing-bento.css";
import "@/styles/marketing/landing-redesign.css";
import "@/styles/marketing/page-sections.css";
import "@/styles/marketing/landing-motion.css";
import { ContactForm } from "@/features/contact/ContactForm";
import { useLandingMotion } from "./useLandingMotion";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BookDemoLink } from "@/components/layout/BookDemoLink";

const steps = [
  ["01", "Monitor", "Track five water parameters against your configured limits."],
  ["02", "Respond", "Threshold alerts show which tank needs attention. Low oxygen can trigger backup aeration."],
  ["03", "Plan ahead", "Forecasts are advisory only. You decide on feeding and aeration."],
];

// Illustrative rows, not live readings.
const tanks = [
  ["Tank 1", "6.2", "7.9", "28.4", "In range"],
  ["Tank 2", "5.8", "8.0", "28.9", "In range"],
  ["Tank 3", "4.3", "7.8", "29.1", "Watch"],
];

const notes = [
  ["Qualified growth estimates", "Size and weight come from qualified captures. Biomass needs an approved stock count."],
  ["Contained discharge", "Exchange water is routed to holding or irrigation."],
  ["Responsible resource use", "Daily feed caps and a manual pause. Feed-waste savings remain unproven."],
];

const questions = [
  ["Can Ecoprawn diagnose or prevent disease?", "No. Ecoprawn monitors water, assesses size and weight, and supports feeding. It does not diagnose disease."],
  ["How is growth estimated?", "A camera estimates size and weight from qualified captures on a scale-marked tray."],
  ["What controls feeding and aeration?", "Feeding uses approved schedules, daily caps, and a manual pause. Forecasts are advisory."],
  ["Where does exchange water go?", "To holding or irrigation. Wetland and mangrove trials are deferred."],
];

const stats = [
  [5, "Water parameters"],
  [3, "Connected tools"],
  [1, "Workspace"],
] as const;

export function LandingPage() {
  useLandingMotion();

  return (
    <div className="ep-landing mx">
      <a href="#main" className="sr-only z-[120] rounded bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main" tabIndex={-1}>
        <section className="mx-hero lp-hero" aria-labelledby="hero-title">
          <div className="lp-hero-photos" aria-hidden="true">
            {["hero-greenhouse", "hero-tanks", "hero-team"].map((name) => (
              <img key={name} src={`/assets/landing/${name}.webp`} alt="" />
            ))}
          </div>
          <div className="mx-wrap">
            <h1 id="hero-title">Shrimp farming always in range</h1>
            <p>Water monitoring, automated feeding, and camera-based growth estimates in one workspace.</p>
            <div className="lp-actions">
              <BookDemoLink label="Book a demo" />
              <a className="mx-btn lp-ghost" href="#tools">Explore the platform</a>
            </div>
          </div>
        </section>

        <section id="tools" className="mx-section" aria-labelledby="tools-title">
          <div className="mx-wrap">
            <h2 id="tools-title" className="lp-center">One farm. <span className="lp-accent">Three smart tools.</span></h2>
            <div className="lp-grid lp-tools">
              <div className="lp-tool lp-tool-main">
                <figure className="lp-photo">
                  <img src="/assets/landing/tools-water.webp" alt="Round water tanks inside a greenhouse farm" loading="lazy" />
                  <span className="lp-eyebrow">01 / Water monitoring</span>
                  <h3>Your water.<br />In clear view.</h3>
                </figure>
                <div className="lp-info">
                  <p>Dissolved oxygen, pH, temperature, salinity, and water level.</p>
                  <div className="lp-chip">
                    <div>
                      <small>Dissolved oxygen (sample)</small>
                      <strong>6.4 mg/L</strong>
                    </div>
                    <small>In range</small>
                  </div>
                </div>
              </div>

              <div className="lp-tool lp-tool-side">
                <figure className="lp-photo">
                  <img src="/assets/landing/tools-feeding.webp" alt="Rows of stocked tanks at sunset" loading="lazy" />
                  <span className="lp-eyebrow">02 / Precision feeding</span>
                  <h3>Right amount.<br />Right time.</h3>
                </figure>
                <div className="lp-info">
                  <p>Approved schedules and delivery logs.</p>
                  <div className="lp-chip lp-chip-feed">
                    <div>
                      <strong>You control feeding</strong>
                      <small>Daily feed cap · Manual pause</small>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lp-tool lp-tool-side">
                <figure className="lp-photo">
                  <img src="/assets/landing/tools-camera.webp" alt="Farm worker checking tank water with a handheld meter" loading="lazy" />
                  <span className="lp-eyebrow">03 / Computer vision</span>
                  <h3>Look closer.<br />Without netting.</h3>
                </figure>
                <div className="lp-info">
                  <p>Camera + marked tray. Experimental size and weight estimates.</p>
                  <div className="lp-chip lp-chip-grow">
                    <small>Sample trend</small>
                    <div className="lp-bars" aria-hidden="true">
                      {[30, 38, 45, 52, 60, 68, 79, 90].map((h) => <i key={h} style={{ height: `${h}%` }} />)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-section mx-dark" aria-labelledby="stats-title">
          <div className="mx-wrap">
            <h2 id="stats-title">Built around one farm routine.</h2>
            <dl className="mx-stats lx-stats">
              {stats.map(([n, label]) => (
                <div key={label}><dt>{label}</dt><dd data-count={n}>{n}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="mx-section sx-flow" aria-labelledby="flow-title">
          <div className="mx-wrap">
            <h2 id="flow-title">Monitor. Respond. Plan ahead.</h2>
            <p>Measured alerts come first. Forecasts are advisory.</p>
            <ol className="sx-steps">
              {steps.map(([n, title, body]) => (
                <li key={n}><b>{n}</b><h3>{title}</h3><p>{body}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-section" aria-labelledby="view-title">
          <div className="mx-wrap">
            <div className="mx-split">
              <h2 id="view-title"><span className="lp-accent">Your farm in view.</span><br />You in control.</h2>
              <p>Remote monitoring supports your team. It does not replace routine checks and calibration.</p>
            </div>

            <div className="sx-view">
              <figure className="sx-photo">
                <img src="/assets/landing/tools-camera.webp" alt="Farm worker checking tank water with a handheld meter" loading="lazy" />
                <figcaption className="sx-float">
                  <small>Tank 1 · sample</small>
                  <strong>6.2 mg/L</strong>
                  <span>Dissolved oxygen · In range</span>
                </figcaption>
              </figure>

              <div className="sx-card">
                <h3>Every tank, in view.</h3>
                <p className="sx-count"><b>03</b> Sample tanks</p>
                <table>
                  <caption className="sr-only">Sample tank readings</caption>
                  <thead><tr><th>Tank</th><th>DO mg/L</th><th>pH</th><th>°C</th><th>Status</th></tr></thead>
                  <tbody>
                    {tanks.map((row) => (
                      <tr key={row[0]} data-watch={row[4] === "Watch"}>
                        {row.map((cell, i) => <td key={i}>{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <small>Sample data</small>
              </div>
            </div>

            <div className="sx-notes">
              {notes.map(([title, body], i) => (
                <div key={title}><small>0{i + 1}</small><h3>{title}</h3><p>{body}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-section mx-tint sx-faq" aria-labelledby="faq-title">
          <div className="mx-wrap sx-faq-grid">
            <div>
              <h2 id="faq-title">Good questions.<br />Clear answers.</h2>
              <p>Key capabilities. Clear limits.</p>
              <a href="#inquiry">Talk to the Ecoprawn team ↓</a>
            </div>
            <div className="sx-faq-list">
              {questions.map(([q, a], i) => (
                <details key={q} name="faq" open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-section sx-cta" aria-labelledby="cta-title">
          <div className="mx-wrap">
            <h2 id="cta-title">A clearer view.<br />A smarter routine.</h2>
            <p>Let’s talk about your indoor shrimp farm.</p>
            <BookDemoLink label="Book a demo" />
          </div>
        </section>

        <section id="inquiry" className="mx-section mx-tint" aria-labelledby="inquiry-title">
          <div className="mx-wrap sx-faq-grid">
            <div>
              <h2 id="inquiry-title">Talk to<br /><span className="lp-accent">our team.</span></h2>
              <p>Choose a topic and tell us what you need.</p>
            </div>
            <div className="pg-form"><ContactForm /></div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
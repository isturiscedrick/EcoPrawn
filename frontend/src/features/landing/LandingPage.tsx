import "@/styles/marketing.css";
import "@/styles/marketing/landing-style.css";
import "@/styles/marketing/landing-bento.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BookDemoLink } from "@/components/layout/BookDemoLink";

const art = (name: string) => `/assets/landing/${name}.svg`;

const steps = [
  ["01", "Monitor", "Track five water parameters against your configured limits."],
  ["02", "Respond", "Threshold alerts show which tank needs attention. Low oxygen can trigger backup aeration."],
  ["03", "Plan ahead", "Forecasts are advisory only. You decide on feeding and aeration."],
];

// Illustrative rows, not live readings.
const tanks = [
  ["Tank 1", "6.2", "7.9", "28.4"],
  ["Tank 2", "5.8", "8.0", "28.9"],
  ["Tank 3", "4.3", "7.8", "29.1"],
  ["Tank 4", "6.0", "8.1", "28.2"],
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

export function LandingPage() {
  return (
    <div className="ep-landing mx">
      <a href="#main" className="sr-only z-[120] rounded bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main" tabIndex={-1}>
        <section className="mx-hero lp-hero" aria-labelledby="hero-title">
          <div className="lp-hero-photos" aria-hidden="true">
            {["hero-greenhouse", "hero-tanks",  "hero-team"].map((name) => (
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
            <div className="lp-grid">
              <figure className="lp-photo">
                <img src={art("water")} alt="Illustration of a sensor probe beside a shrimp" />
                <h3>Your water. In clear view.</h3>
              </figure>
              <div className="lp-stack">
                <figure className="lp-photo">
                  <img src={art("feeding")} alt="Illustration of feed pellets dropping into a tank" loading="lazy" />
                  <h3>Right amount. Right time.</h3>
                </figure>
                <figure className="lp-photo">
                  <img src={art("camera")} alt="Illustration of a camera measuring a shrimp on a marked tray" loading="lazy" />
                  <h3>Look closer. Without netting.</h3>
                </figure>
              </div>
              <div className="lp-stack">
                <div className="lp-card">
                  <p>Feed is dispensed on approved schedules and recorded.</p>
                  <p className="lp-note">Daily cap and manual pause available.</p>
                </div>
                <div className="lp-card">
                  <p>Camera estimates of shrimp size and weight.</p>
                  <div className="lp-bars" aria-hidden="true">
                    {[30, 38, 45, 52, 60, 68, 79, 90].map((h) => <i key={h} style={{ height: `${h}%` }} />)}
                  </div>
                  <small>Sample trend</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-section lp-band" aria-labelledby="flow-title">
          <div className="mx-wrap">
            <h2 id="flow-title">Monitor. Respond. Plan ahead.</h2>
            <ol className="lp-steps">
              {steps.map(([n, title, body]) => (
                <li key={n}><b>{n}</b><h3>{title}</h3><p>{body}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-section" aria-labelledby="view-title">
          <div className="mx-wrap">
            <div className="mx-split">
              <h2 id="view-title">Your farm in view.<br />You in control.</h2>
              <p>Remote monitoring supports your team. It does not replace routine checks and calibration.</p>
            </div>
            <div className="mx-split" style={{ marginTop: "2rem" }}>
              <figure className="lp-photo">
                <img src={art("hero")} alt="Illustration of an indoor farm with round tanks" loading="lazy" />
                <div className="lp-preview" style={{ position: "relative", maxWidth: "15rem" }}>
                  <small>Tank 1 sample</small>
                  <div><strong>6.2 mg/L</strong> oxygen, <strong>28.4 °C</strong></div>
                </div>
              </figure>
              <div className="lp-preview lp-card">
                <h3>Every tank, in view.</h3>
                <table>
                  <caption className="sr-only">Sample tank readings</caption>
                  <thead><tr><th>Tank</th><th>DO mg/L</th><th>pH</th><th>°C</th></tr></thead>
                  <tbody>
                    {tanks.map((row) => (
                      <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
                <small>Sample data</small>
              </div>
            </div>
            <div className="lp-three">
              {notes.map(([title, body]) => (
                <div key={title}><h3>{title}</h3><p>{body}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-section mx-tint" aria-labelledby="faq-title">
          <div className="mx-wrap mx-split">
            <div>
              <h2 id="faq-title">Good questions.<br />Clear answers.</h2>
              <p>Still have one? <a href="/contact">Talk to the Ecoprawn team</a>.</p>
            </div>
            <div>
              {questions.map(([q, a], i) => (
                <details key={q} name="faq" open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-section lp-band lp-cta" aria-labelledby="cta-title">
          <div className="mx-wrap">
            <h2 id="cta-title">A clearer view.<br />A smarter routine.</h2>
            <p>Let’s talk about your indoor shrimp farm.</p>
            <BookDemoLink label="Book a demo" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
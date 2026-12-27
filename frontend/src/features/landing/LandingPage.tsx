import "@/styles/marketing.css";
import "@/styles/marketing/landing-style.css";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ContactForm } from "@/features/contact/ContactForm";
import { waterQualityThresholds } from "@/content/landing-preview";
import { platformCapabilities } from "./landing-content";

const stats = [
  ["5", "Water parameters tracked"],
  ["3", "Connected farm tools"],
  ["≥ 4.5", "Dissolved oxygen limit, mg/L"],
  ["26–30", "Target temperature, °C"],
];

const questions = [
  ["How does camera assessment work?", "A camera estimates size and weight from qualified captures on a scale-marked tray. Biomass requires an approved stock count."],
  ["What controls feeding and aeration?", "Feeding uses approved schedules, daily caps, and a manual pause. Low measured oxygen can trigger backup aeration; forecasts are advisory."],
  ["Where does exchange water go?", "It is routed to holding or irrigation. Wetland and mangrove trials are deferred, and discharge safety must be tested."],
  ["Is the public page showing real farm data?", "No. Figures on this page are targets and illustrative information."],
];

export function LandingPage() {
  return (
    <div className="ep-landing mx">
      <a href="#main" className="sr-only z-[120] rounded bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main" tabIndex={-1}>
        <section className="mx-hero" aria-labelledby="hero-title">
          <div className="mx-wrap">
            <h1 id="hero-title">Shrimp farming, always in range.</h1>
            <p>AIoT monitoring, camera-assisted growth estimates, and precision feeding for indoor white shrimp farms.</p>
            <a className="mx-btn mx-btn-light" href="#tools">Explore our tools</a>
          </div>
        </section>

        <section id="tools" className="mx-section" aria-labelledby="tools-title">
          <div className="mx-wrap">
            <div className="mx-split">
              <h2 id="tools-title">Our tools</h2>
              <div>
                <p>Three tools that work from one workspace: watch the water, assess growth, and plan each feeding.</p>
                <Link className="mx-btn" to="/about">See how they work</Link>
              </div>
            </div>
            <ol className="mx-cards">
              {platformCapabilities.map((item, i) => (
                <li key={item.title}>
                  <span className="mx-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <Link to="/about">Learn more<span className="sr-only"> about {item.title}</span></Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-section mx-dark" aria-labelledby="numbers-title">
          <div className="mx-wrap">
            <h2 id="numbers-title">Built around clear limits.</h2>
            <dl className="mx-stats">
              {stats.map(([value, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="mx-section" aria-labelledby="story-title">
          <div className="mx-wrap mx-split">
            <h2 id="story-title">One farm. Connected readings. Shared routine.</h2>
            <div>
              <p>Ecoprawn brings water readings, feeding records, and camera assessments together, so the people running the tanks work from the same information.</p>
              <Link className="mx-btn" to="/about">About us</Link>
            </div>
          </div>
        </section>

        <section className="mx-section mx-tint" aria-labelledby="water-title">
          <div className="mx-wrap">
            <h2 id="water-title">What we watch in every tank</h2>
            <ul className="mx-strip">
              {waterQualityThresholds.map((t) => (
                <li key={t.label}>
                  <strong>{t.label}</strong>
                  <span>{t.range}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-section" aria-labelledby="faq-title">
          <div className="mx-wrap mx-split">
            <h2 id="faq-title">Common questions</h2>
            <div>
              {questions.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="inquire" className="mx-section mx-tint" aria-labelledby="inquire-title">
          <div className="mx-wrap mx-split">
            <div>
              <h2 id="inquire-title">Connect with our team.</h2>
              <p>Tell us about your farm or the collaboration you have in mind.</p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
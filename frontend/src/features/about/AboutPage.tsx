import "@/styles/marketing.css";
import "@/styles/marketing/landing-style.css";
import "@/styles/marketing/landing-bento.css";
import "@/styles/marketing/landing-redesign.css";
import "@/styles/marketing/page-sections.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BookDemoLink } from "@/components/layout/BookDemoLink";
import { objectives, features } from "@/content/site";

export function AboutPage() {
  return (
    <div className="ep-landing mx">
      <a href="#main" className="sr-only z-[120] rounded bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main" tabIndex={-1}>
        <section className="mx-hero lp-hero pg-hero pg-hero-about" aria-labelledby="about-title">
          <div className="mx-wrap">
            <h1 id="about-title">One platform. Three systems.</h1>
            <p>AIoT tools for indoor white shrimp farming.</p>
            <div className="lp-actions">
              <BookDemoLink label="Book a demo" />
              <a className="mx-btn lp-ghost" href="#systems">Explore systems</a>
            </div>
          </div>
        </section>

        <section id="objectives" className="mx-section" aria-labelledby="objectives-title">
          <div className="mx-wrap">
            <div className="mx-split">
              <h2 id="objectives-title">
                <span className="lp-accent">A connected view</span><br />of everyday shrimp farming.
              </h2>
              <p>Water monitoring, camera assessment, and precision feeding in one workspace.</p>
            </div>
            <div className="sx-notes">
              {objectives.map((objective) => (
                <div key={objective.num}>
                  <small>{objective.num}</small>
                  <h3>{objective.title}</h3>
                  <p>{objective.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="systems" className="mx-section sx-flow" aria-labelledby="systems-title">
          <div className="mx-wrap">
            <h2 id="systems-title">Three systems, one production cycle.</h2>
            <p>Monitor conditions, assess growth, and manage feeding.</p>
            <ol className="sx-steps">
              {features.map((feature) => (
                <li key={feature.index}>
                  <b>{feature.index}</b>
                  <h3>{feature.title}</h3>
                  {feature.points.map((point) => (
                    <p key={point.bold}><strong>{point.bold}</strong> {point.body}</p>
                  ))}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-section sx-cta" aria-labelledby="about-cta-title">
          <div className="mx-wrap">
            <h2 id="about-cta-title">A clearer view.<br />A smarter routine.</h2>
            <p>Let’s talk about your indoor shrimp farm.</p>
            <BookDemoLink label="Book a demo" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
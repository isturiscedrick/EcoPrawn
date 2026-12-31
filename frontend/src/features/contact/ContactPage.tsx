import "@/styles/marketing.css";
import "@/styles/marketing/landing-style.css";
import "@/styles/marketing/landing-bento.css";
import "@/styles/marketing/landing-redesign.css";
import "@/styles/marketing/page-sections.css";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ContactForm } from "./ContactForm";

export function ContactPage() {
  return (
    <div className="ep-landing mx">
      <a href="#main" className="sr-only z-[120] rounded bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main" tabIndex={-1}>
        <section className="mx-hero lp-hero pg-hero pg-hero-contact" aria-labelledby="contact-title">
          <div className="mx-wrap">
            <h1 id="contact-title">Contact us.</h1>
            <p>Questions about the project or collaboration?</p>
            <div className="lp-actions">
              <a className="mx-btn lp-ghost" href="#contact-form">Write a message</a>
            </div>
          </div>
        </section>

        <section className="mx-section mx-tint" aria-labelledby="inquiry-title">
          <div className="mx-wrap sx-faq-grid">
            <div>
              <h2 id="inquiry-title">Send an<br /><span className="lp-accent">inquiry.</span></h2>
              <p>Choose a topic and tell us what you need.</p>
              <Link to="/about" className="pg-link">About the project ↗</Link>
            </div>
            <div id="contact-form" tabIndex={-1} className="pg-form scroll-mt-24 focus:outline-none">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
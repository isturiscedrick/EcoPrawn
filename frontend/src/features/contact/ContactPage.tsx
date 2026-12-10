import "@/styles/marketing.css";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { PublicSectionHeading } from "@/components/layout/PublicSectionHeading";
import { Icon } from "@/components/ui/Icon";
import { ContactForm } from "./ContactForm";

const SECTION_PAD = "px-4 py-16 sm:px-8 sm:py-20 lg:py-24";

export function ContactPage() {
  return (
    <div className="ep-landing ep-contact-page flex flex-col">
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
              <span>Contact</span>
              <span data-page-hero-accent="">{" "}us.</span>
            </>
          }
          lead="Questions about the project or collaboration?"
          actions={
            <>
              <a href="#contact-form">
                Write a message <Icon name="arrow-right" size={16} />
              </a>
              <Link to="/about">
                About the project <Icon name="arrow-up-right" size={16} />
              </Link>
            </>
          }
        />

        <section id="contact" className={`ep-contact-details-section ${SECTION_PAD}`}>
          <div className="mx-auto w-full max-w-[760px]">
            <PublicSectionHeading
              eyebrow="Get in touch"
              title="Send an inquiry."
              description="Choose a topic and tell us what you need."
              className="mb-8 w-full sm:mb-10"
            />
            <div id="contact-form" data-contact-form="" tabIndex={-1} className="scroll-mt-24 focus:outline-none">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

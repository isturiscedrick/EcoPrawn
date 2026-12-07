import "@/styles/marketing.css";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { Icon, IconChip, type IconName } from "@/components/ui/Icon";
import { ContactForm } from "./ContactForm";
import { AquacultureIllustration } from "@/components/illustrations/AquacultureIllustration";

const SECTION_PAD = "px-4 py-16 sm:px-8 sm:py-20 lg:py-24";

// Details taken from the site footer. Add an email / phone here when you
// have one you want to publish.
const CONTACT_DETAILS: { label: string; value: string; icon: IconName }[] = [
  { label: "Institution", value: "University of Caloocan City, Congress Campus", icon: "graduation" },
  { label: "Department", value: "Computer Studies Department", icon: "cpu" },
  { label: "Course", value: "Thesis Writing 1, CS 118", icon: "file-text" },
];

export function ContactPage() {
  return (
    <div className="ep-landing ep-contact-page flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only z-[120] rounded-lg bg-[var(--ep-accent)] px-4 py-2 text-sm font-semibold text-[var(--ep-on-accent)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader />

      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <PageHero
          kicker="Get in touch"
          title={
            <>
              <span>Contact</span>
              <span data-page-hero-accent="">{" "}us.</span>
            </>
          }
<<<<<<< HEAD
          lead="Project questions and collaboration."
          actions={
            <>
              <a href="#contact-form">
                Write a message <Icon name="arrow-right" size={16} />
              </a>
              <Link to="/about">
                Learn about the project <Icon name="arrow-up-right" size={16} />
              </Link>
            </>
          }
          visual={
            <div className="ep-contact-visuals">
=======
          lead="Project questions, collaboration ideas, and the work behind EcoPrawn."
        />

        <section className="ep-contact-intro px-4 pb-4 pt-12 sm:px-8 sm:pb-6 sm:pt-16 lg:pb-8">
          <div className="ep-contact-intro-panel mx-auto grid w-full max-w-[1200px] gap-6 rounded-[1.75rem] border border-[var(--ep-line)] bg-[var(--ep-tint)] p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:p-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--ep-accent)]">Start a conversation</p>
              <h2 className="ep-font-display mt-3 max-w-[18ch] text-[clamp(1.75rem,3.8vw,2.75rem)] font-semibold leading-[1.08] tracking-[-.045em] text-[var(--ep-text)]">
                What would you like to discuss?
              </h2>
              <p className="mt-3 max-w-[42rem] text-sm leading-relaxed text-[var(--ep-text-muted)] sm:text-base">
                Draft a note for the project team. The form currently creates a local preview only; nothing is sent.
              </p>
            </div>
            <div className="ep-contact-visuals" aria-hidden="true">
>>>>>>> 71cc17f2fea078420f46e7f53ee3b633ae0e9eda
              <AquacultureIllustration variant="contact" />
              <div className="ep-contact-signal">
                <span className="ep-contact-signal-ring ep-contact-signal-ring-one" />
                <span className="ep-contact-signal-ring ep-contact-signal-ring-two" />
                <span className="ep-contact-signal-ring ep-contact-signal-ring-three" />
                <span className="ep-contact-signal-core" />
              </div>
            </div>
          }
        />

        <section className={`ep-contact-details-section ${SECTION_PAD}`}>
          <div className="mx-auto max-w-[1200px]">
            <div className="mb-8 max-w-[36rem] sm:mb-10">
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--ep-accent)]">Contact details</p>
              <h2 className="ep-font-display mt-2 text-2xl font-semibold tracking-tight text-[var(--ep-text)] sm:text-3xl">Project team</h2>
            </div>
            <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
              <div>
                <dl data-contact-details="" className="flex flex-col gap-4">
                  {CONTACT_DETAILS.map((item) => (
                    <div
                      key={item.label}
                      data-contact-card=""
                      className="flex min-w-0 items-start gap-4 rounded-2xl border border-[var(--ep-line)] bg-[var(--ep-surface)] p-4 shadow-[0_12px_28px_-24px_rgba(11,46,51,0.45)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--ep-accent)] hover:shadow-[0_18px_32px_-24px_rgba(11,46,51,0.6)]"
                    >
                      <IconChip name={item.icon} tone="brand" size={20} />
                      <div className="min-w-0">
                        <dt className="mb-1 text-sm font-semibold uppercase tracking-wide text-[var(--ep-text-muted)]">
                          {item.label}
                        </dt>
                        <dd className="break-words text-sm font-semibold leading-relaxed text-[var(--ep-text)] sm:text-lg">{item.value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="h-full">
                <div id="contact-form" data-contact-form="" tabIndex={-1} className="h-full scroll-mt-24 focus:outline-none">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

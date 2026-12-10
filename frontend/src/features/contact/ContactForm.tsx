import { useId, useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ep-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ep-bg)]";

const inputClass = `w-full rounded-md border border-[var(--ep-line)] bg-[var(--ep-surface)] px-4 py-3 text-base text-[var(--ep-text)] transition-[border-color,box-shadow] duration-200 placeholder:text-[var(--ep-text-muted)] hover:border-[var(--ep-accent)] focus:border-[var(--ep-accent)] focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--ep-accent)_18%,transparent)] ${focusRing}`;

const labelClass = "mb-1.5 block text-sm font-semibold text-[var(--ep-text)]";

const buttonMotion =
  "transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0";

export function ContactForm() {
  const uid = useId();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // TODO: wire up a real submission endpoint.
    setSent(true);
  }

  function handleReset() {
    setFirstName("");
    setLastName("");
    setEmail("");
    setCompany("");
    setInterest("");
    setMessage("");
    setSent(false);
  }

  if (sent) {
    return (
      <div
        role="status"
        className="rounded-xl border border-[var(--ep-line)] bg-[var(--ep-surface)] p-6 text-left shadow-[0_16px_32px_-24px_rgba(11,46,51,0.35)] sm:p-8"
      >
        <h2 className="ep-font-display mb-2 text-2xl font-semibold text-[var(--ep-text)]">Review your inquiry</h2>
        <p className="mb-6 text-base leading-relaxed text-[var(--ep-text-muted)]">
          This is a local preview only. Nothing has been sent.
        </p>
        <dl className="mb-6 space-y-4 rounded-xl border border-[var(--ep-line)] bg-[var(--ep-bg)] p-4 text-left">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--ep-text-muted)]">Name</dt>
            <dd className="mt-1 break-words text-sm font-medium text-[var(--ep-text)]">{`${firstName.trim()} ${lastName.trim()}`}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--ep-text-muted)]">Company</dt>
            <dd className="mt-1 break-words text-sm font-medium text-[var(--ep-text)]">{company.trim() || "—"}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--ep-text-muted)]">Interested in</dt>
            <dd className="mt-1 break-words text-sm font-medium text-[var(--ep-text)]">{interest || "—"}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--ep-text-muted)]">Email</dt>
            <dd className="mt-1 break-all text-sm font-medium text-[var(--ep-text)]">{email.trim()}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--ep-text-muted)]">Message</dt>
            <dd className="mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-[var(--ep-text)]">{message.trim()}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={handleReset}
          className={`ep-cta-control ep-cta-secondary inline-flex items-center justify-center rounded-xl border-2 border-[var(--ep-primary)] px-6 py-3 text-base font-semibold text-[var(--ep-primary)] hover:bg-[var(--ep-primary)] hover:text-[var(--ep-bg)] ${buttonMotion} ${focusRing}`}
        >
          Edit message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Inquiry details"
      className="grid grid-cols-1 gap-4 rounded-2xl border border-[var(--ep-line)] bg-[var(--ep-surface)] p-5 shadow-[0_18px_48px_-36px_rgba(15,23,42,0.28)] sm:grid-cols-2 sm:gap-x-5 sm:gap-y-5 sm:p-7"
    >
      <div className="min-w-0">
        <label htmlFor={`${uid}-first-name`} className={labelClass}>
          First name
        </label>
        <input
          id={`${uid}-first-name`}
          className={inputClass}
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          autoComplete="given-name"
          placeholder="First name"
          required
        />
      </div>

      <div className="min-w-0">
        <label htmlFor={`${uid}-last-name`} className={labelClass}>
          Last name
        </label>
        <input
          id={`${uid}-last-name`}
          className={inputClass}
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          autoComplete="family-name"
          placeholder="Last name"
          required
        />
      </div>

      <div className="min-w-0">
        <label htmlFor={`${uid}-email`} className={labelClass}>
          Email address
        </label>
        <input
          id={`${uid}-email`}
          type="email"
          inputMode="email"
          className={inputClass}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          placeholder="you@example.com"
          required
        />
      </div>

      <div className="min-w-0">
        <label htmlFor={`${uid}-company`} className={labelClass}>
          Company or organization <span className="font-normal text-[var(--ep-text-muted)]">(optional)</span>
        </label>
        <input
          id={`${uid}-company`}
          className={inputClass}
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          autoComplete="organization"
          placeholder="Organization"
        />
      </div>

      <div className="min-w-0 sm:col-span-2">
        <label htmlFor={`${uid}-interest`} className={labelClass}>
          What are you interested in?
        </label>
        <select
          id={`${uid}-interest`}
          className={`${inputClass} appearance-none`}
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          required
        >
          <option value="" disabled>Select a topic</option>
          <option>Water monitoring</option>
          <option>Camera assessment</option>
          <option>Feeding systems</option>
          <option>Project collaboration</option>
          <option>Other</option>
        </select>
      </div>

      <div className="min-w-0 sm:col-span-2">
        <label htmlFor={`${uid}-message`} className={labelClass}>
          Message
        </label>
        <textarea
          id={`${uid}-message`}
          rows={4}
          maxLength={2000}
          minLength={10}
          placeholder="Tell us how we can help…"
          className={`${inputClass} resize-y`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </div>

      <button
        type="submit"
        className={`ep-cta-control ep-cta-primary inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border-2 border-[var(--ep-accent)] bg-[var(--ep-accent)] px-7 py-3 text-base font-semibold text-[var(--ep-on-accent)] hover:border-[var(--ep-accent-hover)] hover:bg-[var(--ep-accent-hover)] sm:col-span-2 sm:w-auto ${buttonMotion} ${focusRing}`}
      >
        Preview inquiry <Icon name="arrow-right" size={17} />
      </button>
    </form>
  );
}

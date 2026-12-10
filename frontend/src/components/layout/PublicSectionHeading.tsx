import type { ReactNode } from "react";

interface PublicSectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  eyebrowClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  id?: string;
}

/** Shared editorial section heading for the EcoPrawn public pages. */
export function PublicSectionHeading({
  eyebrow,
  title,
  description,
  className = "",
  eyebrowClassName = "",
  titleClassName = "",
  descriptionClassName = "",
  id,
}: PublicSectionHeadingProps) {
  return (
    <header className={`ep-public-section-heading ${className}`.trim()}>
      <p className={`ep-public-eyebrow ${eyebrowClassName}`.trim()}>{eyebrow}</p>
      <h2 id={id} className={`ep-font-display ep-public-section-title ${titleClassName}`.trim()}>
        {title}
      </h2>
      {description && <p className={`ep-public-section-description ${descriptionClassName}`.trim()}>{description}</p>}
    </header>
  );
}

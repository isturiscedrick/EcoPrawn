import type { CSSProperties } from "react";
import "@/styles/components/brand-mark.css";

interface BrandMarkProps {
  size?: number;
  className?: string;
  logoColor?: string;
  logoTextColor?: string;
  showWordmark?: boolean;
}

export function BrandMark({ size = 30, className = "", logoColor, logoTextColor, showWordmark = true }: BrandMarkProps) {
  return (
    <span
      role="img"
      aria-label="Ecoprawn"
      className={`ep-logo inline-flex items-center whitespace-nowrap ${className}`}
      style={{
        gap: size * 0.16,
        ...(logoColor ? { "--ep-logo-color": logoColor } : {}),
        ...(logoTextColor ? { "--ep-logo-text": logoTextColor } : {}),
      } as CSSProperties}
    >
      {/* Primary-color shrimp mark, aligned to the wordmark by the shared logo styles. */}
      <span
        aria-hidden="true"
        className="ep-logo-shrimp-image"
        style={{ height: size, width: size * (100 / 91) }}
      />

      {/* Real text, not paths. Color comes from --ep-logo-text. */}
      {showWordmark && (
        <span
          aria-hidden="true"
          className="ep-logo-wordmark ep-font-display font-semibold leading-none tracking-normal"
          style={{ fontSize: size * 0.8 }}
        >
          Ecoprawn
        </span>
      )}
    </span>
  );
}

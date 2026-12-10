import { Link } from "@tanstack/react-router";
import { Icon } from "@/components/ui/Icon";
import "./BookDemoLink.css";

interface BookDemoLinkProps {
  className?: string;
  label?: string;
  showArrow?: boolean;
  diagonalArrow?: boolean;
}

/** Shared Book a demo action used by the site header and landing hero. */
export function BookDemoLink({ className = "", label = "Get started with", showArrow = true, diagonalArrow = false }: BookDemoLinkProps) {
  return (
    <Link
      to="/contact"
      hash="contact-form"
      aria-label={label}
      title={label}
      className={`ep-book-demo-link ${className}`.trim()}
    >
      <span className="ep-book-demo-label">{label}</span>
      {showArrow && (
        <span aria-hidden="true" className="ep-book-demo-arrow">
          <Icon name="arrow-right" size={15} className={diagonalArrow ? "ep-book-demo-arrow-diagonal" : undefined} />
        </span>
      )}
    </Link>
  );
}

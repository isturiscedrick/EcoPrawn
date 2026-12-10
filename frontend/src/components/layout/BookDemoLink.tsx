import { Link } from "@tanstack/react-router";
import { Icon } from "@/components/ui/Icon";
import "./BookDemoLink.css";

interface BookDemoLinkProps {
  className?: string;
}

/** Shared Book a demo action used by the site header and landing hero. */
export function BookDemoLink({ className = "" }: BookDemoLinkProps) {
  return (
    <Link
      to="/contact"
      hash="contact-form"
      aria-label="Book a demo"
      title="Book a demo"
      className={`ep-book-demo-link ${className}`.trim()}
    >
      <span className="ep-book-demo-label">Book a demo</span>
      <span aria-hidden="true" className="ep-book-demo-arrow">
        <Icon name="arrow-right" size={15} />
      </span>
    </Link>
  );
}

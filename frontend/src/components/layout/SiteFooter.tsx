import { Link } from "@tanstack/react-router";
import { AuthLink } from "@/features/auth/AuthModalProvider";
import "@/styles/marketing/site-chrome.css";

export function SiteFooter() {
  return (
    <footer className="ep-ft">
      <div className="ep-ft-wrap">
        <div className="ep-ft-top">
          <Link to="/" className="ep-brand ep-ft-brand" aria-label="Ecoprawn home">
            <span className="ep-mark-box" aria-hidden="true"><span className="ep-mark" /></span>
            Ecoprawn
          </Link>

          <nav aria-label="Platform">
            <p className="ep-ft-title">Platform</p>
            <Link to="/" hash="tools">Water monitoring</Link>
            <Link to="/" hash="tools">Precision feeding</Link>
            <Link to="/" hash="tools">Camera assessment</Link>
          </nav>

          <nav aria-label="Explore">
            <p className="ep-ft-title">Explore</p>
            <Link to="/" hash="flow-title">How it works</Link>
            <Link to="/about">About the project</Link>
            <Link to="/" hash="faq-title">FAQs</Link>
          </nav>

          <nav aria-label="Get started">
            <p className="ep-ft-title">Get started</p>
            <Link to="/contact" hash="contact-form" className="ep-ft-accent">Book a demo</Link>
            <Link to="/contact">Contact the team</Link>
            <AuthLink>Log in</AuthLink>
          </nav>
        </div>

        <div className="ep-ft-bottom">
          <span>© {new Date().getFullYear()} Ecoprawn. All rights reserved.</span>
          <span>University of Caloocan City, Computer Studies Department, CS 118</span>
        </div>
      </div>
    </footer>
  );
}
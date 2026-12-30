import { Link } from "@tanstack/react-router";
import { LoginForm } from "./LoginForm";
import "@/styles/marketing/site-chrome.css";
import "@/styles/components/login-page.css";

export function LoginPage() {
  return (
    <div className="lg">
      <aside className="lg-photo">
        <img src="/assets/landing/login-farm.webp" alt="" />
        <div className="lg-copy">
          <p className="lg-kicker">The Ecoprawn platform</p>
          <p className="lg-title">Shrimp farming always in range</p>
          <p>Water monitoring, automated feeding, and experimental growth estimates, all in one system.</p>
        </div>
      </aside>

      <main className="lg-panel">
        <header className="lg-top">
          <Link to="/" className="ep-brand" aria-label="Ecoprawn home">
            <span className="ep-mark" aria-hidden="true" />
            Ecoprawn
          </Link>
          <Link to="/">← Back to home</Link>
        </header>

        <div className="lg-form">
          <LoginForm />
          <p className="lg-demo">
            New to Ecoprawn? <Link to="/contact" hash="contact-form">Book a demo</Link>
          </p>
        </div>

        <footer className="lg-foot">© {new Date().getFullYear()} Ecoprawn. All rights reserved.</footer>
      </main>
    </div>
  );
}
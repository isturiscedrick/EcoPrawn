import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AuthLink } from "@/features/auth/AuthModalProvider";
import { Icon } from "@/components/ui/Icon";
import "@/styles/marketing/site-chrome.css";

const links = [
  { label: "Platform", to: "/", hash: "tools" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

// Pages with a dark hero behind the header.
const darkHeroPaths = ["/", "/login", "/about", "/contact"];

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const overDark = darkHeroPaths.includes(pathname) && !scrolled && !open;

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="ep-hd" data-over-dark={overDark} data-solid={scrolled || open}>
      <div className="ep-hd-bar">
        <Link to="/" className="ep-brand" aria-label="Ecoprawn home" onClick={close}>
          <span className="ep-mark" aria-hidden="true" />
          Ecoprawn
        </Link>

        <button
          type="button"
          className="ep-hd-toggle"
          aria-expanded={open}
          aria-controls="ep-hd-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? "x" : "menu"} size={20} />
        </button>

        <div id="ep-hd-menu" className="ep-hd-menu" data-open={open}>
          <nav aria-label="Primary navigation">
            {links.map((link) => (
              <Link key={link.label} to={link.to} hash={"hash" in link ? link.hash : undefined} onClick={close}>
                {link.label}
              </Link>
            ))}
          </nav>
          <AuthLink className="ep-hd-login" onClick={close}>Log in</AuthLink>
          <Link to="/contact" hash="contact-form" className="ep-hd-cta" onClick={close}>
            Book a demo <Icon name="arrow-right" size={15} />
          </Link>
        </div>
      </div>
    </header>
  );
}
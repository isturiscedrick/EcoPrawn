import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { BrandMark } from "./BrandMark";
import { NavLinks } from "./NavLinks";
import { AuthLink } from "@/features/auth/AuthModalProvider";
import { Icon } from "@/components/ui/Icon";
import "./SiteHeader.css";

const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ep-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ep-bg)]";

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const navHref = pathname === "/login" ? "/" : pathname;
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  // Explicit closes (backdrop, X, swipe, Escape) hand focus back to the menu button.
  const closeDrawer = useCallback(() => {
    setMobileNavOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Run the scroll lock before paint so closing the drawer never briefly
  // renders the document at scrollY=0 before restoring its previous position.
  // useLayoutEffect also restores the body styles and scroll offset atomically.
  useLayoutEffect(() => {
    if (!mobileNavOpen) return;

    // Lock both the document and body. Fixed-body locking also prevents
    // background scrolling on iOS Safari, where overflow:hidden alone can fail.
    const scrollY = window.scrollY;
    const html = document.documentElement;
    const body = document.body;
    const previousHtmlOverflow = html.style.overflow;
    const previousHtmlScrollBehavior = html.style.scrollBehavior;
    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };

    html.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    closeButtonRef.current?.focus({ preventScroll: true });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeDrawer();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = drawerRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileNavOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);

      // Restore every inline style and return to the exact previous page offset.
      html.style.overflow = previousHtmlOverflow;
      body.style.position = previousBodyStyles.position;
      body.style.top = previousBodyStyles.top;
      body.style.left = previousBodyStyles.left;
      body.style.right = previousBodyStyles.right;
      body.style.width = previousBodyStyles.width;
      body.style.overflow = previousBodyStyles.overflow;
      // Global smooth-scroll styles can animate this restoration from the top.
      // Temporarily disable smooth behavior so the saved offset is restored in one frame.
      html.style.scrollBehavior = "auto";
      window.scrollTo({ left: 0, top: scrollY, behavior: "instant" });
      html.style.scrollBehavior = previousHtmlScrollBehavior;
    };
  }, [mobileNavOpen, closeDrawer]);

  // Every public page sits inside `.ep-landing`, so the header follows the landing tokens.
  const headerSurface = `color-mix(in srgb, var(--ep-bg) ${scrolled ? 94 : 82}%, transparent)`;
  const headerBorder = scrolled ? "var(--ep-line)" : "transparent";

  return (
    <>
      <header
        id="site-header"
        data-scrolled={scrolled ? "true" : "false"}
        className="sticky top-0 z-50 border-b transition-all duration-300 backdrop-blur-2xl"
        style={{
          backgroundColor: headerSurface,
          borderColor: headerBorder,
          boxShadow: scrolled ? "0 10px 28px -24px rgba(0,0,0,.28)" : "none",
        }}
      >
        {/* Three columns (logo | nav | actions) so the nav is truly centered and can never overlap. */}
        <div
          className="mx-auto grid min-h-[66px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:gap-4 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:px-12"
        >
          <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-expanded={mobileNavOpen}
              aria-haspopup="dialog"
              aria-controls="mobile-nav-panel"
              aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
              className={`ep-mobile-menu-toggle flex h-10 w-10 items-center justify-center justify-self-start rounded-full border-0 bg-transparent shadow-none transition-colors duration-200 hover:bg-transparent focus-visible:bg-transparent lg:hidden ${focusRing}`}
              style={{ color: "var(--ep-primary)", backgroundColor: "transparent", borderColor: "transparent", boxShadow: "none" }}
            >
              <Icon name="menu" size={19} />
          </button>

          <Link
            to="/"
            resetScroll
            aria-label="EcoPrawn home"
            activeOptions={{ exact: true }}
            className={`flex shrink-0 items-center justify-self-center rounded-xl transition-transform duration-200 hover:scale-[1.025] active:scale-[.99] ${focusRing} lg:justify-self-start`}
          >
            <BrandMark size={36} />
          </Link>

          <div className="hidden justify-self-center lg:block">
            <NavLinks variant="desktop" activeHref={navHref} />
          </div>

          <div className="flex shrink-0 items-center justify-self-end gap-1.5 sm:gap-3">
            <div className="hidden items-center gap-5 lg:flex" aria-label="Desktop account actions">
                <AuthLink
                  aria-label="Log in"
                  title="Log in"
                  className="ep-header-login-link inline-flex min-h-9 items-center whitespace-nowrap px-1 text-xs font-medium"
                >
                  Log in
                </AuthLink>
                <Link
                  to="/contact"
                  hash="contact-form"
                  aria-label="Book a demo"
                  title="Book a demo"
                  className="ep-header-demo-link"
                >
                  <span>Book a demo</span>
                  <span aria-hidden="true" className="ep-header-demo-arrow">
                    <Icon name="arrow-up-right" size={13} />
                  </span>
                </Link>
            </div>


          </div>
        </div>
      </header>

      {/* MOBILE DRAWER: a sibling of the header (not a child), because the header's
          backdrop-blur would otherwise trap this fixed layer inside the header box. */}
      <div className="lg:hidden">
          <div
            aria-hidden="true"
            onClick={closeDrawer}
            className={`fixed inset-0 z-[80] bg-[rgba(8,30,34,0.55)] backdrop-blur-sm transition-opacity duration-300 dark:bg-[rgba(0,0,0,0.72)] ${
              mobileNavOpen ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />
          <div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            aria-hidden={!mobileNavOpen}
            data-state={mobileNavOpen ? "open" : "closed"}
            inert={!mobileNavOpen}
            onTouchStart={(event) => {
              touchStartX.current = event.touches[0].clientX;
            }}
            onTouchEnd={(event) => {
              const start = touchStartX.current;
              touchStartX.current = null;
              if (start !== null && event.changedTouches[0].clientX - start < -60) closeDrawer();
            }}
            onTouchCancel={() => {
              touchStartX.current = null;
            }}
            className={`ep-mobile-site-drawer fixed inset-y-0 left-0 z-[90] flex w-[min(88vw,360px)] flex-col overflow-hidden rounded-r-[1.4rem] border-r border-[var(--ep-line)] bg-[var(--ep-bg)] text-[var(--ep-text)] shadow-[12px_0_44px_-18px_rgba(8,30,34,0.38)] transition-transform duration-300 ease-out ${
              mobileNavOpen
                ? "translate-x-0 shadow-[8px_0_40px_-12px_rgba(8,30,34,0.45)]"
                : "-translate-x-full shadow-none"
            }`}
          >
            {/* Drawer header */}
            <div className="relative flex shrink-0 items-center justify-between border-b border-[var(--ep-line)] px-5 py-4">
              <div className="flex min-w-0 flex-col gap-1">
                <BrandMark size={32} logoColor="#066874" logoTextColor="var(--ep-secondary)" />
                <span className="ep-mobile-drawer-caption pl-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--ep-text-muted)]">Explore EcoPrawn</span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeDrawer}
                aria-label="Close menu"
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-[var(--ep-line)] bg-[var(--ep-surface)] text-[var(--ep-text-muted)] shadow-sm transition-all duration-200 hover:rotate-90 hover:bg-[var(--ep-tint)] hover:text-[var(--ep-primary)] ${focusRing}`}
              >
                <Icon name="x" size={20} strokeWidth={2} />
              </button>
            </div>

            {/* Navigation */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">
              <div className="pb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--ep-text-muted)]">
                Navigation
              </div>
              <NavLinks variant="mobile" activeHref={navHref} onLinkClick={() => setMobileNavOpen(false)} />
            </div>

            {/* Account actions */}
            <div className="flex shrink-0 flex-col gap-2.5 border-t border-[var(--ep-line)] bg-[var(--ep-surface)]/70 px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <AuthLink
                mode="signup"
                onClick={() => setMobileNavOpen(false)}
                className={`ep-cta-control ep-cta-primary flex min-h-12 w-full items-center justify-center rounded-xl px-4 py-3 text-center text-sm font-semibold ${focusRing}`}
                style={{ backgroundColor: "var(--ep-accent)", color: "var(--ep-on-accent, #ffffff)" }}
              >
                Get started
              </AuthLink>
              <AuthLink
                onClick={() => setMobileNavOpen(false)}
                className={`ep-cta-control ep-cta-secondary flex min-h-12 w-full items-center justify-center rounded-xl border px-4 py-3 text-center text-sm font-semibold ${focusRing}`}
                style={{ borderColor: "var(--ep-line)", color: "var(--ep-primary)", backgroundColor: "var(--ep-surface)" }}
              >
                Log in
              </AuthLink>

            </div>
          </div>
        </div>
    </>
  );
}
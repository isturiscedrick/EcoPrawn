import { useCallback, useEffect, useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { BrandMark } from "@/components/layout/BrandMark";
import { LoginForm, type AuthMode } from "./LoginForm";
import "@/styles/components/auth-modal.css";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface AuthDialogProps {
  onClose: () => void;
  mode: AuthMode;
}

export function AuthDialog({ onClose, mode }: AuthDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closing = useRef(false);

  const requestClose = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    onClose();
  }, [onClose]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    const items = () =>
      panel ? Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)) : [];
    const isTouch = window.matchMedia("(pointer: coarse)").matches;

    if (isTouch) {
      panel?.focus();
    } else {
      (panel?.querySelector<HTMLElement>("input") ?? items()[0])?.focus();
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        requestClose();
        return;
      }

      if (e.key !== "Tab") return;

      const list = items();
      if (!list.length) return;

      const first = list[0];
      const last = list[list.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
      opener?.focus();
    };
  }, [requestClose]);

  return (
    <div className="ep-auth-overlay fixed inset-0 z-[100] flex items-center overflow-hidden overscroll-contain p-3 sm:p-6">
      <div
        data-auth-backdrop=""
        aria-hidden="true"
        onClick={requestClose}
        className="fixed inset-0 bg-[rgba(8,30,34,0.65)] backdrop-blur-sm"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        data-theme="light"
        aria-label="Sign in or create an account"
        tabIndex={-1}
        className="ep-landing ep-auth-modal ep-auth-panel relative z-10 mx-auto my-auto w-full max-w-[560px] max-h-[calc(100dvh-24px)] overflow-y-auto rounded-[26px] border border-[var(--ep-line)] px-5 py-6 shadow-[0_28px_90px_rgba(8,30,34,0.32)] outline-none sm:max-h-[calc(100dvh-48px)] sm:px-9 sm:py-8"
      >
        <div className="ep-auth-brand relative mb-6 flex min-h-[72px] items-center justify-center border-b border-[var(--ep-line)] pb-5">
          <div className="flex items-center justify-center px-11">
            <BrandMark
              size={44}
              className="max-w-[230px] sm:max-w-[260px]"
              logoColor="#087e8b"
              logoTextColor="var(--ep-secondary)"
            />
          </div>

          <button
            type="button"
            onClick={requestClose}
            aria-label="Close"
            className="absolute right-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-xl text-[var(--ep-text-muted)] transition-colors duration-200 hover:bg-[color-mix(in_srgb,var(--ep-accent)_8%,var(--ep-surface))] hover:text-[var(--ep-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ep-accent)]"
          >
            <Icon name="x" size={20} strokeWidth={2} />
          </button>
        </div>

        <LoginForm initialMode={mode} />
      </div>
    </div>
  );
}

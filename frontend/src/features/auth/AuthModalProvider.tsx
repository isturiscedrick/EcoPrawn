import { useCallback, useState, type ComponentProps, type MouseEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { AuthDialog } from "./AuthDialog";
import type { AuthMode } from "./LoginForm";
import { AuthModalContext } from "./AuthModalContext";
import { useAuthModal } from "./useAuthModal";

export function AuthModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<AuthMode>("signin");

  const open = useCallback((next: AuthMode = "signin") => {
    setMode(next);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <AuthModalContext.Provider value={{ open, close }}>
      {children}
      {isOpen && <AuthDialog onClose={close} mode={mode} />}
    </AuthModalContext.Provider>
  );
}

type AuthLinkProps = Omit<ComponentProps<typeof Link>, "to"> & {
  /** Which tab the modal opens on. Defaults to Sign in. */
  mode?: AuthMode;
};

export function AuthLink({ onClick, mode, ...props }: AuthLinkProps) {
  const { open } = useAuthModal();

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);

    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }

    e.preventDefault();
    open(mode);
  }

  return (
    <Link
      {...props}
      to="/login"
      onClick={handleClick}
      activeOptions={{ exact: true }}
    />
  );
}

import type { ComponentProps, ReactNode } from "react";
import { Link } from "@tanstack/react-router";

// Sign-in is now the /login page. This passthrough keeps __root.tsx unchanged.
export function AuthModalProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function AuthLink(props: Omit<ComponentProps<typeof Link>, "to">) {
  return <Link {...props} to="/login" activeOptions={{ exact: true }} />;
}
import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import stylesheet from "@/styles/globals.css?url";
import { AuthModalProvider } from "@/features/auth/AuthModalProvider";
export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Ecoprawn" },
      {
        name: "description",
        content:
          "An AIoT-Enabled Indoor White Shrimp Farming & Water Management System",
      },
    ],
    links: [
      { rel: "stylesheet", href: stylesheet },
      { rel: "icon", type: "image/svg+xml", href: "/icon.svg" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
    ],
  }),
  component: Root,
});
function HomeScrollReset() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  useEffect(() => {
    const isDashboardPath = pathname === "/dashboard" || pathname.startsWith("/dashboard/");
    if (isDashboardPath) {
      document.documentElement.classList.remove("dark");
    } else {
      const lightModeOnlyPaths = new Set(["/", "/about", "/contact", "/login"]);
      let savedTheme = "light";
      try {
        savedTheme = window.localStorage.getItem("ep-dashboard-theme") ?? "light";
      } catch {
        savedTheme = "light";
      }
      document.documentElement.classList.toggle(
        "dark",
        !lightModeOnlyPaths.has(pathname) && savedTheme === "dark",
      );
    }

    if (pathname !== "/") return;

    // TanStack scroll restoration can restore the previous position for the
    // home route. Run after the route commit as well, so Home always starts at 0.
    window.scrollTo({ left: 0, top: 0, behavior: "instant" });
    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ left: 0, top: 0, behavior: "instant" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}

function Root() {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                var pathname = window.location.pathname;
                var isDashboardPath =
                  pathname === "/dashboard" || pathname.indexOf("/dashboard/") === 0;
                if (isDashboardPath) {
                  document.documentElement.classList.remove("dark");
                  return;
                }
                try {
                  var migrationKey = "ep-light-mode-default-v1";
                  if (localStorage.getItem(migrationKey) !== "done") {
                    localStorage.setItem("ep-dashboard-theme", "light");
                    localStorage.setItem(migrationKey, "done");
                  }
                  var saved = localStorage.getItem("ep-dashboard-theme");
                  var lightModeOnlyPaths = ["/", "/about", "/contact", "/login"];
                  var isLightModeOnlyPage =
                    lightModeOnlyPaths.indexOf(pathname) !== -1;
                  document.documentElement.classList.toggle(
                    "dark",
                    !isLightModeOnlyPage && saved === "dark"
                  );
                } catch (_) {
                  document.documentElement.classList.remove("dark");
                }
              }());
            `,
          }}
        />
      </head>
      <body className="ecoprawn-root">
        <AuthModalProvider>
          <HomeScrollReset />
          <Outlet />
        </AuthModalProvider>
        <Scripts />
      </body>
    </html>
  );
}

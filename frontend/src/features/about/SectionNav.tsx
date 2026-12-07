import { useEffect, useState } from "react";

const ITEMS = [
  ["objectives", "Objectives"],
  ["systems", "Systems"],
  ["scope", "Scope"],
] as const;

export function SectionNav() {
  const [active, setActive] = useState<string>("objectives");

  useEffect(() => {
    const sections = ITEMS.map(([id]) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const updateActiveSection = () => {
      const activationPoint = window.innerHeight * 0.4;
      let currentSection = sections[0]?.id ?? ITEMS[0][0];

      for (const section of sections) {
        if (section.getBoundingClientRect().top > activationPoint) break;
        currentSection = section.id;
      }

      setActive(currentSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-[64px] z-40 border-b border-[var(--ep-line)] bg-[color-mix(in_srgb,var(--ep-bg)_92%,transparent)] backdrop-blur-xl md:top-[66px]"
    >
      <div className="mx-auto flex max-w-[1200px] items-center gap-2 overflow-x-auto overscroll-x-contain px-4 py-2.5 sm:gap-3 sm:px-8 sm:py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {ITEMS.map(([id, label]) => {
          const isActive = active === id;

          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={isActive ? "location" : undefined}
              className={`inline-flex min-h-10 shrink-0 items-center justify-center rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:px-5 sm:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ep-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ep-bg)] ${
                isActive
                  ? "border-[#05545e] bg-[#05545e] text-white shadow-[0_6px_16px_-10px_rgba(5,84,94,0.8)]"
                  : "border-[#526f78] bg-[#e4f0f2] text-[#12323a] hover:border-[#05545e] hover:bg-[#05545e] hover:!text-white"
              }`}
            >
              {label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
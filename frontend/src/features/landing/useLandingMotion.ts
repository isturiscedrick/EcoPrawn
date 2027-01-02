import { useEffect } from "react";

// Sections rise in on scroll, and [data-count] numbers count up once.
export function useLandingMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const blocks = document.querySelectorAll<HTMLElement>(".mx main .mx-section > .mx-wrap");
    const counts = document.querySelectorAll<HTMLElement>("[data-count]");
    const frames: number[] = [];

    const reveal = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-rise", "in");
        reveal.unobserve(target);
      }
    }, { rootMargin: "0px 0px -10% 0px" });

    const counter = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        counter.unobserve(target);
        const el = target as HTMLElement;
        const end = Number(el.dataset.count);
        let start: number | undefined;
        const tick = (now: number) => {
          start ??= now;
          const progress = Math.min((now - start) / 900, 1);
          el.textContent = String(Math.round(end * progress));
          if (progress < 1) frames.push(requestAnimationFrame(tick));
        };
        frames.push(requestAnimationFrame(tick));
      }
    });

    blocks.forEach((el) => {
      if (el.getBoundingClientRect().top <= window.innerHeight) return;
      el.dataset.rise = "wait";
      reveal.observe(el);
    });
    counts.forEach((el) => counter.observe(el));

    return () => {
      reveal.disconnect();
      counter.disconnect();
      frames.forEach(cancelAnimationFrame);
      blocks.forEach((el) => delete el.dataset.rise);
      counts.forEach((el) => (el.textContent = el.dataset.count ?? ""));
    };
  }, []);
}
"use client";

import { useEffect } from "react";

// Leave markup visible before hydration, with JS off and during anchor jumps.
export default function SectionReveals() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;
    const targets = document.querySelectorAll<HTMLElement>(
      "#inhalt :is(.cs-section h2, .cs-work > article, .cs-service, .cs-steps > li, .cs-prices > article, .cs-addon-grid > article)"
    );
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (entry.boundingClientRect.top < 0 || entry.target.matches(":focus-within, :target")) continue;
        entry.target.classList.add("cs-revealed");
      }
    });
    for (const target of targets) {
      if (target.getBoundingClientRect().top >= window.innerHeight) observer.observe(target);
    }
    function stop() {
      observer.disconnect();
      targets.forEach(target => target.classList.remove("cs-revealed"));
    }
    motion.addEventListener("change", stop, { once: true });
    return () => {
      motion.removeEventListener("change", stop);
      stop();
    };
  }, []);
  return null;
}

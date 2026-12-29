"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

// Keep the native summary (including keyboard support and the no-JS fallback).
export default function Disclosure({ title, children, className }: {
  title: string; children: ReactNode; className?: string;
}) {
  const running = useRef<Animation | null>(null);
  function toggle(event: MouseEvent<HTMLElement>) {
    const details = event.currentTarget.parentElement as HTMLDetailsElement;
    const body = event.currentTarget.nextElementSibling as HTMLElement;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !body.animate) return;
    event.preventDefault();

    // Read the current frame before interrupting a rapid second click.
    const opening = !details.open || details.hasAttribute("data-closing");
    const start = details.open ? body.getBoundingClientRect().height : 0;
    const opacity = details.open ? getComputedStyle(body).opacity : "0";
    running.current?.cancel();
    details.open = true;
    details.toggleAttribute("data-closing", !opening);
    const end = opening ? body.scrollHeight : 0;
    const animation = body.animate([
      { height: start + "px", opacity, overflow: "hidden" },
      { height: end + "px", opacity: opening ? 1 : 0, overflow: "hidden" },
    ], { duration: opening ? 280 : 220, fill: "forwards", easing: "cubic-bezier(.22,.7,.25,1)" });
    running.current = animation;
    const finish = () => animation.finish();
    motion.addEventListener("change", finish, { once: true });
    animation.oncancel = () => motion.removeEventListener("change", finish);
    animation.onfinish = () => {
      motion.removeEventListener("change", finish);
      if (running.current !== animation) return;
      running.current = null;
      details.open = opening;
      details.removeAttribute("data-closing");
      animation.cancel(); // Return to intrinsic sizing after both directions.
    };
  }
  return (
    <details className={className}>
      <summary onClick={toggle}>{title}</summary>
      <div className="cs-disclosure-body">{children}</div>
    </details>
  );
}

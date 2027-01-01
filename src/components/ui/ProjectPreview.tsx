"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/projects";

export default function ProjectPreview() {
  const panel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = panel.current;
    if (!element || projects.length < 2) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPlaying(!reduced.matches);
    syncMotion();
    reduced.addEventListener("change", syncMotion);

    // Only rotate while it is actually on screen.
    let onScreen = false;
    const syncVisibility = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting && entry.intersectionRatio >= 0.3;
      syncVisibility();
    }, { threshold: 0.3 });
    observer.observe(element);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
      reduced.removeEventListener("change", syncMotion);
    };
  }, []);

  useEffect(() => {
    if (projects.length < 2 || !playing || !visible || hovered) return;
    const timer = window.setInterval(() => {
      setActive(i => (i + 1) % projects.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [playing, visible, hovered]);

  const current = projects[active];

  return (
    <div className="cs-showcase" ref={panel} data-moving={playing && visible && !hovered} role="group" aria-label="Projektvorschau">
      <a className="cs-window" href={current.url} target="_blank" rel="noopener noreferrer"
        aria-label={current.kind + " · " + current.title + " in einem neuen Tab öffnen"}
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        onFocus={() => setPlaying(false)}>
        <span className="cs-chrome" aria-hidden="true">
          <i /><i /><i />
          <span className="cs-preview-title">
            {projects.map((project, index) => (
              <span key={project.key} data-current={active === index}>{project.kind} · {project.title}</span>
            ))}
          </span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 19 19 5M6 5h13v13" />
          </svg>
        </span>
        <span className="cs-frame">
          {projects.map((project, index) => (
            <Image key={project.url} src={project.image} alt={active === index ? project.alt : ""} priority={index === 0} data-current={active === index}
              fetchPriority={index === 0 ? "high" : "low"}
              width={1520} height={855} sizes="(max-width: 760px) 90vw, (max-width: 1350px) 44vw, 560px"
              unoptimized={process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1"} />
          ))}
        </span>
      </a>
      {projects.length > 1 && <div className="cs-preview-controls">
        {projects.map((project, index) => (
          <button key={project.url} type="button" aria-label={project.title + " anzeigen"} title={project.title} aria-pressed={active === index}
            onFocus={() => setPlaying(false)}
            onClick={() => { setPlaying(false); setActive(index); }}>
            {String(index + 1).padStart(2, "0")}
          </button>
        ))}
        <button type="button" className="cs-play" onClick={() => setPlaying(value => !value)}
          aria-label={playing ? "Automatischen Wechsel pausieren" : "Automatischen Wechsel starten"}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M4 2.5 13 8l-9 5.5Z" />}
          </svg>
        </button>
      </div>}
    </div>
  );
}

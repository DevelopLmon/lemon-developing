"use client";

import LinkArrow from "@/components/ui/LinkArrow";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { projects } from "@/lib/projects";

type Project = (typeof projects)[number];

function Phone({ project, enlarged = false }: { project: Project; enlarged?: boolean }) {
  if (!project.phone) return null;
  return (
    <span className="cs-device">
      <Image className="cs-screen" src={project.phone} alt={project.phoneAlt ?? ("Mobile Ansicht von " + project.title)}
        width={780} height={1624} sizes={enlarged ? "(max-width: 385px) 78vw, 300px" : "(max-width: 760px) 22vw, (max-width: 1350px) 13vw, 156px"}
        unoptimized={process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1"} />
    </span>
  );
}

export default function Portfolio() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [mobile, setMobile] = useState(false);
  const touch = useRef<{x:number; y:number} | null>(null);
  const gallery = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  const running = playing && visible && !hover && !focused && !open;
  useEffect(() => {
    const node = gallery.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    let onScreen = false;
    const check = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.intersectionRatio >= 0.3;
      check();
    }, { threshold: 0.3 });
    observer.observe(node);
    document.addEventListener("visibilitychange", check);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", check);
      motion.removeEventListener("change", sync);
    };
  }, []);
  const selected = projects[index];
  function move(delta: number) {
    setIndex(i => (i + delta + projects.length) % projects.length);
    setMobile(false);
  }
  return (
    <section ref={gallery} className="cs-section cs-first cs-gallery" id="portfolio" aria-labelledby="gallery-title">
      <div className="cs-wrap">
        <div className="cs-gallery-top">
          <h2 id="gallery-title">Projekte</h2>
          <div className="cs-gallery-nav" onKeyDown={e => {
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
              e.preventDefault();
              move(e.key === "ArrowLeft" ? -1 : 1);
            }
          }}>
            <span aria-live={running ? "off" : "polite"} aria-atomic="true">
              {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              <span className="sr-only"> – {selected.title}, {selected.type}</span>
            </span>
            {[-1, 1].map(step => (
              <button key={step} type="button" onClick={() => move(step)}
                aria-label={step === 1 ? "Nächstes Projekt" : "Vorheriges Projekt"}>
                <LinkArrow direction="right"/>
              </button>
            ))}
          </div>
        </div>
        <div className="cs-slides"
          onPointerEnter={e => { if (e.pointerType === "mouse") setHover(true); }}
          onPointerLeave={() => setHover(false)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onTouchStart={e => {
            const t = e.touches[0];
            touch.current = e.touches.length === 1 ? {x:t.clientX,y:t.clientY} : null;
          }}
          onTouchCancel={() => {touch.current = null;}}
          onTouchEnd={e => {
            const start = touch.current;
            touch.current = null;
            if (!start || e.touches.length) return;
            const t = e.changedTouches[0], dx = t.clientX - start.x;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(t.clientY - start.y) * 1.6)
              move(dx < 0 ? 1 : -1);
          }}>
          {projects.map((project, i) => (
            <article key={project.key} aria-hidden={i !== index} inert={i !== index}>
              <button type="button" className="cs-shot" aria-haspopup="dialog"
                aria-label={project.title + " vergrößern"} onClick={() => { setMobile(false); setOpen(true); dialog.current?.showModal(); }}>
                <Image src={project.image} alt={project.alt} width={1200} height={750}
                  sizes="(max-width: 700px) 92vw, 430px" unoptimized={process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1"} />
                <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>
                </svg>
              </button>
              <div className="cs-gallery-copy">
                <p className="cs-kicker">Demo · {project.type}</p>
                <h3>{project.title}</h3>
                <p>{project.goal}</p>
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  Live-Demo ansehen<span className="sr-only"> – {project.title} im neuen Tab</span> <LinkArrow/>
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="cs-timeline" role="group" aria-label="Projekt wählen">
          {projects.map((project, i) => (
            <button type="button" key={project.key} aria-label={project.title + " anzeigen"}
              title={project.title} aria-pressed={i === index} onClick={() => move(i - index)}>
              <span>{i === index && <i key={index} data-playing={playing}
                style={{animationPlayState: running ? "running" : "paused"}}
                onAnimationEnd={() => { if (running) move(1); }} />}</span>
            </button>
          ))}
          <button type="button" className="cs-toggle" onClick={() => setPlaying(v => !v)}
            aria-label={playing ? "Projektwechsel pausieren" : "Projektwechsel starten"}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              {playing ? <path d="M3 2h3v12H3zm7 0h3v12h-3z"/> : <path d="M4 2l10 6-10 6z"/>}
            </svg>
          </button>
        </div>
        <p className="cs-demo-note">Konzeptprojekte von CoreSites Studio · Buchungen und Anfragen sind simuliert.</p>
      </div>
      <dialog onClose={() => setOpen(false)} ref={dialog} className="cs-lightbox" aria-labelledby="project-title" onClick={e => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}>
        <div>
          <div className="cs-dialog-bar">
            <h3 id="project-title">{selected.title}</h3>
            <button type="button" onClick={() => dialog.current?.close()}>Schließen</button>
          </div>
          <div className="cs-views">
            {selected.phone ? <>
            <button type="button" aria-pressed={!mobile} onClick={() => setMobile(false)}>Desktop</button>
            <button type="button" aria-pressed={mobile} onClick={() => setMobile(true)}>Smartphone</button>
            </> : <a className="cs-service-link" href={selected.url} target="_blank" rel="noopener noreferrer">Live-Demo ansehen <LinkArrow /></a>}
          </div>
          <div className="cs-stage-view">
            {mobile ? <Phone project={selected} enlarged/> :
              <Image key={selected.key} unoptimized src={selected.image} alt={selected.alt} width={1520} height={855} />}
          </div>
          <p className="cs-gallery-detail">{selected.feature}</p>
        </div>
      </dialog>
    </section>
  );
}

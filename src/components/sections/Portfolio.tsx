"use client";

import LinkArrow from "@/components/ui/LinkArrow";
import { useRef, useState } from "react";
import Image from "next/image";
import Disclosure from "@/components/ui/Disclosure";
import { projects } from "@/lib/projects";

type Project = (typeof projects)[number];

// Responsive layout studies built from the existing project imagery.
// These are deliberately labelled separately from the desktop captures.
function Phone({ project }: { project: Project }) {
  const pizza = project.key === "allegria";
  return <span className="cs-device" data-project={project.key} role="img"
    aria-label={"Mobile Layoutstudie für " + project.title}>
    <span className="cs-screen" style={{ backgroundImage: `url(${project.image})` }}>
      <span className="cs-mob-bar">{pizza ? "Allegria" : "Bademühlen"} <i /></span>
      {pizza ? <span className="cs-pizza">
        <small>RISTORANTE ITALIANO</small><strong>Authentische Pizza<br/><em>wie in Neapel</em></strong>
        <span>Tisch reservieren</span><span>Speisekarte ansehen</span>
      </span> : <span className="cs-village">
        <strong>Willkommen in<br/>Bademühlen</strong>
        <span>Über Bademühlen</span>
        <span>{["Ortschaft","Geschichte","Natur","Veranstaltungen"].map(x => <i key={x}>{x}</i>)}</span>
      </span>}
    </span>
  </span>;
}

export default function Portfolio() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(projects[0]);
  const [mobile, setMobile] = useState(false);
  return (
    <section className="cs-section cs-first" id="portfolio" aria-labelledby="gallery-title">
      <div className="cs-wrap">
        <p className="cs-kicker">Projekte</p>
        <h2 id="gallery-title">Zwei Demos aus der Region</h2>
        <div className="cs-work">
          {projects.map(project => (
            <article key={project.key}>
              <div className="cs-project-cover">
                <span className="cs-window">
                  <span className="cs-chrome" aria-hidden="true">
                    <i /><i /><i /><span>Demo · {project.type}</span>
                  </span>
                  <span className="cs-frame">
                    <Image src={project.image} alt={project.alt} width={955} height={540}
                      unoptimized={process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1"}
                      sizes="(max-width: 760px) 94vw, (max-width: 1310px) 46vw, 584px" />
                  </span>
                </span>
                <Phone project={project}/>
                <button type="button" className="cs-open-project" aria-haspopup="dialog"
                  aria-label={project.title + " vergrößern"} onClick={() => {
                    setSelected(project); setMobile(false); dialog.current?.showModal();
                  }}>
                  <span className="cs-zoom" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <circle cx="10" cy="10" r="7" /><path d="M15 15L22 22M6 10h8M10 6v8"/>
                    </svg>
                  </span>
                </button>
              </div>
              <div className="cs-worktitle">
                <h3>{project.title}</h3>
                <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={"Demo öffnen für " + project.title}>Demo öffnen <LinkArrow /></a>
              </div>
              <p>{project.goal}</p>
              <Disclosure className="cs-case" title="Einblick ins Projekt">
                <p>{project.feature}</p>
                <button className="cs-service-link" type="button" aria-haspopup="dialog"
                  onClick={() => {setSelected(project); setMobile(true); dialog.current?.showModal();}}>
                  Mobile Layoutstudie ansehen
                </button>
              </Disclosure>
            </article>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="cs-lightbox" aria-labelledby="project-title" onClick={e => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}>
        <div>
          <div className="cs-dialog-bar">
            <h3 id="project-title">{selected.title}</h3>
            <button type="button" onClick={() => dialog.current?.close()}>Schließen</button>
          </div>
          <div className="cs-views">
            <button type="button" aria-pressed={!mobile} onClick={() => setMobile(false)}>Desktop</button>
            <button type="button" aria-pressed={mobile} onClick={() => setMobile(true)}>Mobile Layoutstudie</button>
          </div>
          <div className="cs-stage-view">
            {mobile ? <Phone project={selected}/> :
              <Image unoptimized src={selected.large} alt={selected.alt} width={1911} height={1080} />}
          </div>
        </div>
      </dialog>
    </section>
  );
}

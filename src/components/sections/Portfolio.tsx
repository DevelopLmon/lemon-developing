"use client";

import LinkArrow from "@/components/ui/LinkArrow";
import { useRef, useState } from "react";
import Image from "next/image";
import Disclosure from "@/components/ui/Disclosure";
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
  const [selected, setSelected] = useState(projects[0]);
  const [mobile, setMobile] = useState(false);
  return (
    <section className="cs-section cs-first" id="portfolio" aria-labelledby="gallery-title">
      <div className="cs-wrap">
        <p className="cs-kicker">Projekte</p>
        <h2 id="gallery-title">Websites zum Ausprobieren</h2>
        <p className="cs-demo-note">Eigene Konzeptprojekte von CoreSites Studio. Du kannst alle Abläufe testen. Buchungen und Anfragen werden nur simuliert.</p>
        <div className="cs-work">
          {projects.map(project => (
            <article key={project.key} data-wide={!project.phone}>
              <div className="cs-project-cover">
                <span className="cs-window">
                  <span className="cs-chrome" aria-hidden="true">
                    <i /><i /><i /><span>{project.kind} · {project.type}</span>
                  </span>
                  <span className="cs-frame">
                    <Image src={project.image} alt={project.alt} width={1520} height={855}
                      unoptimized={process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1"}
                      sizes="(max-width: 760px) 94vw, (max-width: 1310px) 50vw, 660px" />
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
              <div className="cs-project-copy">
                <div className="cs-worktitle">
                  <h3>{project.title}</h3>
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    {project.kind === "Demo" ? "Live-Demo ansehen" : "Projekt öffnen"}
                    <span className="sr-only"> – {project.title} in einem neuen Tab</span>{" "}<LinkArrow />
                  </a>
                </div>
                <p>{project.goal}</p>
                <Disclosure className="cs-case" title="Einblick ins Projekt">
                  <p>{project.feature}</p>
                  {project.phone && <button className="cs-service-link" type="button" aria-haspopup="dialog"
                    onClick={() => {setSelected(project); setMobile(true); dialog.current?.showModal();}}>
                    Smartphone-Ansicht vergrößern
                  </button>}
                </Disclosure>
              </div>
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
            {selected.phone ? <>
            <button type="button" aria-pressed={!mobile} onClick={() => setMobile(false)}>Desktop</button>
            <button type="button" aria-pressed={mobile} onClick={() => setMobile(true)}>Smartphone</button>
            </> : <a className="cs-service-link" href={selected.url} target="_blank" rel="noopener noreferrer">Live-Demo ansehen <LinkArrow /></a>}
          </div>
          <div className="cs-stage-view">
            {mobile ? <Phone project={selected} enlarged/> :
              <Image key={selected.key} unoptimized src={selected.image} alt={selected.alt} width={1520} height={855} />}
          </div>
        </div>
      </dialog>
    </section>
  );
}

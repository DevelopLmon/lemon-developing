"use client";

import { useRef, useState } from "react";
import Image from "next/image";

const projects = [
  {
    title: "Pizzeria Allegria",
    type: "Gastronomie",
    body: "Was gibt’s heute und wie erreiche ich das Restaurant? Die Speisekarte und der Kontakt sind mit wenigen Klicks erreichbar.",
    url: "https://pizzeria-allegria.vercel.app/",
    image: "/portfolio/allegria.jpg",
    alt: "Startseite der Pizzeria Allegria mit großer Pizzaaufnahme",
  },
  {
    title: "Bademühlen",
    type: "Dorfleben",
    body: "Der Veranstaltungskalender zeigt, was im Dorf ansteht. Besucher können auf der Karte nachsehen, wo sie hinmüssen.",
    url: "https://www.bademuehlen.com",
    image: "/portfolio/bademuehlen.jpg",
    alt: "Startseite von Bademühlen mit Blick über den Mühlenteich",
  },
];

export default function Portfolio() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(projects[0]);

  return (
    <section className="cs-section cs-first" id="portfolio" aria-labelledby="gallery-title">
      <div className="cs-wrap">
        <h2 id="gallery-title">Projekte aus der Region</h2>
        <div className="cs-work">
          {projects.map(project => (
            <article key={project.title}>
              <button type="button" className="cs-open-project" aria-haspopup="dialog"
                aria-label={project.title + " vergrößern"} onClick={() => {
                  setSelected(project);
                  dialog.current?.showModal();
                }}>
                <span className="cs-window">
                  <span className="cs-chrome" aria-hidden="true">
                    <i /><i /><i /><span>{project.type} · Zeven</span>
                  </span>
                  <span className="cs-frame">
                    <Image src={project.image} alt={project.alt} width={955} height={540}
                      unoptimized={process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1"}
                      sizes="(max-width: 760px) 94vw, (max-width: 1310px) 46vw, 584px" />
                  </span>
                </span>
                <span className="cs-zoom" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="10" cy="10" r="7" /><path d="M15 15L22 22M6 10h8M10 6v8"/>
                  </svg>
                </span>
              </button>
              <div className="cs-worktitle">
                <h3>{project.title}</h3>
                <a href={project.url} target="_blank" rel="noopener noreferrer">Website öffnen</a>
              </div>
              <p>{project.body}</p>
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
          <Image unoptimized src={selected.image} alt={selected.alt} width={1911} height={1080} />
        </div>
      </dialog>
    </section>
  );
}

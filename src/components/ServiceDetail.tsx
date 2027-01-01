import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { detailPage, serviceSlugs, type ServiceSlug } from "@/lib/servicePages";
import { getPrices } from "@/lib/studioPrices";
import { euro } from "@/lib/offers";
import { studio, taxNotice } from "@/lib/studio";
import "@/app/studio.css";
import "@/app/service-detail.css";

export default async function ServiceDetail({ slug }: { slug: ServiceSlug }) {
  const page = detailPage(slug);
  const prices = await getPrices();
  const packages = [
    { name: "Starter", price: prices.starter, summary: "Eine Seite für Handy und PC, Kontaktformular und ein Monat Support." },
    { name: "Pro", price: prices.pro, summary: "Bis zu acht Seiten, vereinbarte Inhaltsbearbeitung und drei Monate Support." },
    { name: "Premium", price: prices.premium, summary: "Individueller Umfang, vereinbarte Funktionen und zwölf Monate Wartung." },
  ];
  return (
    <div className="studio cs-detail" id="start">
      <a href="#inhalt" className="cs-skip">Zum Inhalt</a>
      <Navbar homeHref="/" />
      <main id="inhalt" tabIndex={-1}>
        <section className="detail-hero" aria-labelledby="detail-title">
          <div className="cs-wrap">
            <nav className="detail-breadcrumb" aria-label="Brotkrumennavigation">
              <a href="/">Startseite</a><span aria-hidden="true">/</span><a href="/#services">Leistungen</a><span aria-hidden="true">/</span><span aria-current="page">{page.nav}</span>
            </nav>
            <div className="detail-hero-grid">
              <div>
                <p className="cs-kicker">{page.kicker}</p>
                <h1 id="detail-title">{page.h1}</h1>
                <p className="cs-lead">{page.lead}</p>
                <div className="cs-buttons">
                  <a className="cs-button" href="/#kontakt">Projekt anfragen</a>
                  <a className="cs-button cs-outline" href={page.secondary[1]}>{page.secondary[0]}</a>
                </div>
              </div>
              <aside className="detail-offer" aria-label="Preis und Kontakt">
                <p className="detail-offer-label">{page.priceLabel}</p>
                <div className="cs-price">ab <strong>{euro(prices[page.priceKey])}</strong> {page.priceUnit}</div>
                <p>Der verbindliche Preis richtet sich nach dem vereinbarten Umfang und steht in deinem individuellen Angebot.</p>
                <div className="detail-contact">
                  <strong>Direkt mit {studio.owner}</strong>
                  <span>Kostenloses Erstgespräch</span>
                  <a className="cs-inline-link" href={"mailto:" + studio.email}>{studio.email}</a>
                </div>
                <p className="cs-caption">{taxNotice}</p>
              </aside>
            </div>
          </div>
        </section>

        <section className="cs-section" aria-labelledby="detail-benefits">
          <div className="cs-wrap">
            <h2 id="detail-benefits">{page.sectionTitle}</h2>
            <p className="cs-lead detail-intro">{page.sectionIntro}</p>
            <div className="detail-grid">
              {page.cards.map(([heading, body]) => (
                <article className="detail-card" key={heading}><h3>{heading}</h3><p>{body}</p></article>
              ))}
            </div>
          </div>
        </section>

        {page.showPackages && <section className="cs-section" aria-labelledby="detail-packages">
          <div className="cs-wrap">
            <h2 id="detail-packages">Website-Pakete im Überblick</h2>
            <div className="detail-grid">
              {packages.map((item) => <article className={"detail-card" + (item.name === "Pro" ? " detail-recommended" : "")} key={item.name}>
                <h3>{item.name}</h3><div className="cs-price">ab <strong>{euro(item.price)}</strong> einmalig</div><p>{item.summary}</p>
                <a className="cs-inline-link" href="/#pakete">Alle Paketdetails ansehen</a>
              </article>)}
            </div>
            <p className="cs-caption">Alle Preise sind Startpreise. {taxNotice} Domain- und Hostingkosten sind separat zu berücksichtigen.</p>
          </div>
        </section>}

        <section className="cs-section" aria-labelledby="detail-process">
          <div className="cs-wrap">
            <h2 id="detail-process">{page.processTitle}</h2>
            <ol className="detail-steps">
              {page.steps.map(([heading, body]) => <li className="detail-card" key={heading}><h3>{heading}</h3><p>{body}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="cs-section" aria-labelledby="detail-faq">
          <div className="cs-wrap detail-faq">
            <h2 id="detail-faq">Häufige Fragen</h2>
            <div>
              {page.faqs.map(([question, answer]) => <details key={question}>
                <summary>{question}</summary><p>{answer}</p>
              </details>)}
            </div>
          </div>
        </section>
        <section className="cs-section" aria-labelledby="detail-related">
          <div className="cs-wrap">
            <h2 id="detail-related">Weitere Leistungen</h2>
            <div className="detail-grid">
              {serviceSlugs.filter((other) => other !== slug).map((other) => {
                const item = detailPage(other);
                return <a className="detail-card detail-related" href={"/" + other} key={other}><h3>{item.nav}</h3><p>{item.description}</p></a>;
              })}
            </div>
          </div>
        </section>
        <section className="cs-section" aria-labelledby="detail-cta">
          <div className="cs-wrap detail-cta">
            <div><h2 id="detail-cta">{page.cta}</h2><p>Erzähl mir, was du vorhast. Wir klären im kostenlosen Erstgespräch, welche Lösung zu deinem Betrieb passt.</p></div>
            <a className="cs-button" href="/#kontakt">Erstgespräch anfragen</a>
          </div>
        </section>
      </main>
      <Footer homeHref="/" />
    </div>
  );
}

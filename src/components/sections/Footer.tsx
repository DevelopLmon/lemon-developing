import { Brand } from "./Navbar";

export default function Footer() {
  const preview = process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "1";
  return (
    <footer className="cs-footer">
      <div className="cs-wrap">
        <Brand />
        <span>© {new Date().getFullYear()} CoreSites Studio</span>
        <nav aria-label="Rechtliches">
          <a href={preview ? "/impressum.html" : "/impressum"}>Impressum</a>
          <a href={preview ? "/datenschutz.html" : "/datenschutz"}>Datenschutz</a>
        </nav>
      </div>
    </footer>
  );
}

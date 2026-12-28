import About from "@/components/sections/About";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import "./studio.css";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import HowItWorks from "@/components/sections/HowItWorks";
import Pricing from "@/components/sections/Pricing";
import Extras from "@/components/sections/Extras";
import { getPrices } from "@/lib/studioPrices";
import Finn from "@/components/sections/Finn";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import { onlineEnabled } from "@/lib/finnOnline";
import { InquiryProvider } from "@/components/sections/InquiryProvider";

export default async function Home() {
  const prices = await getPrices();

  return (
    <div className="studio" id="start">
      <a href="#inhalt" className="cs-skip">Zum Inhalt</a>
      <Navbar />
      <main id="inhalt">
        <InquiryProvider prices={prices}>
          <Hero starter={prices.starter} />
          <Portfolio />
          <Services />
          <About />
          <HowItWorks />
          <Pricing />
          <Extras />
          <Finn online={onlineEnabled()} />
          <FAQ care={prices.care} />
          <Contact />
        </InquiryProvider>
      </main>
      <Footer />
    </div>
  );
}

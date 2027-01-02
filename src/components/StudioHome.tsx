import SectionReveals from "@/components/ui/SectionReveals";
import { siteUrl, studio } from "@/lib/studio";
import About from "@/components/sections/About";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import "@/app/studio.css";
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

export default async function StudioHome({ customerView = false }:{customerView?:boolean}) {
  const prices = await getPrices();

  const schema = {
    "@context":"https://schema.org", "@type":"Organization", "@id":siteUrl+"/#studio", name:studio.name,
    description:"Webdesign, KI-Chatbots und persönliche Website-Betreuung für Betriebe in Zeven und Umgebung.",
    url:siteUrl, logo:siteUrl+"/coresites-studio.svg", image:siteUrl+"/opengraph-image",
    telephone:studio.phone, email:studio.email, areaServed:"Zeven und Umgebung",
    founder:{"@type":"Person",name:studio.owner},
    address:{"@type":"PostalAddress",streetAddress:studio.street,addressLocality:studio.city,postalCode:studio.postcode,addressCountry:"DE"},
    hasOfferCatalog:{
      "@type":"OfferCatalog", name:"Websites, digitale Assistenten und Betreuung",
      itemListElement:[
        ["Website Starter",prices.starter],["Website Pro",prices.pro],["Website Premium",prices.premium],
        ["Finn einrichten",prices.chatbot],["Monatliche Betreuung",prices.care],
      ].map(([name,minPrice])=>({"@type":"Offer",itemOffered:{"@type":"Service",name},
        priceSpecification:{"@type":"PriceSpecification",minPrice,priceCurrency:"EUR"}})),
    },
  };
  return (
    <div className="studio" id="start">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":[schema,{"@type":"WebSite","@id":siteUrl+"/#website",url:siteUrl+"/",name:studio.name,inLanguage:"de-DE",publisher:{"@id":schema["@id"]}}]}).replace(/</g,"\\u003c")}} />
      <a href="#inhalt" className="cs-skip">Zum Inhalt</a>
      <Navbar />
      <main id="inhalt" tabIndex={-1}>
        <InquiryProvider prices={prices}>
          <Hero starter={prices.starter} />
          <Portfolio />
          <Services showServicePages={!customerView} />
          <About />
          <HowItWorks />
          <Pricing />
          <Extras />
          <Finn online={onlineEnabled()} customerView={customerView} />
          <FAQ care={prices.care} />
          <Contact customerView={customerView} />
        </InquiryProvider>
      </main>
      <Footer showServicePages={!customerView} />
      <SectionReveals />
    </div>
  );
}

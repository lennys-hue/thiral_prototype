import ScrollProgress from "@/components/ScrollProgress";
import RevealRunner from "@/components/RevealRunner";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { TrustBar, Certifications } from "@/components/TrustBar";
import ProductGateway from "@/components/ProductGateway";
import Pillars from "@/components/Pillars";
import Series from "@/components/Series";
import PersonaSelector from "@/components/PersonaSelector";
import Teasers from "@/components/Teasers";
import Faq from "@/components/Faq";
import Newsletter from "@/components/Newsletter";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import MobileCta from "@/components/MobileCta";
import CursorGlow from "@/components/CursorGlow";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <RevealRunner />
      <CursorGlow />
      <Header />

      <main id="main-content">
        <Hero />
        <TrustBar />
        <Certifications />
        <ProductGateway />

        <div className="wrap">
          <div className="divider" />
        </div>

        <Pillars />
        <Series />
        <PersonaSelector />

        <div className="wrap">
          <div className="divider" />
        </div>

        <Teasers />
        <Faq />
        <Newsletter />
        <FinalCta />
      </main>

      <Footer />
      <MobileCta />
    </>
  );
}

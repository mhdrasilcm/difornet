import Warp from "@/components/Warp";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import ClipStage from "@/components/ClipStage";
import Say from "@/components/Say";
import Process from "@/components/Process";
import Works from "@/components/Works";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";

export default function Home() {
  return (
    <>
      <Warp />
      <a href="#top" className="skip">
        Skip to content
      </a>
      <Header />
      <main id="top" className="main">
        <Hero />
        <Services />
        <Say />
        <ClipStage />
        <Process />
        <Works />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}

import Warp from "@/components/Warp";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Celebrate from "@/components/Celebrate";
import ClipStage from "@/components/ClipStage";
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
        <Marquee />
        <Services />
        <Celebrate />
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

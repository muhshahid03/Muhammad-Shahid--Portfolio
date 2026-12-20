import { DetailProvider } from "@/components/DetailDialog";
import Topbar from "@/components/Topbar";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { ToTopButtons } from "@/components/ToTop";
import PointerEffects from "@/components/PointerEffects";

export default function Home() {
  return (
    <>
      <div className="curtain" aria-hidden="true">
        <span>MSZ</span>
      </div>
      <div className="progress" aria-hidden="true"></div>

      <DetailProvider>
        <Topbar />

        <main id="top">
          <Hero />
          <Ticker />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Services />
          <Contact />
        </main>
      </DetailProvider>

      <Footer />
      <ToTopButtons />
      <PointerEffects />
    </>
  );
}

import { DetailProvider } from "@/components/DetailDialog";
import Topbar from "@/components/Topbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Process from "@/components/Process";
import ConnectGraph from "@/components/ConnectGraph";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { ToTopButtons } from "@/components/ToTop";
import Immersive from "@/components/Immersive";
import PulseGraph from "@/components/PulseGraph";
import { NAV } from "@/lib/data";

const NODES = [{ id: "top", label: "Home" }, ...NAV];

export default function Home() {
  return (
    <>
      <div className="curtain" aria-hidden="true">
        <span>MSZ</span>
      </div>
      <div className="progress" aria-hidden="true"></div>
      <Immersive />
      <PulseGraph nodes={NODES} />

      <DetailProvider>
        <Topbar />

        <main id="top">
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Process />
          <ConnectGraph />
          <Skills />
          <Services />
          <Contact />
        </main>
      </DetailProvider>

      <Footer />
      <ToTopButtons />
    </>
  );
}

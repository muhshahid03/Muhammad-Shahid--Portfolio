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
import Bridge from "@/components/Bridge";
import StoryThread from "@/components/StoryThread";

export default function Home() {
  return (
    <>
      <div className="curtain" aria-hidden="true">
        <span>MSZ</span>
      </div>
      <div className="progress" aria-hidden="true"></div>
      <Immersive />
      <StoryThread />

      <DetailProvider>
        <Topbar />

        <main id="top">
          <Hero />
          <Bridge from={1} />
          <About />
          <Bridge from={2} />
          <Projects />
          <Bridge from={3} />
          <Experience />
          <Bridge from={4} />
          <Process />
          <Bridge from={5} />
          <ConnectGraph />
          <Bridge from={6} />
          <Skills />
          <Bridge from={7} />
          <Services />
          <Bridge from={8} />
          <Contact />
        </main>
      </DetailProvider>

      <Footer />
      <ToTopButtons />
    </>
  );
}

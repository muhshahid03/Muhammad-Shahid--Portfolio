import { DetailProvider } from "@/components/DetailDialog";
import Topbar from "@/components/Topbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { ToTopButtons } from "@/components/ToTop";
import Immersive from "@/components/Immersive";
import AskGraph from "@/components/AskGraph";
import Architecture from "@/components/Architecture";
import Manifesto from "@/components/Manifesto";
import Lineage from "@/components/Lineage";
import MapSection from "@/components/MapSection";
import Stack from "@/components/Stack";
import Systems from "@/components/Systems";
import Stage from "@/components/Stage";
import Bridge from "@/components/Bridge";
import StoryThread from "@/components/StoryThread";

export default function Home() {
  return (
    <>
      <div className="curtain" aria-hidden="true">
        <i />
      </div>
      <div className="progress" aria-hidden="true"></div>
      <Immersive />
      <StoryThread />
      <Stage />

      <DetailProvider>
        <Topbar />

        <main id="top">
          <Hero />
          <Bridge from={1} />
          <Manifesto />
          <Bridge from={2} />
          <MapSection />
          <Bridge from={3} />
          <Lineage />
          <Bridge from={4} />
          <Stack />
          <Bridge from={5} />
          <Systems />
          <Bridge from={6} />
          <AskGraph />
          <Bridge from={7} />
          <Architecture />
          <Bridge from={8} />
          <Projects />
          <Bridge from={9} />
          <About />
          <Experience />
          <Bridge from={10} />
          <Services />
          <Bridge from={11} />
          <Skills />
          <Bridge from={12} />
          <Contact />
        </main>
      </DetailProvider>

      <Footer />
      <ToTopButtons />
    </>
  );
}

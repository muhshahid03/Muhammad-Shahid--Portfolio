import { DetailProvider } from "@/components/DetailDialog";
import Topbar from "@/components/Topbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Process from "@/components/Process";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { ToTopButtons } from "@/components/ToTop";
import Immersive from "@/components/Immersive";
import CubeStory from "@/components/CubeStory";
import { NAV } from "@/lib/data";

const CAPTIONS: Record<string, string> = {
  top: "Out of order: prices, stock and listings that don't match",
  about: "Every wrong value is a piece in the wrong place",
  projects: "Case studies: one move at a time",
  experience: "Practice: fewer wrong pieces with every move",
  process: "The 5C method: a fixed order that solves it",
  skills: "Tools: the moves I use",
  services: "Pick the layer you want fixed",
  contact: "Solved: every channel in sync",
};
const NODES = [{ id: "top", caption: CAPTIONS.top }, ...NAV.map((n) => ({ id: n.id, caption: CAPTIONS[n.id] }))];

export default function Home() {
  return (
    <>
      <div className="curtain" aria-hidden="true">
        <span>MSZ</span>
      </div>
      <div className="progress" aria-hidden="true"></div>
      <Immersive />
      <CubeStory nodes={NODES} />

      <DetailProvider>
        <Topbar />

        <main id="top">
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Process />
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

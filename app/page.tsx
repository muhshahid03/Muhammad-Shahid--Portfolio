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
import Manifesto from "@/components/Manifesto";
import Lineage from "@/components/Lineage";
import AskGraph from "@/components/AskGraph";
import Architecture from "@/components/Architecture";
import CubeStory from "@/components/CubeStory";
import Bridge from "@/components/Bridge";
import StoryThread from "@/components/StoryThread";

const NODES = [
  { id: "top", caption: "Out of order: prices, stock and listings that do not match" },
  { id: "manifesto", caption: "One wrong row puts a whole sale out of place" },
  { id: "connect", caption: "First, see where every product lives" },
  { id: "lineage", caption: "Then trace a wrong value back to its row" },
  { id: "process", caption: "The 5C method: a fixed order that solves it" },
  { id: "ask", caption: "Ask a question, follow the path" },
  { id: "structure", caption: "Four ideas hold the catalogue together" },
  { id: "projects", caption: "Proof: one move at a time" },
  { id: "about", caption: "The person making the moves" },
  { id: "services", caption: "Pick the layer you want fixed" },
  { id: "skills", caption: "The tools behind every move" },
  { id: "contact", caption: "Solved: every channel in sync" },
];

export default function Home() {
  return (
    <>
      <div className="curtain" aria-hidden="true">
        <span>MSZ</span>
      </div>
      <div className="progress" aria-hidden="true"></div>
      <Immersive />
      <StoryThread />
      <CubeStory nodes={NODES} />

      <DetailProvider>
        <Topbar />

        <main id="top">
          <Hero />
          <Bridge from={1} />
          <Manifesto />
          <Bridge from={2} />
          <ConnectGraph />
          <Bridge from={3} />
          <Lineage />
          <Bridge from={4} />
          <Process />
          <Bridge from={5} />
          <AskGraph />
          <Bridge from={6} />
          <Architecture />
          <Bridge from={7} />
          <Projects />
          <Bridge from={8} />
          <About />
          <Experience />
          <Bridge from={9} />
          <Services />
          <Bridge from={10} />
          <Skills />
          <Bridge from={11} />
          <Contact />
        </main>
      </DetailProvider>

      <Footer />
      <ToTopButtons />
    </>
  );
}

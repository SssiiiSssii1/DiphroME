import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experiments } from "@/components/experiments";
import { Hero } from "@/components/hero";
import { TagMarquee } from "@/components/marquee";
import { Nav } from "@/components/nav";
import { OpenSource } from "@/components/open-source";
import { Philosophy } from "@/components/philosophy";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { ScreenDrawingMode } from "@/components/screen-drawing-mode";
import { Writing } from "@/components/writing";
import { site } from "@/data/site";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" className="flex-1">
        <Hero />
        <TagMarquee />
        <About />
        <Projects />
        <Experiments />
        <OpenSource />
        <Skills />
        <Philosophy />
        <Writing />
        <Contact />
      </main>
      <footer className="border-t border-dashed border-line-strong">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-8 font-mono text-xs text-faint sm:px-8">
          <span>
            <span className="text-yellow">~/</span>
            {site.handle}
          </span>
          <span className="script text-[17px] text-chalk-3">
            software · philosophy of science
          </span>
        </div>
      </footer>
      <ScreenDrawingMode />
    </>
  );
}

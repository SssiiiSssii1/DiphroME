import Image from "next/image";
import { site } from "@/data/site";
import { openSourceProjects } from "@/data/open-source";
import { skillGroups } from "@/data/skills";
import { Reveal } from "./reveal";
import { SocialLinks } from "./social-links";
import { Stickers } from "./stickers";
import { Terminal, type TerminalEntry } from "./terminal";

const terminalEntries: TerminalEntry[] = [
  {
    id: "whoami",
    command: "whoami",
    lines: [site.name, site.role, site.location].filter(Boolean),
  },
  {
    id: "interests",
    command: "cat interests.md",
    lines: site.interests.map((interest) => `- ${interest}`),
  },
  {
    id: "open-source",
    command: "ls open-source/",
    lines: openSourceProjects.map(
      (project) => `- ${project.name}${project.note ? ` — ${project.note}` : ""}`,
    ),
  },
  {
    id: "skills",
    command: "ls skills/",
    lines: skillGroups.map(
      (group) => `${group.title.padEnd(18)} ${group.items.join(", ")}`,
    ),
  },
  {
    id: "contact",
    command: "cat contact.txt",
    lines: site.links.map((link) => `${link.label.toLowerCase()}  ${link.href}`),
  },
];

const nameWords = site.name.split(" ");
const nameLineOne = nameWords.slice(0, 2).join(" ");
const nameLineTwo = nameWords.slice(2).join(" ");

const [beforeSource, afterSource] = site.tagline.split("open source");

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative">
      <div className="mx-auto grid w-full max-w-5xl gap-12 px-5 pb-14 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-x-14 lg:gap-y-8 lg:pb-20">
        <div className="min-w-0">
          <p data-sticker-obstacle className="eyebrow">
            <span className="dot" aria-hidden="true" />
            {site.role}
          </p>

          <h1
            id="hero-heading"
            data-sticker-obstacle
            className="hero-name chalk-glow mt-4"
          >
            <span className="l1">{nameLineOne}</span>
            <br />
            <span className="l2">
              {nameLineTwo}
              <svg
                className="squiggle"
                viewBox="0 0 300 16"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M3 11 q18 -9 36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0" />
              </svg>
            </span>
          </h1>

          <p data-sticker-obstacle className="lede mt-8 max-w-[47ch]">
            {afterSource !== undefined ? (
              <>
                {beforeSource}
                <span className="circled">
                  open source
                  <svg
                    viewBox="0 0 140 40"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M8 22 C6 8 42 3 74 4 C112 5 136 12 133 22 C130 33 96 38 66 37 C34 36 10 33 8 22 C7 17 12 12 18 9" />
                  </svg>
                </span>
                {afterSource}
              </>
            ) : (
              site.tagline
            )}
          </p>

          <ul data-sticker-obstacle className="tags mt-7">
            {site.focus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div data-sticker-obstacle className="mt-8">
            <SocialLinks />
          </div>
        </div>

        <Reveal
          delay={120}
          className="relative flex flex-col gap-7 pt-2 lg:col-start-2"
        >
          <svg
            className="doodle drift absolute -top-1 left-0 h-12 w-24 opacity-90"
            viewBox="0 0 96 46"
            aria-hidden="true"
          >
            <path d="M14 40 C2 40 2 28 12 27 C12 16 26 12 32 20 C36 10 54 8 58 20 C72 16 84 26 78 34 C88 36 86 40 78 40 Z" />
          </svg>

          <figure data-sticker-obstacle className="photo mt-8">
            <span className="tape tl" aria-hidden="true" />
            <span className="tape tr" aria-hidden="true" />
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/icarus.jpeg"
                alt="Icarus illustration"
                fill
                sizes="(min-width: 1024px) 22rem, (min-width: 640px) 24rem, 82vw"
                priority
                className="object-cover"
                style={{ objectPosition: "42% 76%" }}
              />
            </div>
            <figcaption>{site.handle}@portfolio</figcaption>
          </figure>

          <div data-sticker-obstacle className="relative w-full">
            <svg
              className="doodle stroke-y drift absolute -top-9 left-1 h-11 w-[70px]"
              viewBox="0 0 70 44"
              aria-hidden="true"
            >
              <path d="M5 5 C9 25 24 37 48 35" strokeDasharray="3 4" />
              <path d="M39 27 l10 8 l-13 6" strokeDasharray="3 4" />
            </svg>
            <Terminal user={site.handle} entries={terminalEntries} />
          </div>
        </Reveal>
      </div>
      <Stickers />
    </section>
  );
}

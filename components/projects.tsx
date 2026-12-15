"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import type { Project } from "@/data/types";
import { ArrowUpRightIcon, GitHubIcon } from "./icons";
import { Reveal } from "./reveal";
import { Section } from "./section";

const cardShapes = ["sk-a", "sk-b", "sk-c"];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const detailId = `project-detail-${index}`;
  const shape = cardShapes[index % cardShapes.length];

  return (
    <li>
      <Reveal delay={index * 70}>
        <article className={`card ${shape}`} data-open={open ? "true" : "false"}>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <span className="card-num" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="display text-balance text-xl leading-tight text-foreground sm:text-[26px]">
              {project.name}
            </h3>
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
              >
                <GitHubIcon className="size-4" />
                source
                <ArrowUpRightIcon className="size-3.5" />
              </a>
            ) : null}
            <button
              type="button"
              className="card-toggle"
              aria-expanded={open}
              aria-controls={detailId}
              aria-label={`Show details for ${project.name}`}
              onClick={() => setOpen((value) => !value)}
            >
              <span aria-hidden="true">+</span>
            </button>
          </div>

          <p className="mt-2 max-w-[78ch] text-pretty leading-relaxed text-muted">
            {project.description}
          </p>

          <div id={detailId} className="card-detail">
            <div>
              {project.note ? (
                <p className="card-more max-w-[78ch] text-pretty">{project.note}</p>
              ) : null}
              <ul className="mt-4 flex flex-wrap gap-2 pb-1">
                {project.stack.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </Reveal>
    </li>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="// projects"
      title="Selected work"
      intro="Production work — the backend systems I have designed and built, with the technologies they run on."
    >
      {projects.length === 0 ? (
        <p className="sketch sk-b max-w-xl px-5 py-6 font-mono text-sm text-faint">
          No projects listed yet. Add them in{" "}
          <span className="text-muted">data/projects.ts</span>.
        </p>
      ) : (
        <ul className="grid gap-4">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </ul>
      )}
    </Section>
  );
}

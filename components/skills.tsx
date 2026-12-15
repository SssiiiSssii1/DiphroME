import { skillGroups } from "@/data/skills";
import { Reveal } from "./reveal";
import { Section } from "./section";

const shapes = ["sk-b", "sk-a", "sk-c", "sk-b", "sk-a"];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="// skills"
      title="Tools & technologies"
      intro="The part of the stack I spend most of my time in, and the tools around it."
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group, index) => (
          <li key={group.title}>
            <Reveal
              delay={index * 70}
              className={`sketch h-full p-6 ${shapes[index % shapes.length]}`}
            >
              <h3 className="font-hand text-[19px] leading-snug text-accent">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-faint">
                {group.summary}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

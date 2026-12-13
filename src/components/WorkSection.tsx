import { projects } from "@/data/projects";
import { Reveal } from "./Reveal";
import { SectionIntro } from "./SectionIntro";
import { ProjectCard } from "./ProjectCard";

export function WorkSection() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <Reveal>
        <SectionIntro
          index="05"
          eyebrow="Selected work"
          title="What I'm building."
          copy="A selection of product work, with deeper case studies on the way."
        />
      </Reveal>
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 lg:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.number} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

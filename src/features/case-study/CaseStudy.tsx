import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { caseStudies } from "@content/case-studies/index.js";
import { projectPath, projects } from "@content/projects/index.js";
import type { Project } from "@content/types.js";
import { buttonStyles } from "@/components/ui/button";
import { ProjectPicture, tones } from "@/components/visuals/ProjectPicture";
import { mailto } from "@/lib/mailto";
import { Block } from "./Block";
import { CaseStudyHeader } from "./CaseStudyHeader";
import { SectionNav } from "./SectionNav";

export function CaseStudy({ project }: { project: Project }) {
  const sections = caseStudies[project.slug];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    // Names the project's colour, for the header, demos and tinted panels.
    <article className={tones[project.slug]}>
      <CaseStudyHeader project={project} />

      <div className="page grid gap-x-16 py-20 md:py-32 lg:grid-cols-[210px_minmax(0,1fr)]">
        <div>
          <SectionNav sections={sections} />
        </div>
        <div className="min-w-0 space-y-24 md:space-y-36">
          {sections.map(({ id, title, blocks }) => (
            <section key={id} id={id} className="scroll-mt-24">
              <h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-6xl">
                {title}
              </h2>
              <div className="mt-7 space-y-10 md:mt-9 md:space-y-12">
                {blocks.map((block, index) => (
                  <Block key={index} block={block} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2">
        <div className="tone tone-contact flex flex-col items-start justify-between gap-10 px-5 py-16 sm:px-8 md:p-14 lg:p-20">
          <h2 className="text-4xl font-semibold leading-none tracking-[-0.04em] md:text-6xl">
            Need something like this?
          </h2>
          <a
            href={mailto(`Project like ${project.name}`)}
            className={buttonStyles("solid")}
          >
            Email me about it
          </a>
        </div>
        <Link
          to={projectPath(next.slug)}
          className={`tone ${tones[next.slug]} group block px-5 py-12 sm:px-8 md:p-14 lg:px-20`}
        >
          <span className="text-lg font-semibold">Next project</span>
          <span className="mt-2 flex items-start gap-3 text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
            {next.headline}
            <ArrowRight
              aria-hidden="true"
              className="mt-1 shrink-0 transition-transform duration-base group-hover:translate-x-2"
            />
          </span>
          <div className="mx-auto mt-4 max-w-md">
            <ProjectPicture slug={next.slug} />
          </div>
        </Link>
      </div>
    </article>
  );
}

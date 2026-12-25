import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import type { Project } from "@content/types.js";
import { buttonStyles } from "@/components/ui/button";
import { ProjectVisual, wideViews } from "./ProjectVisual";

export function CaseStudyHeader({ project }: { project: Project }) {
  const { period } = project;
  // A wide view gets the full width below the text, instead of sitting beside it.
  const isWide = wideViews.includes(project.slug);
  const facts = [
    { label: "My part", value: project.contribution },
    { label: "Built with", value: project.stack.join(", ") },
    ...(period
      ? [{ label: "When", value: `${period.start} to ${period.end}` }]
      : []),
  ];

  return (
    <header>
      <div className="tone overflow-hidden">
        <div className="page pb-12 pt-6 md:pb-20">
          <Link
            to="/work"
            className="inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline"
          >
            <ArrowLeft size={20} aria-hidden="true" /> All work
          </Link>
          <div
            className={`mt-8 grid items-center gap-x-16 gap-y-12 md:mt-12 ${isWide ? "" : "lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"}`}
          >
            <div className={isWide ? "max-w-4xl" : ""}>
              <p className="text-xl font-semibold">{project.name}</p>
              <h1 className="mt-3 text-[clamp(2.4rem,4.8vw,4.6rem)] font-semibold leading-[1.01] tracking-[-0.04em]">
                {project.headline}
              </h1>
              <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted">
                {project.problem}
              </p>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`${buttonStyles("solid")} mt-8`}
                >
                  Visit the live site{" "}
                  <ArrowUpRight size={20} aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="min-w-0">
              <ProjectVisual slug={project.slug} />
            </div>
          </div>
        </div>
      </div>

      <div className="page pt-12 md:pt-20">
        {project.metrics.length > 0 && (
          <dl className="mb-12 flex flex-col gap-x-20 gap-y-8 md:mb-16 md:flex-row md:flex-wrap">
            {project.metrics.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 max-w-[16rem] text-lg text-muted">
                  {label}
                </dt>
                <dd className="whitespace-nowrap text-[2.6rem] sm:text-5xl font-semibold tracking-[-0.04em] md:text-7xl">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        )}
        <dl className="grid gap-x-14 gap-y-5 md:grid-cols-3">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-lg font-semibold">{label}</dt>
              <dd className="mt-1 text-lg leading-relaxed text-muted">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

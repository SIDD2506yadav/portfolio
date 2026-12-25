import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { experience } from "@content/experience.js";
import { education } from "@content/profile.js";
import { skillGroups } from "@content/skills.js";
import { Emphasis } from "@/components/Emphasis";

export function ExperienceSection() {
  return (
    <section id="experience" className="page py-20 md:py-32">
      <h2 className="section-title">Where I've worked</h2>
      <ol className="mt-12 space-y-14 md:mt-16 md:space-y-16">
        {experience.map((role) => (
          <li
            key={role.company}
            className="grid gap-x-14 gap-y-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
          >
            <div>
              <h3 className="text-3xl font-semibold tracking-tight md:text-5xl">
                {role.company}
              </h3>
              <p className="mt-2 text-lg text-muted">
                {role.title}, {role.period.start} to {role.period.end}
              </p>
            </div>
            <div>
              <p className="text-xl leading-relaxed md:text-2xl md:leading-relaxed">
                {role.summary}
              </p>
              <Details label={`More about ${role.company}`}>
                <ul className="space-y-3">
                  {role.highlights.map((highlight) => (
                    <li key={highlight}>
                      <Emphasis text={highlight} />
                    </li>
                  ))}
                </ul>
              </Details>
            </div>
          </li>
        ))}
        <li className="grid gap-x-14 gap-y-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <h3 className="text-3xl font-semibold tracking-tight md:text-5xl">
            For the technical reader
          </h3>
          <div>
            <p className="text-xl leading-relaxed md:text-2xl md:leading-relaxed">
              The tools I use and where I studied.
            </p>
            <Details label="Tools and education">
              <dl className="space-y-3">
                {skillGroups.map(({ name, skills }) => (
                  <div key={name}>
                    <dt className="font-semibold text-content">{name}</dt>
                    <dd>{skills.join(", ")}</dd>
                  </div>
                ))}
                <div>
                  <dt className="font-semibold text-content">Education</dt>
                  <dd>
                    {education.degree}. {education.school},{" "}
                    {education.period.end}. {education.grade}.
                  </dd>
                </div>
              </dl>
            </Details>
          </div>
        </li>
      </ol>
    </section>
  );
}

function Details({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="group mt-3">
      <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 text-lg font-semibold underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
        <Plus
          size={20}
          aria-hidden="true"
          className="text-accent-text transition-transform duration-base group-open:rotate-45"
        />
        {label}
      </summary>
      <div className="max-w-2xl pb-2 pt-3 text-lg leading-relaxed text-muted">
        {children}
      </div>
    </details>
  );
}

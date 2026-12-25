import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router";
import { projectPath, projects } from "@content/projects/index.js";
import { services } from "@content/services.js";
import { ChoiceGroup } from "@/components/ui/ChoiceGroup";
import { ProjectPicture } from "@/components/visuals/ProjectPicture";

const ALL = "all";
const options = [
  { value: ALL, label: "Everything" },
  ...services.map(({ id, shortName }) => ({ value: id, label: shortName })),
];

export function WorkIndex() {
  const [need, setNeed] = useState(ALL);
  const service = services.find(({ id }) => id === need);
  const visible = service
    ? projects.filter(({ slug }) => service.projectSlugs.includes(slug))
    : projects;

  return (
    <section className="page pb-24 pt-10 md:pb-36 md:pt-16">
      <h1 className="max-w-5xl text-[clamp(2.7rem,6.7vw,6.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
        Things I've built
      </h1>
      <div className="mt-8 md:mt-12">
        <ChoiceGroup
          legend="What do you need?"
          name="need"
          options={options}
          value={need}
          onChange={setNeed}
        />
      </div>
      <p
        className="mt-5 min-h-[3.5rem] max-w-2xl text-lg text-muted sm:min-h-[1.75rem]"
        aria-live="polite"
      >
        {service?.summary ??
          "Six projects, from a live property site to a security company's AI assistant."}
      </p>

      <ul className="mt-8 grid gap-x-6 gap-y-14 md:mt-10 md:grid-cols-2">
        {visible.map((project) => (
          <motion.li
            key={project.slug}
            layout="position"
            transition={{ duration: 0.4, ease: [0.2, 0.9, 0.2, 1] }}
          >
            <Link to={projectPath(project.slug)} className="group block">
              <ProjectPicture slug={project.slug} />
              <p className="mt-5 text-lg text-muted">{project.name}</p>
              <h2 className="mt-1 max-w-xl text-2xl font-semibold leading-tight tracking-tight underline-offset-4 group-hover:underline md:text-3xl">
                {project.headline}
              </h2>
            </Link>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

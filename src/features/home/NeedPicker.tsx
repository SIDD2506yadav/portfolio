import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router";
import { projectPath, projects } from "@content/projects/index.js";
import { services } from "@content/services.js";
import { mailto } from "@/lib/mailto";
import { buttonStyles } from "@/components/ui/button";
import { ProjectPicture } from "@/components/visuals/ProjectPicture";

/** Visitors say what they need, and see the matching work. */
export function NeedPicker() {
  const [service, setService] = useState(services[0]);
  const matches = projects.filter(({ slug }) =>
    service.projectSlugs.includes(slug),
  );

  return (
    <section className="bg-content/5 py-20 md:py-32">
      <div className="page grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <fieldset className="min-w-0">
          <legend className="section-title">What do you need?</legend>
          <div className="mt-8 md:mt-10">
            {services.map((option) => (
              <label
                key={option.id}
                className="focus-ring block w-fit cursor-pointer rounded-control py-2 text-[clamp(1.5rem,2.7vw,2.35rem)] font-semibold leading-tight tracking-tight text-muted transition-colors duration-fast hover:text-content has-[:checked]:text-accent-text"
              >
                <input
                  type="radio"
                  name="need"
                  value={option.id}
                  checked={option === service}
                  onChange={() => setService(option)}
                  className="sr-only"
                />
                {option.need}
              </label>
            ))}
          </div>
        </fieldset>

        <div aria-live="polite" className="lg:min-h-[34rem]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.2, 0.9, 0.2, 1] }}
            >
              <p className="max-w-xl text-xl leading-relaxed">
                {service.summary} I've done this before:
              </p>
              <ul
                className={`mt-8 grid gap-5 ${matches.length > 1 ? "sm:grid-cols-2" : ""}`}
              >
                {matches.map(({ slug, headline }, index) => (
                  <li
                    key={slug}
                    className={
                      matches.length === 3 && index === 0 ? "sm:col-span-2" : ""
                    }
                  >
                    <Link to={projectPath(slug)} className="group block">
                      <ProjectPicture slug={slug} />
                      <span className="mt-3 block text-lg font-semibold leading-snug underline-offset-4 group-hover:underline">
                        {headline}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <a
                href={mailto(`Project enquiry: ${service.name}`)}
                className={`${buttonStyles("accent")} mt-9`}
              >
                Email me about this
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

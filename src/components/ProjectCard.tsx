import { ArrowUpRight, ArrowRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import type { MouseEvent } from "react";
import type { Project } from "@/data/projects";
import { Reveal } from "./Reveal";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reducedMotion = useReducedMotion();
  const Icon = project.icon;
  const Preview = project.preview;
  const previewHref = project.previewHref ?? project.cta.href;
  const previewExternal = project.previewExternal ?? (!project.previewHref && project.cta.external);
  const rawY = useMotionValue(0.5);
  const springY = useSpring(rawY, { stiffness: 200, damping: 22 });
  const imageTranslateY = useTransform(springY, [0, 1], ["-4px", "4px"]);

  function onMouseMove(event: MouseEvent<HTMLElement>) {
    if (reducedMotion || !project.previewImage) return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawY.set((event.clientY - rect.top) / rect.height);
  }

  const previewContent = Preview ? <Preview /> : (
    <motion.img
      src={project.previewImage}
      alt={project.previewAlt ?? `${project.title} preview`}
      width={1280}
      height={678}
      loading="lazy"
      decoding="async"
      style={reducedMotion ? undefined : { y: imageTranslateY }}
      className="aspect-[16/8.5] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );

  return (
    <Reveal delay={index * 0.08}>
      <motion.article
        whileHover={reducedMotion ? undefined : { y: -7 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        onMouseMove={onMouseMove}
        onMouseLeave={() => rawY.set(0.5)}
        className="group relative flex min-h-[360px] flex-col overflow-hidden border border-line bg-panel/70 p-6 transition-colors hover:border-cyan/70 sm:p-7"
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan/0 blur-3xl transition-all duration-500 group-hover:bg-cyan/15" />
        <div className="relative flex items-start justify-between">
          <span className="font-mono text-xs text-cyan">{project.number}</span>
          <Icon className="h-5 w-5 text-mist transition-colors group-hover:text-cyan" strokeWidth={1.5} />
        </div>

        {(Preview || project.previewImage) && (
          previewExternal ? (
            <a
              href={previewHref}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.title}`}
              className="relative mt-5 block overflow-hidden border border-line focus-visible:outline-none"
            >
              {previewContent}
            </a>
          ) : (
            <Link
              to={previewHref}
              aria-label={`Open ${project.title}`}
              className="relative mt-5 block overflow-hidden border border-line focus-visible:outline-none"
            >
              {previewContent}
            </Link>
          )
        )}

        <div className="relative mt-auto">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">{project.type}</p>
          <h3 className="mt-3 font-display text-3xl leading-none tracking-[-0.055em] text-slate-50">{project.title}</h3>
          <p className="mt-4 text-sm leading-6 text-mist">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <span key={technology} className="border border-line px-2 py-1 font-mono text-[10px] text-slate-300">{technology}</span>
            ))}
          </div>
        </div>

        <div className="relative mt-6 border-t border-line pt-4">
          {project.cta.external ? (
            <a
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-cyan transition-colors hover:text-white"
              href={project.cta.href}
              target="_blank"
              rel="noreferrer"
            >
              {project.cta.label}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <Link
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-cyan transition-colors hover:text-white"
              to={project.cta.href}
            >
              {project.cta.label}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </motion.article>
    </Reveal>
  );
}

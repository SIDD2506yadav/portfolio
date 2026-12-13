import { ArrowUpRight, ArrowRight, Clock } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import { projects } from "@/data/projects";
import { Reveal } from "./Reveal";
import { SectionIntro } from "./SectionIntro";

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const reducedMotion = useReducedMotion();
  const Icon = project.icon;
  const rawY = useMotionValue(0.5);
  const springY = useSpring(rawY, { stiffness: 200, damping: 22 });
  const imgTranslateY = useTransform(springY, [0, 1], ["-4px", "4px"]);

  function onMouseMove(e: MouseEvent<HTMLElement>) {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawY.set((e.clientY - rect.top) / rect.height);
  }
  function onMouseLeave() { rawY.set(0.5); }

  return (
    <Reveal delay={index * 0.08}>
      <motion.article whileHover={reducedMotion ? undefined : { y: -7 }} transition={{ type: "spring", stiffness: 280, damping: 22 }} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave} className="group relative flex min-h-[360px] flex-col overflow-hidden border border-line bg-panel/70 p-6 transition-colors hover:border-cyan/70 sm:p-7">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan/0 blur-3xl transition-all duration-500 group-hover:bg-cyan/15" />
        <div className="relative flex items-start justify-between"><span className="font-mono text-xs text-cyan">{project.number}</span><Icon className="h-5 w-5 text-mist transition-colors group-hover:text-cyan" strokeWidth={1.5}/></div>
        {project.image && project.url && <a href={project.url} target="_blank" rel="noreferrer" className="relative mt-5 block overflow-hidden border border-line focus-visible:outline-none"><motion.img src={project.image} alt={`${project.title} preview`} width={1280} height={678} loading="lazy" decoding="async" style={reducedMotion ? undefined : { y: imgTranslateY }} className="aspect-[16/8.5] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"/></a>}
        {project.caseStudyPath && <a href={project.caseStudyPath} aria-label="Preview Devo SOAR AI Copilot case study" className="relative mt-5 block overflow-hidden border border-line bg-[#f8fafc] p-3 transition-transform duration-500 group-hover:scale-[1.01]"><div className="flex items-center justify-between border-b border-slate-200 pb-2"><span className="text-[9px] font-semibold text-slate-700">SOAR · Playbook editor</span><span className="rounded bg-emerald-50 px-1.5 py-1 text-[8px] text-emerald-700">Draft</span></div><div className="grid grid-cols-[1fr_.82fr] gap-2 pt-3"><div className="space-y-2">{["Alert received","Enrich IP","Check reputation","Create case"].map((x,i)=><div key={x} className="flex items-center gap-1.5 rounded border border-slate-200 bg-white px-2 py-2"><span className={`h-2 w-2 rounded-sm ${["bg-violet-400","bg-sky-400","bg-amber-400","bg-emerald-400"][i]}`}/><span className="text-[8px] text-slate-600">{x}</span></div>)}</div><div className="border border-slate-200 bg-white p-2"><div className="flex items-center gap-1 text-[8px] font-semibold text-slate-700"><span className="rounded bg-indigo-600 p-1 text-white">✦</span> Copilot</div><div className="mt-3 rounded bg-slate-50 p-2 text-[8px] leading-4 text-slate-500">What can I help you with?</div><div className="mt-2 space-y-1"><div className="h-4 rounded border border-slate-100"/><div className="h-4 rounded border border-slate-100"/></div></div></div></a>}
        <div className="relative mt-auto"><p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan">{project.type}</p><h3 className="mt-3 font-display text-3xl leading-none tracking-[-0.055em] text-slate-50">{project.title}</h3><p className="mt-4 text-sm leading-6 text-mist">{project.description}</p><div className="mt-6 flex flex-wrap gap-2">{project.stack.map(tech=><span key={tech} className="border border-line px-2 py-1 font-mono text-[10px] text-slate-300">{tech}</span>)}</div></div>
        <div className="relative mt-6 flex items-center justify-between border-t border-line pt-4">
          {project.caseStudyPath ? <a className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-cyan transition-colors hover:text-white" href={project.caseStudyPath}>View case study <ArrowRight className="h-3.5 w-3.5"/></a> : project.url ? <a className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-cyan transition-colors hover:text-white" href={project.url} target="_blank" rel="noreferrer">Visit live site <ArrowUpRight className="h-3.5 w-3.5"/></a> : <span className="group/locked inline-flex items-center gap-2" title="Full case study coming soon"><span className="font-mono text-[10px] uppercase tracking-[0.12em] text-mist">Case study coming soon</span><Clock className="h-3.5 w-3.5 text-mist"/></span>}
        </div>
      </motion.article>
    </Reveal>
  );
}

export function WorkSection() {
  return <section id="work" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28"><Reveal><SectionIntro index="05" eyebrow="Selected work" title="What I'm building." copy="A selection of product work, with deeper case studies on the way."/></Reveal><div className="grid gap-4 lg:grid-cols-3">{projects.map((project,index)=><ProjectCard key={project.number} project={project} index={index}/>)}</div></section>;
}

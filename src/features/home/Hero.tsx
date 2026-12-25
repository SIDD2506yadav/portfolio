import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { ReactNode } from "react";
import { mailto } from "@/lib/mailto";
import { buttonStyles } from "@/components/ui/button";
import { CopilotScreen } from "@/components/visuals/CopilotScreen";
import { KoflipScreen } from "@/components/visuals/KoflipScreen";
import { StoreScreen } from "@/components/visuals/StoreScreen";
import "./home.css";

const headline = ["Bring me the idea.", "I'll build the whole thing."];

export function Hero() {
  return (
    <section>
      <div className="page flex flex-col items-center pb-10 pt-10 text-center md:pb-12 md:pt-12">
        <h1 className="text-[clamp(2.7rem,6.7vw,6.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
          {headline.map((line, index) => (
            <span key={line} className="hero-line">
              <span style={{ animationDelay: `${index * 90}ms` }}>{line} </span>
            </span>
          ))}
        </h1>
        <p className="mt-5 max-w-3xl text-xl leading-relaxed text-muted md:text-2xl md:leading-relaxed">
          I'm Siddhartha. I make websites, online store apps and AI assistants,
          from what people see to everything working behind it.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={mailto("Project enquiry")}
            className={buttonStyles("accent")}
          >
            Tell me your idea
          </a>
          <a href="#work" className={buttonStyles("quiet")}>
            See what I've built
          </a>
        </div>
      </div>
      <Stage />
    </section>
  );
}

/** Three products, moving at different speeds as the page scrolls. */
function Stage() {
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ["start end", "end start"],
  });

  return (
    // The same products are shown, and can be used, in the sections below.
    <div ref={stage} aria-hidden="true" inert className="stage">
      <div className="stage-colours">
        <div className="tone tone-copilot" />
        <div className="tone tone-koflip" />
        <div className="tone tone-lumino" />
      </div>
      <Drift progress={scrollYProgress} by={90} className="stage-copilot">
        <CopilotScreen decision="waiting" />
      </Drift>
      <Drift progress={scrollYProgress} by={30} className="stage-koflip">
        <KoflipScreen alt="" />
      </Drift>
      <Drift progress={scrollYProgress} by={150} className="stage-store">
        <StoreScreen hasBanner bagCount={2} />
      </Drift>
    </div>
  );
}

type DriftProps = {
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  /** How far it travels, in pixels. */
  by: number;
  className: string;
  children: ReactNode;
};

function Drift({ progress, by, className, children }: DriftProps) {
  const y = useTransform(progress, [0, 0.5, 1], [by, 0, -by]);
  return (
    <motion.div style={{ y }} className={`stage-item ${className}`}>
      <div>{children}</div>
    </motion.div>
  );
}

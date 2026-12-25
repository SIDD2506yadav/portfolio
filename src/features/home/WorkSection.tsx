import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { koflip } from "@content/projects/koflip.js";
import { projectPath, projects } from "@content/projects/index.js";
import { lumino } from "@content/projects/lumino.js";
import { soarCopilot } from "@content/projects/soar-copilot.js";
import type { Project } from "@content/types.js";
import { buttonStyles } from "@/components/ui/button";
import { Rise } from "@/components/visuals/Rise";
import { StoreDemo } from "@/components/visuals/StoreDemo";
import { CopilotDemo } from "@/components/visuals/CopilotDemo";
import { KoflipScene } from "@/components/visuals/KoflipScene";
import { ProjectPicture } from "@/components/visuals/ProjectPicture";

const featured = [koflip, soarCopilot, lumino];
const others = projects.filter((project) => !featured.includes(project));

export function WorkSection() {
  return (
    <section id="work" aria-label="Work">
      <CopilotBand />
      <KoflipBand />
      <LuminoBand />

      <div className="page py-20 md:py-32">
        <h2 className="section-title max-w-3xl">
          Also built, for a security company
        </h2>
        <ul className="mt-10 grid gap-x-6 gap-y-12 md:mt-14 md:grid-cols-3">
          {others.map((project) => (
            <li key={project.slug}>
              <Link to={projectPath(project.slug)} className="group block">
                <ProjectPicture slug={project.slug} />
                <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-tight underline-offset-4 group-hover:underline">
                  {project.headline}
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function KoflipBand() {
  return (
    <article className="tone tone-koflip overflow-hidden">
      <div className="page pt-20 md:pt-28">
        <div className="grid items-end gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
          <BandTitle project={koflip} />
          <BandText project={koflip}>
            A live site for the Miami property market. Owners put their home
            forward, investors choose how much of the work to pay for, and both
            can see what it could be worth.
          </BandText>
        </div>
        <Rise className="mt-14 md:mt-20">
          <KoflipScene />
        </Rise>
      </div>
      <Note>
        The website is real. The property card is a recreation with made-up
        numbers.
      </Note>
    </article>
  );
}

function CopilotBand() {
  return (
    <article className="tone tone-copilot overflow-hidden">
      <div className="page grid items-center gap-x-16 gap-y-12 pt-20 md:pt-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <BandTitle project={soarCopilot} />
          <BandText project={soarCopilot}>
            Security teams describe what they want in plain words. The assistant
            prepares the change and waits for a yes. It cut the work by up to
            70%.
          </BandText>
        </div>
        <Rise>
          <CopilotDemo />
        </Rise>
      </div>
      <Note>Try it: approve or reject. A recreation with sample data.</Note>
    </article>
  );
}

function LuminoBand() {
  return (
    <article className="tone tone-lumino overflow-hidden">
      <div className="page grid items-center gap-x-16 gap-y-12 pt-20 md:pt-28 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <Rise className="order-2 lg:order-1">
          <StoreDemo />
        </Rise>
        <div className="order-1 lg:order-2">
          <BandTitle project={lumino} />
          <BandText project={lumino}>
            I was the only engineer. The first version was ready in under six
            weeks, and it went on to serve between 10 and 20 brands.
          </BandText>
        </div>
      </div>
      <Note>
        Try it: add something to the bag. A recreation with a sample shop.
      </Note>
    </article>
  );
}

function BandTitle({ project }: { project: Project }) {
  return (
    <div>
      <p className="text-xl font-semibold">{project.shortName}</p>
      <h2 className="mt-3 text-[clamp(2.1rem,4.3vw,4rem)] font-semibold leading-[1.03] tracking-[-0.035em]">
        {project.headline}
      </h2>
    </div>
  );
}

function BandText({
  project,
  children,
}: {
  project: Project;
  children: ReactNode;
}) {
  return (
    <div className="mt-6">
      <p className="max-w-xl text-xl leading-relaxed text-muted">{children}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to={projectPath(project.slug)} className={buttonStyles("solid")}>
          See how it works
        </Link>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className={buttonStyles("quiet")}
          >
            Visit the site <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}

const Note = ({ children }: { children: ReactNode }) => (
  <p className="page py-8 text-muted md:py-10">{children}</p>
);

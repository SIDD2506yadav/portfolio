import { profile } from "@content/profile.js";
import { mailto } from "@/lib/mailto";
import { buttonStyles } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/CopyButton";

export function ContactSection() {
  return (
    <section id="contact" className="tone tone-contact">
      <div className="page py-24 md:py-36">
        <h2 className="max-w-5xl text-[clamp(3rem,9vw,8.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
          Tell me what you're building
        </h2>
        <p className="mt-8 max-w-xl text-xl leading-relaxed md:text-2xl md:leading-relaxed">
          I take on freelance projects and I'm open to full-time roles, remote
          or on site. A few lines about your idea is enough to start.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={mailto("Project enquiry")} className={buttonStyles("solid")}>
            Email me
          </a>
          <CopyButton text={profile.email} label="Copy my address" />
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-8">
          {[
            { label: "Resume", href: profile.resumePath },
            { label: "LinkedIn", href: profile.linkedinUrl },
            { label: "GitHub", href: profile.githubUrl },
          ].map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center text-lg font-semibold underline underline-offset-4 hover:no-underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

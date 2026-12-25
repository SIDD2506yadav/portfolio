import { profile } from "@content/profile.js";
import { skillGroups } from "@content/skills.js";
import { ContactSection } from "@/features/home/ContactSection";
import { ExperienceSection } from "@/features/home/ExperienceSection";
import { Hero } from "@/features/home/Hero";
import { NeedPicker } from "@/features/home/NeedPicker";
import { WorkSection } from "@/features/home/WorkSection";
import { pageMeta } from "@/lib/meta";

export function meta() {
  return [
    ...pageMeta({ description: profile.summary, path: "/" }),
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "Person",
        name: profile.fullName,
        jobTitle: profile.headline,
        url: `${profile.siteUrl}/`,
        sameAs: [profile.githubUrl, profile.linkedinUrl],
        knowsAbout: skillGroups.flatMap((group) => group.skills),
      },
    },
  ];
}

export default function HomeRoute() {
  return (
    <>
      <Hero />
      <WorkSection />
      <NeedPicker />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}

import { useEffect, useState } from "react";
import type { CaseStudySection } from "@content/types.js";

export function SectionNav({ sections }: { sections: CaseStudySection[] }) {
  const [current, setCurrent] = useState(sections[0].id);

  useEffect(() => {
    // A section is current while it crosses a thin band near the top of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        const entered = entries.find((entry) => entry.isIntersecting);
        if (entered) setCurrent(entered.target.id);
      },
      { rootMargin: "-25% 0px -70% 0px" },
    );
    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label="On this page" className="sticky top-28 hidden lg:block">
      <ul className="border-l-2 border-outline/40">
        {sections.map(({ id, title }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === current ? "location" : undefined}
              className={`-ml-0.5 block border-l-2 py-2 pl-4 leading-snug transition-colors duration-fast hover:text-content ${
                id === current
                  ? "border-content font-semibold text-content"
                  : "border-transparent text-muted"
              }`}
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

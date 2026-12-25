import { buttonStyles } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/CopyButton";
import { mailto } from "@/lib/mailto";
import type { Enquiry } from "./chatApi";

/** A drafted email. Only the visitor can send it, from their own mail app. */
export function EnquiryCard({ enquiry }: { enquiry: Enquiry }) {
  const { subject, summary } = enquiry;
  return (
    <section
      aria-label="Your draft email"
      className="rounded-panel border border-outline/40 bg-canvas p-5"
    >
      <p className="font-semibold">{subject}</p>
      <p className="mt-2 whitespace-pre-line break-words leading-relaxed">
        {summary}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <a
          href={mailto(subject, summary)}
          className={buttonStyles("accent", "md")}
        >
          Open in my email
        </a>
        <CopyButton text={summary} label="Copy" size="md" />
      </div>
      <p className="mt-3 text-sm text-muted">
        You can edit it first. Nothing is sent until you send it.
      </p>
    </section>
  );
}

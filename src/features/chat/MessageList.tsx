import { Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useLocation } from "react-router";
import { mailto } from "@/lib/mailto";
import type { ChatMessage } from "./chatApi";
import { EnquiryCard } from "./EnquiryCard";
import { hideUnfinishedLink, linkedProjects } from "./linkedProjects";
import { Markdown } from "./Markdown";
import { ProjectCard } from "./ProjectCard";
import { suggestionsFor } from "./suggestions";

const greeting =
  "Hi, I'm Siddhartha's AI assistant. Ask about past work, or tell me what you want built. I can get things wrong, so check anything important by email.";

type MessageListProps = {
  messages: ChatMessage[];
  /** The reply being written, if one is. */
  draft: string | null;
  isSending: boolean;
  error: string | null;
  onSend: (text: string) => void;
  onRetry: () => void;
};

export function MessageList({
  messages,
  draft,
  isSending,
  error,
  onSend,
  onRetry,
}: MessageListProps) {
  const logRef = useRef<HTMLDivElement>(null);

  const { pathname } = useLocation();
  /** False once the visitor scrolls up, so new text doesn't pull them back down. */
  const isFollowing = useRef(true);
  const lastTop = useRef(0);
  const hasJustAsked = messages.at(-1)?.role === "user" && draft === null;

  useEffect(() => {
    if (hasJustAsked) isFollowing.current = true;
    if (isFollowing.current)
      logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, draft, error, hasJustAsked]);

  return (
    <div
      ref={logRef}
      role="log"
      aria-live="polite"
      // Read out once it is finished, not word by word.
      aria-busy={isSending}
      onScroll={({ currentTarget: log }) => {
        // Text arriving moves the bottom away too, so only moving up counts.
        if (log.scrollHeight - log.scrollTop - log.clientHeight < 60)
          isFollowing.current = true;
        else if (log.scrollTop < lastTop.current) isFollowing.current = false;
        lastTop.current = log.scrollTop;
      }}
      className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-5"
    >
      <p className="leading-relaxed">{greeting}</p>
      {messages.length === 0 && (
        <ul className="space-y-2">
          {suggestionsFor(pathname).map((suggestion) => (
            <li key={suggestion}>
              <ChatAction onClick={() => onSend(suggestion)}>
                {suggestion}
              </ChatAction>
            </li>
          ))}
        </ul>
      )}

      {messages.map(({ role, content, enquiry }, index) =>
        role === "user" ? (
          <p
            key={index}
            className="ml-auto w-fit max-w-[85%] break-words rounded-panel bg-content px-4 py-3 text-canvas"
          >
            <span className="sr-only">You: </span>
            {content}
          </p>
        ) : (
          <div key={index} className="space-y-3">
            <span className="sr-only">Assistant: </span>
            <Markdown content={content} />
            {enquiry && <EnquiryCard enquiry={enquiry} />}
            <ProjectCards reply={content} />
          </div>
        ),
      )}

      {draft !== null && <Markdown content={hideUnfinishedLink(draft)} />}
      {isSending && draft === null && (
        <p className="flex items-center gap-2 text-muted">
          <Loader2 size={18} aria-hidden="true" className="animate-spin" />
          Writing a reply
        </p>
      )}
      {error && (
        <div className="rounded-panel border border-outline bg-canvas p-4">
          <p>{error}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <ChatAction onClick={onRetry}>Try again</ChatAction>
            <a
              href={mailto("Project enquiry")}
              className="inline-flex min-h-11 items-center font-medium underline underline-offset-4"
            >
              Email me
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCards({ reply }: { reply: string }) {
  const { pathname } = useLocation();
  // Fixed when the reply arrives, so cards don't vanish as they're followed.
  const [cards] = useState(() => linkedProjects(reply, pathname));
  return cards.map((project) => (
    <ProjectCard key={project.slug} project={project} />
  ));
}

function ChatAction({
  onClick,
  children,
}: {
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-h-11 rounded-full border border-outline px-4 text-left font-medium transition-colors duration-fast hover:bg-content hover:text-canvas"
    >
      {children}
    </button>
  );
}

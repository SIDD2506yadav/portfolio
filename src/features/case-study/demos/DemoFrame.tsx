import type { ReactNode } from "react";
import "./demos.css";

type DemoFrameProps = {
  note?: string;
  /** Lets the content reach the edges of the card. */
  isFlush?: boolean;
  children: ReactNode;
};

/** A demo on a card, in front of the project's colour. */
export function DemoFrame({ note, isFlush, children }: DemoFrameProps) {
  return (
    <div className="demo">
      <div className={`demo-card ${isFlush ? "" : "p-5 sm:p-8"}`}>
        {children}
      </div>
      {note && <p className="demo-note">{note}</p>}
    </div>
  );
}

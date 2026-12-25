import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

type AppShellProps = {
  /** Shown in the header. Passed in, because layout doesn't import features. */
  chat: ReactNode;
  children: ReactNode;
};

export function AppShell({ chat, children }: AppShellProps) {
  return (
    <>
      <Header chat={chat} />
      <main id="top" className="relative">
        {children}
      </main>
      <Footer />
    </>
  );
}

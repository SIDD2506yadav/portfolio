import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import geistLatin from "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url";
import { NotFound } from "@/components/NotFound";
import { ChatLauncher } from "@/features/chat/ChatLauncher";
import { AppShell } from "@/layout/AppShell";
import { notFoundMeta } from "@/lib/meta";
import { themeScript } from "@/lib/theme";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@/styles/global.css";

/** Used by 404.html only. Every page sets its own. */
export const meta = () => notFoundMeta;

export function Layout({ children }: { children: ReactNode }) {
  // themeScript may change data-theme before React loads, hence the suppression.
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#fcfbf9" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link
          rel="preload"
          href={geistLatin}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <AppShell chat={<ChatLauncher />}>{children}</AppShell>
    </MotionConfig>
  );
}

export default function Root() {
  return (
    <Shell>
      <Outlet />
    </Shell>
  );
}

/** Only shown from 404.html, before JavaScript has worked out the address. */
export function HydrateFallback() {
  return (
    <Shell>
      <NotFound />
    </Shell>
  );
}

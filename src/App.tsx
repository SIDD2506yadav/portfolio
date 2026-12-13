import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CursorGlow } from "@/components/CursorGlow";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ChatWidget } from "@/components/Chat/ChatWidget";
import { ChatProvider } from "@/providers/ChatProvider";
import Home from "@/pages/Home";
import DevoAiCopilotPage from "@/pages/DevoAiCopilot";
import { AppShell } from "@/layout/AppShell";

function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-6xl flex-col items-start justify-center px-5 py-20 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[.18em] text-cyan">404 / Page not found</p>
      <h1 className="mt-4 font-display text-5xl tracking-[-.06em] text-white">This page doesn't exist.</h1>
      <p className="mt-4 max-w-md text-sm leading-6 text-mist">The page may have moved, or the address may be incorrect.</p>
      <Link to="/" className="mt-8 inline-flex items-center border border-cyan/50 px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-cyan transition-colors hover:bg-cyan hover:text-ink">Back to home</Link>
    </section>
  );
}

function ScrollToHash() {\n  const { pathname, hash } = useLocation();\n\n  useEffect(() => {\n    if (!hash) {\n      window.scrollTo({ top: 0, behavior: "auto" });\n      return;\n    }\n\n    const targetId = decodeURIComponent(hash.slice(1));\n    requestAnimationFrame(() => {\n      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });\n    });\n  }, [pathname, hash]);\n\n  return null;\n}\n\nfunction AppContent() {
  const { scrollYProgress } = useScroll();
  const gridOpacity = useTransform(scrollYProgress, [0, 0.3], [0.5, 0]);

  return (
    <ChatProvider>
      <div className="min-h-screen overflow-x-clip bg-ink text-slate-100 selection:bg-cyan selection:text-ink">
        <motion.div className="pointer-events-none fixed inset-0 technical-grid" aria-hidden="true" style={{ opacity: gridOpacity }} />
        <div className="pointer-events-none fixed left-1/2 top-0 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-cyan/10 blur-[150px]" aria-hidden="true" />
        <CursorGlow />
        <ScrollProgress />
        <AppShell>
          <Routes>
            <Route path="/" element={<><Home /><ChatWidget /></>} />
            <Route path="/work/devo-ai-copilot" element={<DevoAiCopilotPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppShell>
      </div>
    </ChatProvider>
  );
}

export default function App() {
  return <BrowserRouter><AppContent /></BrowserRouter>;
}

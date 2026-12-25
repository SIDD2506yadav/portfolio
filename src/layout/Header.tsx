import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { profile } from "@content/profile.js";
import { buttonStyles } from "@/components/ui/button";
import { mailto } from "@/lib/mailto";
import { navItems } from "./navigation";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ chat }: { chat: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-canvas text-content">
      <div className="page flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex min-h-11 items-center text-xl font-semibold tracking-tight"
        >
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navItems.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className="nav-item flex min-h-11 items-center font-medium"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {chat}
          <ThemeToggle />
          <a
            href={mailto("Project enquiry")}
            className={`${buttonStyles("accent", "md")} !hidden !min-h-11 sm:!inline-flex`}
          >
            Email me
          </a>
          <button
            ref={menuButton}
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-control md:hidden"
          >
            {isMenuOpen ? (
              <X aria-hidden="true" />
            ) : (
              <Menu aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="menu-panel absolute inset-x-0 top-full border-b border-outline/40 bg-canvas shadow-xl px-5 pb-6 sm:px-8 md:hidden"
        >
          <ul className="divide-y divide-outline/25">
            {navItems.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  onClick={closeMenu}
                  className="flex min-h-16 items-center text-2xl font-semibold tracking-tight"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={mailto("Project enquiry")}
            onClick={closeMenu}
            className={`${buttonStyles()} mt-4 w-full`}
          >
            Email me
          </a>
        </nav>
      )}
    </header>
  );
}

import { Link } from "react-router";
import { profile } from "@content/profile.js";
import { navItems } from "./navigation";

const link =
  "inline-flex min-h-11 items-center hover:underline underline-offset-4";

export function Footer() {
  return (
    <footer className="bg-canvas text-content">
      <div className="page flex flex-col gap-x-8 gap-y-2 py-6 md:flex-row md:items-center md:justify-between">
        <p className="text-muted">
          © {new Date().getFullYear()} {profile.fullName}, {profile.location}
        </p>
        <ul className="flex flex-wrap gap-x-6">
          {navItems.map(({ label, to }) => (
            <li key={to}>
              <Link to={to} className={link}>
                {label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={link}
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className={link}
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

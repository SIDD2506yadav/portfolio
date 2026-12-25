import { profile } from "@content/profile.js";

export function mailto(subject?: string, body?: string): string {
  const query = Object.entries({ subject, body })
    // Mail apps expect Windows line endings, and %20 where URLSearchParams puts "+".
    .flatMap(([name, value]) =>
      value
        ? `${name}=${encodeURIComponent(value.replace(/\r?\n/g, "\r\n"))}`
        : [],
    )
    .join("&");
  return `mailto:${profile.email}${query && `?${query}`}`;
}

import type { ButtonHTMLAttributes } from "react";

type Variant = "accent" | "solid" | "quiet" | "on-slab";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-center font-semibold transition duration-fast";

const sizes: Record<Size, string> = {
  md: "min-h-12 px-5",
  lg: "min-h-14 px-7 text-lg",
};

const variants: Record<Variant, string> = {
  accent: "bg-accent text-on-accent hover:bg-content hover:text-canvas",
  solid: "bg-content text-canvas hover:opacity-80",
  quiet: "bg-content/10 text-content hover:bg-content hover:text-canvas",
  "on-slab": "bg-on-slab/15 text-on-slab hover:bg-on-slab hover:text-slab",
};

/** Button styling for links, which should stay real <a> elements. */
export const buttonStyles = (variant: Variant = "accent", size: Size = "lg") =>
  `${base} ${sizes[size]} ${variants[variant]}`;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

export function Button({
  variant,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${buttonStyles(variant, "md")} ${className}`}
      {...props}
    />
  );
}

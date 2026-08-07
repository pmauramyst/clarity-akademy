import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "light";
  size?: "sm" | "md" | "lg";
} & ComponentPropsWithoutRef<"button">;

const base =
  "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 will-change-transform hover:-translate-y-0.5 active:translate-y-0";

const sizes = {
  sm: "h-9 px-5 text-sm",
  md: "h-11 px-7 text-sm",
  lg: "h-12 px-8 text-[15px]",
};

const variants = {
  primary:
    "bg-ink text-white shadow-soft hover:bg-ink/90 hover:shadow-lift",
  secondary:
    "border border-ink/15 bg-transparent text-foreground hover:border-ink/30 hover:bg-ink/[0.04]",
  light:
    "bg-white text-navy shadow-soft hover:bg-white/90 hover:shadow-lift",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

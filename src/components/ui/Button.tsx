import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white border border-primary hover:bg-primary-dark tactile-primary",
  secondary:
    "bg-surface text-ink border border-line tactile-surface",
  ghost:
    "bg-transparent text-body border border-transparent hover:text-primary hover:bg-blue-pale",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-xs sm:text-sm font-mono uppercase tracking-wider",
  md: "h-11 px-5 text-xs sm:text-sm font-mono uppercase tracking-wider",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  className,
  ariaLabel,
  onClick,
}: ButtonLinkProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium select-none whitespace-nowrap",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if (external || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        onClick={onClick}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      onClick={onClick}
      className={classes}
    >
      {children}
    </Link>
  );
}

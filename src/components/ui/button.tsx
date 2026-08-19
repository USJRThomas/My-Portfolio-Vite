import React from "react";
import { cn } from "@/lib/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "tertiary";
};

export function Button({ children, variant = "primary", className = "", ...props }: ButtonProps) {
  const variantStyles = {
    primary: "bg-[var(--color-text-primary)] text-[var(--color-bg)] hover:opacity-85",
    secondary: "bg-transparent text-[var(--color-text-primary)] border border-[var(--color-border)] hover:bg-[var(--color-surface)]",
    tertiary: "bg-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] px-0 py-0 rounded-none",
  };

  return (
    <button
      className={cn(
        "cursor-pointer inline-flex items-center justify-center font-medium transition-colors focus:outline-none px-5 py-2.5 rounded-full text-sm",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

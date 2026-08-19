import React from "react";
import { cn } from "@/lib/cn";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  children: React.ReactNode;
};

export function Badge({ children, className = "", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-[var(--color-border)] px-3 py-1 text-xs font-medium uppercase tracking-widest text-[var(--color-text-secondary)]",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

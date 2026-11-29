"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useGlassFallback } from "./use-glass-fallback";

export interface GlassCheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  fallback?: boolean;
}

const GlassCheckbox = React.forwardRef<HTMLInputElement, GlassCheckboxProps>(
  ({ className, fallback, ...props }, ref) => {
    const isFallback = useGlassFallback(fallback);

    return (
      <input
        type="checkbox"
        ref={ref}
        className={cn(
          "h-5 w-5 rounded cursor-pointer transition-colors focus:ring-2 focus:ring-[var(--ring)] focus:ring-offset-2 focus:ring-offset-[var(--background)]",
          isFallback
            ? "glass-fallback border-2 border-[var(--border)] bg-[var(--card)] accent-[var(--primary)]"
            : "glass-checkbox border border-[var(--glass-border)] bg-[var(--glass-surface)] accent-[var(--primary)] backdrop-blur-[var(--glass-blur)] shadow-sm",
          className,
        )}
        {...props}
      />
    );
  },
);
GlassCheckbox.displayName = "GlassCheckbox";

export { GlassCheckbox };

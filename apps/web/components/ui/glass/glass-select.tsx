import * as React from "react";
import { cn } from "@/lib/utils";
import { useGlassFallback } from "./use-glass-fallback";

export interface GlassSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
  fallback?: boolean;
}

const GlassSelect = React.forwardRef<HTMLSelectElement, GlassSelectProps>(
  ({ className, error, fallback, children, ...props }, ref) => {
    const isFallback = useGlassFallback(fallback);

    return (
      <div className="relative w-full">
        <select
          ref={ref}
          aria-invalid={error ? "true" : undefined}
          className={cn(
            "flex h-11 w-full rounded-md px-3 py-2 text-base disabled:cursor-not-allowed disabled:opacity-50 appearance-none pr-8 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]",
            isFallback
              ? "glass-fallback bg-[var(--card)] text-[var(--card-foreground)] border-2 border-[var(--border)]"
              : "glass-select text-[var(--foreground)]",
            error && "border-[var(--destructive)]",
            className,
          )}
          {...props}
        >
          {children}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-[var(--foreground)]">
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    );
  },
);

GlassSelect.displayName = "GlassSelect";

export { GlassSelect };

import * as React from "react";
import { cn } from "@/lib/utils";
import { useGlassFallback } from "./use-glass-fallback";

export interface GlassScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  ariaLabel: string;
  maxHeight?: string;
  className?: string;
  fallback?: boolean;
}

const GlassScrollArea = React.forwardRef<HTMLDivElement, GlassScrollAreaProps>(
  ({ children, ariaLabel, maxHeight = "max-h-[480px]", className, fallback, ...props }, ref) => {
    const isFallback = useGlassFallback(fallback);

    return (
      <div
        ref={ref}
        role="region"
        tabIndex={0}
        aria-label={ariaLabel}
        className={cn(
          "overflow-y-auto w-full rounded-lg glass-scrollbar focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]",
          maxHeight,
          isFallback ? "glass-fallback bg-[var(--card)]" : "glass-scroll-area glass-panel",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

GlassScrollArea.displayName = "GlassScrollArea";

export { GlassScrollArea };

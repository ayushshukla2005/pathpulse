"use client";

import * as React from "react";
import { GlassButton } from "./glass-button";
import { cn } from "@/lib/utils";

export interface GlassPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  ariaLabel?: string;
  className?: string;
}

export function GlassPagination({
  currentPage,
  totalPages,
  onPageChange,
  ariaLabel = "Pagination",
  className,
}: GlassPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label={ariaLabel}
      className={cn("flex items-center justify-center gap-2 py-4", className)}
    >
      <GlassButton
        type="button"
        size="sm"
        variant="secondary"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className="min-h-[36px] min-w-[36px] px-3"
      >
        Previous
      </GlassButton>

      <ul className="flex items-center gap-1">
        {pages.map((p) => {
          const isCurrent = p === currentPage;
          return (
            <li key={p}>
              <GlassButton
                type="button"
                size="sm"
                variant={isCurrent ? "primary" : "ghost"}
                aria-current={isCurrent ? "page" : undefined}
                onClick={() => onPageChange(p)}
                className="min-h-[36px] min-w-[36px] px-3"
              >
                {p}
              </GlassButton>
            </li>
          );
        })}
      </ul>

      <GlassButton
        type="button"
        size="sm"
        variant="secondary"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className="min-h-[36px] min-w-[36px] px-3"
      >
        Next
      </GlassButton>
    </nav>
  );
}

"use client";

import * as React from "react";
import { CheckCircle2, HelpCircle, Info, X, XCircle } from "lucide-react";
import { GlassButton } from "@/components/ui/glass";

export function VerificationPopover() {
  const [isOpen, setIsOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const popoverRef = React.useRef<HTMLDivElement>(null);

  const handleClose = React.useCallback(() => {
    setIsOpen(false);
    triggerRef.current?.focus();
  }, []);

  React.useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  return (
    <div className="relative inline-block">
      <GlassButton
        ref={triggerRef}
        type="button"
        id="verification-popover-trigger"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="verification-popover-content"
        size="sm"
        variant="secondary"
        onClick={() => {
          if (isOpen) {
            handleClose();
          } else {
            setIsOpen(true);
          }
        }}
        className="min-h-[32px] gap-1.5 text-xs font-semibold"
      >
        <Info className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
        <span>Verification Info</span>
      </GlassButton>

      {isOpen && (
        <div
          ref={popoverRef}
          id="verification-popover-content"
          role="dialog"
          aria-label="Verification level explanations"
          className="glass-panel absolute right-0 top-full z-50 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-xl p-4 shadow-xl text-[var(--foreground)]"
        >
          <div className="flex items-center justify-between pb-2 border-b border-[var(--border)] mb-3">
            <h3 className="text-sm font-bold">Verification Standards</h3>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close verification explanations"
              className="inline-flex h-6 w-6 items-center justify-center rounded text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-start gap-2">
              <CheckCircle2
                className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <strong className="block font-bold text-emerald-400">Confirmed</strong>
                <span className="text-[var(--muted-foreground)]">
                  Physically verified on-site by accredited reviewers or authorized staff.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <HelpCircle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <strong className="block font-bold text-amber-400">Unverified</strong>
                <span className="text-[var(--muted-foreground)]">
                  Reported or imported data awaiting audit. Never treated as guaranteed.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <XCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <strong className="block font-bold text-red-400">Unavailable</strong>
                <span className="text-[var(--muted-foreground)]">
                  Out of service or blocked. Never included in step-free routes.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

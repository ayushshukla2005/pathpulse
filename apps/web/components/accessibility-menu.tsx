"use client";

import * as React from "react";
import { Accessibility } from "lucide-react";
import { useA11y, TextScaleOption } from "@/lib/a11y/a11y-context";
import { GlassButton, GlassCheckbox } from "@/components/ui/glass";

const SCALE_OPTIONS: { scale: TextScaleOption; text: string }[] = [
  { scale: "0.875", text: "Small" },
  { scale: "1", text: "Default" },
  { scale: "1.25", text: "Large" },
  { scale: "1.5", text: "Extra large" },
];

export function AccessibilityMenu() {
  const { preferences, setTextScale, setHighContrast, setReducedMotion } = useA11y();
  const [isOpen, setIsOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const currentIndex =
    preferences.textScale === 0.875
      ? 0
      : preferences.textScale === 1.25
        ? 2
        : preferences.textScale === 1.5
          ? 3
          : 1;

  const currentValuetext = SCALE_OPTIONS[currentIndex]?.text ?? "Default";

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (raw === "0.875" || raw === "0") {
      setTextScale("0.875");
    } else if (raw === "1.25" || raw === "2") {
      setTextScale("1.25");
    } else if (raw === "1.5" || raw === "3") {
      setTextScale("1.5");
    } else {
      setTextScale("1");
    }
  };

  const handleSliderKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      const nextIdx = Math.min(SCALE_OPTIONS.length - 1, currentIndex + 1);
      const targetOption = SCALE_OPTIONS[nextIdx];
      if (targetOption) {
        setTextScale(targetOption.scale);
      }
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      const prevIdx = Math.max(0, currentIndex - 1);
      const targetOption = SCALE_OPTIONS[prevIdx];
      if (targetOption) {
        setTextScale(targetOption.scale);
      }
    }
  };

  return (
    <div className="relative inline-block text-left" ref={containerRef}>
      <GlassButton
        type="button"
        id="a11y-menu-button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls="a11y-menu-panel"
        size="sm"
        variant="secondary"
        onClick={() => setIsOpen((prev) => !prev)}
        className="min-h-[36px]"
      >
        <Accessibility className="mr-2 h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
        <span>Accessibility</span>
      </GlassButton>

      {isOpen && (
        <div
          id="a11y-menu-panel"
          role="region"
          aria-label="Accessibility settings"
          className="absolute right-0 z-50 mt-2 w-72 rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-xl text-[var(--card-foreground)] glass-panel"
        >
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="a11y-text-size-slider" className="block text-sm font-semibold">
                  Text Size
                </label>
                <span className="text-xs font-medium text-[var(--muted-foreground)]">
                  {currentValuetext}
                </span>
              </div>
              <input
                type="range"
                id="a11y-text-size-slider"
                min="0"
                max="3"
                step="1"
                value={currentIndex}
                onChange={handleSliderChange}
                onKeyDown={handleSliderKeyDown}
                aria-label="Text Size"
                aria-valuemin={0}
                aria-valuemax={3}
                aria-valuenow={currentIndex}
                aria-valuetext={currentValuetext}
                className="w-full h-2 rounded-lg bg-[var(--muted)] border border-[var(--glass-border)] cursor-pointer accent-[var(--primary)]"
              />
            </div>

            <div className="flex items-center justify-between">
              <label
                htmlFor="a11y-high-contrast-toggle"
                className="text-sm font-semibold cursor-pointer"
              >
                High Contrast
              </label>
              <GlassCheckbox
                id="a11y-high-contrast-toggle"
                checked={preferences.highContrast}
                onChange={(e) => setHighContrast(e.target.checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <label
                htmlFor="a11y-reduced-motion-toggle"
                className="text-sm font-semibold cursor-pointer"
              >
                Reduced Motion
              </label>
              <GlassCheckbox
                id="a11y-reduced-motion-toggle"
                checked={preferences.reducedMotion}
                onChange={(e) => setReducedMotion(e.target.checked)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

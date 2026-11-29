"use client";

import * as React from "react";

export function OsmAnnouncementBanner() {
  const [isDismissed, setIsDismissed] = React.useState(false);

  if (isDismissed) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Data source and verification announcement"
      className="glass-panel w-full border-b border-[var(--glass-border)] bg-[var(--glass-surface)] px-4 py-2.5 text-xs text-[var(--foreground)]"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <p className="leading-relaxed">
          Map data © OpenStreetMap contributors. Imported venue and accessibility data is unverified
          until physically inspected by authorized personnel.
        </p>
        <button
          type="button"
          onClick={() => setIsDismissed(true)}
          aria-label="Dismiss announcement"
          className="inline-flex min-h-[24px] min-w-[24px] shrink-0 items-center justify-center rounded border border-[var(--border)] px-2 py-0.5 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] cursor-pointer"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}

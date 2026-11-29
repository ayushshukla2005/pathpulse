"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ModerationLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const links = [
    {
      label: "Review Queue",
      href: pathname.startsWith("/moderation") ? pathname : "/moderation/reports",
    },
    { label: "Community Reports", href: "/reports" },
    { label: "Explore Venues", href: "/explore" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        <aside className="w-full md:w-64 shrink-0">
          <nav aria-label="Section navigation" className="glass-panel p-4 rounded-xl space-y-1">
            <div className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
              Moderation
            </div>
            {links.map((link) => {
              const isActive = link.href.startsWith("/moderation")
                ? pathname.startsWith("/moderation")
                : pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`block rounded-lg px-3 py-2 text-sm font-semibold transition-colors min-h-[36px] flex items-center ${
                    isActive
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "text-[var(--foreground)] hover:bg-[var(--muted)]"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </aside>
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </div>
  );
}

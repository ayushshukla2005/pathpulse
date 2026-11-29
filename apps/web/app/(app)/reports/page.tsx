"use client";

import * as React from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { REPORT_CATEGORY_LABELS, REPORT_STATUS_LABELS } from "@pathpulse/validation";
import { getMyReports } from "@/lib/api/reports";
import { GlassButton, GlassCard, GlassPagination, GlassScrollArea } from "@/components/ui/glass";

export default function MyReportsPage() {
  const [page, setPage] = React.useState(1);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["my-reports", page],
    queryFn: () => getMyReports(page, 20),
  });

  const reports = data?.data || [];
  const totalReports = data?.total || 0;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container mx-auto px-4 py-8 focus:outline-none"
    >
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">
              My Barrier Reports
            </h1>
            <p className="mt-1 text-base text-[var(--muted-foreground)]">
              Track the status and progress of accessibility barriers you have submitted.
            </p>
          </div>
          <GlassButton
            asChild
            variant="primary"
            size="sm"
            className="min-h-[36px] self-start sm:self-auto"
          >
            <Link href="/reports/new">Report a Barrier</Link>
          </GlassButton>
        </div>

        {isLoading && (
          <GlassCard className="p-8 text-center text-[var(--muted-foreground)]">
            Loading your reports...
          </GlassCard>
        )}

        {isError && (
          <div
            role="alert"
            className="p-4 border-2 border-red-500 rounded-lg bg-red-50 text-red-900 dark:bg-red-950 dark:text-red-200"
          >
            Failed to load your reports: {error instanceof Error ? error.message : "Network error"}
          </div>
        )}

        {!isLoading && !isError && reports.length === 0 && (
          <GlassCard className="text-center py-12">
            <svg
              aria-hidden="true"
              viewBox="0 0 160 120"
              fill="none"
              className="mx-auto mb-4 h-24 w-32 text-[var(--muted-foreground)]"
            >
              <rect
                x="44"
                y="24"
                width="72"
                height="80"
                rx="8"
                fill="var(--card)"
                stroke="var(--border)"
                strokeWidth="2"
              />
              <rect
                x="62"
                y="16"
                width="36"
                height="14"
                rx="4"
                fill="var(--muted)"
                stroke="var(--primary)"
                strokeWidth="2"
              />
              <path
                d="M 58 48 L 102 48"
                stroke="var(--muted-foreground)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M 58 64 L 102 64"
                stroke="var(--muted-foreground)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="4 4"
              />
              <path
                d="M 58 80 L 88 80"
                stroke="var(--muted-foreground)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="4 4"
              />
              <circle
                cx="106"
                cy="88"
                r="14"
                fill="var(--card)"
                stroke="var(--primary)"
                strokeWidth="2"
              />
              <path
                d="M 101 88 L 105 92 L 112 84"
                stroke="var(--primary)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h2 className="text-xl font-bold text-[var(--foreground)] mb-4">No Reports Yet</h2>
            <div className="space-y-4">
              <p className="text-base text-[var(--muted-foreground)] max-w-md mx-auto">
                You have not submitted any accessibility reports yet. If you encounter a broken
                lift, blocked ramp, or inaccessible entrance, let us know!
              </p>
              <GlassButton asChild variant="primary" size="lg" className="min-h-[44px]">
                <Link href="/reports/new">Submit Your First Report</Link>
              </GlassButton>
            </div>
          </GlassCard>
        )}

        {!isLoading && !isError && reports.length > 0 && (
          <div className="space-y-4">
            <p className="text-sm font-medium text-[var(--muted-foreground)]">
              Showing {reports.length} of {totalReports} report{totalReports !== 1 ? "s" : ""}
            </p>
            <GlassScrollArea ariaLabel="Report history list" className="p-3">
              <ul className="space-y-4" aria-label="My submitted accessibility reports">
                {reports.map((report) => {
                  const statusMeta = REPORT_STATUS_LABELS[report.status] || {
                    label: "Submitted",
                    explanation: "Your report has been received and is queued for verification.",
                  };
                  const formattedDate = new Date(report.created_at).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  });
                  const evidenceCount = report.evidence?.length || 0;

                  return (
                    <li key={report.id}>
                      <GlassCard className="hover:border-[var(--primary)] transition-colors">
                        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="space-y-2 max-w-2xl">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-sm font-bold tracking-wider px-2.5 py-0.5 rounded bg-[var(--muted)] text-[var(--foreground)] border border-[var(--glass-border)]">
                                {report.tracking_code}
                              </span>
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200">
                                Status: {statusMeta.label}
                              </span>
                            </div>

                            <h2 className="text-lg font-bold text-[var(--foreground)]">
                              {REPORT_CATEGORY_LABELS[report.category]}
                            </h2>

                            <p className="text-sm text-[var(--muted-foreground)] line-clamp-2">
                              {report.description}
                            </p>

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--muted-foreground)] pt-1">
                              {report.venue && (
                                <span>
                                  Venue: <strong>{report.venue.name}</strong>
                                </span>
                              )}
                              {report.facility && (
                                <span>
                                  Facility: <strong>{report.facility.name}</strong>
                                </span>
                              )}
                              <span>Submitted: {formattedDate}</span>
                              {evidenceCount > 0 && (
                                <span>
                                  {evidenceCount} photo{evidenceCount !== 1 ? "s" : ""} attached
                                </span>
                              )}
                            </div>
                          </div>

                          <GlassButton
                            asChild
                            variant="secondary"
                            size="sm"
                            className="min-h-[36px] shrink-0 self-start sm:self-center"
                          >
                            <Link href={`/reports/${report.id}`}>View Details</Link>
                          </GlassButton>
                        </div>
                      </GlassCard>
                    </li>
                  );
                })}
              </ul>
            </GlassScrollArea>

            {data && data.totalPages > 1 && (
              <GlassPagination
                currentPage={page}
                totalPages={data.totalPages}
                onPageChange={(p) => setPage(p)}
                ariaLabel="Pagination Navigation"
              />
            )}
          </div>
        )}
      </div>
    </main>
  );
}

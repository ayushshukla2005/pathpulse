import { GlassCard, GlassButton } from "@/components/ui/glass";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title = "No venues found",
  description = "No venues within this radius. Try a larger radius.",
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <GlassCard
      role="region"
      aria-label="No results"
      className="flex flex-col items-center justify-center p-8 text-center"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 160 120"
        fill="none"
        className="mb-4 h-24 w-32 text-[var(--muted-foreground)]"
      >
        <circle
          cx="80"
          cy="60"
          r="44"
          stroke="var(--border)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <circle cx="80" cy="60" r="28" stroke="var(--border)" strokeWidth="1.5" />
        <path
          d="M 80 42 C 70 42, 62 50, 62 60 C 62 73, 80 88, 80 88 C 80 88, 98 73, 98 60 C 98 50, 90 42, 80 42 Z"
          fill="var(--card)"
          stroke="var(--primary)"
          strokeWidth="2.5"
        />
        <circle cx="80" cy="58" r="4" fill="var(--primary)" />
        <path
          d="M 68 84 L 92 84"
          stroke="var(--muted-foreground)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="2 3"
        />
      </svg>
      <h3 className="mb-2 text-lg font-bold text-[var(--foreground)]">{title}</h3>
      <p className="mb-6 max-w-md text-sm text-[var(--muted-foreground)]">{description}</p>
      {actionLabel && onAction ? (
        <GlassButton type="button" onClick={onAction} className="min-h-[24px]">
          {actionLabel}
        </GlassButton>
      ) : null}
    </GlassCard>
  );
}

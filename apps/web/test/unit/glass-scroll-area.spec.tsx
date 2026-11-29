import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import * as React from "react";
import { GlassCard, GlassScrollArea } from "@/components/ui/glass";

describe("GlassScrollArea and Gradient Border", () => {
  beforeEach(() => {
    document.documentElement.removeAttribute("data-theme");
  });

  it("renders with correct role, tabindex, and aria-label", () => {
    render(
      <GlassScrollArea ariaLabel="Report history list" data-testid="scroll-region">
        <p>Scrollable content</p>
      </GlassScrollArea>,
    );

    const region = screen.getByRole("region", { name: "Report history list" });
    expect(region).toBeInTheDocument();
    expect(region).toHaveAttribute("tabindex", "0");
    expect(region).toHaveAttribute("aria-label", "Report history list");
    expect(region).toHaveClass("overflow-y-auto");
    expect(region).toHaveClass("glass-scrollbar");
    expect(region).toHaveTextContent("Scrollable content");
  });

  it("applies visible focus ring styles for keyboard navigation", () => {
    render(
      <GlassScrollArea ariaLabel="Keyboard scroll area">
        <div>Content</div>
      </GlassScrollArea>,
    );

    const region = screen.getByRole("region", { name: "Keyboard scroll area" });
    expect(region).toHaveClass("focus-visible:ring-2");
    expect(region).toHaveClass("focus-visible:ring-[var(--ring)]");
  });

  it("applies gradient border class on GlassCard in default mode", () => {
    render(
      <GlassCard gradientBorder data-testid="gradient-card">
        Card with gradient border
      </GlassCard>,
    );

    const card = screen.getByTestId("gradient-card");
    expect(card).toHaveClass("glass-card-gradient");
    expect(card).not.toHaveClass("glass-fallback");
  });

  it("falls back to solid border under high-contrast theme for gradient cards", () => {
    document.documentElement.setAttribute("data-theme", "high-contrast");

    render(
      <GlassCard gradientBorder data-testid="hc-gradient-card">
        High contrast card
      </GlassCard>,
    );

    const card = screen.getByTestId("hc-gradient-card");
    expect(card).toHaveClass("glass-fallback");
    expect(card).toHaveClass("border-2");
    expect(card).toHaveClass("border-[var(--border)]");
    expect(card).not.toHaveClass("glass-card-gradient");
  });

  it("falls back to solid background under high-contrast theme for scroll area", () => {
    document.documentElement.setAttribute("data-theme", "high-contrast");

    render(
      <GlassScrollArea ariaLabel="High contrast scroll area" data-testid="hc-scroll-region">
        Content
      </GlassScrollArea>,
    );

    const region = screen.getByTestId("hc-scroll-region");
    expect(region).toHaveClass("glass-fallback");
    expect(region).toHaveClass("bg-[var(--card)]");
  });
});

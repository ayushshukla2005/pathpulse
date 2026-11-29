import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import * as React from "react";
import { VerificationPopover } from "@/components/venues/verification-popover";

describe("VerificationPopover Component", () => {
  it("opens on trigger click, closes on Escape, and returns focus to trigger", () => {
    render(<VerificationPopover />);

    const trigger = screen.getByRole("button", { name: /verification info/i });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    const dialog = screen.getByRole("dialog", { name: /verification level explanations/i });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText("Confirmed")).toBeInTheDocument();
    expect(screen.getByText("Unverified")).toBeInTheDocument();
    expect(screen.getByText("Unavailable")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(document.activeElement).toBe(trigger);
  });

  it("can also close by clicking the close button", () => {
    render(<VerificationPopover />);

    const trigger = screen.getByRole("button", { name: /verification info/i });
    fireEvent.click(trigger);

    const closeBtn = screen.getByRole("button", { name: /close verification explanations/i });
    fireEvent.click(closeBtn);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(document.activeElement).toBe(trigger);
  });
});

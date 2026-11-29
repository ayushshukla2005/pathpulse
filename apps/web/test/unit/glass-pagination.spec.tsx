import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import * as React from "react";
import { GlassPagination } from "@/components/ui/glass/glass-pagination";

describe("GlassPagination Component", () => {
  it("does not render when totalPages is 1 or less", () => {
    const { container } = render(
      <GlassPagination currentPage={1} totalPages={1} onPageChange={() => {}} />,
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders previous, next and page numbers with aria-current on active page", () => {
    const onPageChange = vi.fn();
    render(
      <GlassPagination
        currentPage={2}
        totalPages={4}
        onPageChange={onPageChange}
        ariaLabel="Test Pagination"
      />,
    );

    const nav = screen.getByRole("navigation", { name: "Test Pagination" });
    expect(nav).toBeInTheDocument();

    const activePage = screen.getByRole("button", { name: "2" });
    expect(activePage).toHaveAttribute("aria-current", "page");

    const prevBtn = screen.getByRole("button", { name: /previous/i });
    expect(prevBtn).not.toBeDisabled();
    fireEvent.click(prevBtn);
    expect(onPageChange).toHaveBeenCalledWith(1);

    const nextBtn = screen.getByRole("button", { name: /next/i });
    expect(nextBtn).not.toBeDisabled();
    fireEvent.click(nextBtn);
    expect(onPageChange).toHaveBeenCalledWith(3);
  });
});

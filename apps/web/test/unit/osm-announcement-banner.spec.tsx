import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import * as React from "react";
import { OsmAnnouncementBanner } from "@/components/marketing/osm-announcement-banner";

describe("OsmAnnouncementBanner Component", () => {
  it("renders attribution text and dismisses on button click", () => {
    render(<OsmAnnouncementBanner />);

    expect(
      screen.getByText(
        /OpenStreetMap contributors.*Imported venue and accessibility data is unverified/i,
      ),
    ).toBeInTheDocument();

    const dismissBtn = screen.getByRole("button", { name: /dismiss/i });
    expect(dismissBtn).toBeInTheDocument();

    fireEvent.click(dismissBtn);

    expect(screen.queryByText(/OpenStreetMap contributors/i)).not.toBeInTheDocument();
  });
});

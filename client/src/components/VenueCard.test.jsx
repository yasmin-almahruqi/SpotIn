import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import VenueCard from "./VenueCard";

const venue = {
    _id: "abc123",
    name: "Al Bustan Grand Hall",
    area: "Al Bustan",
    maxGuests: 500,
    pricePerHour: 120,
    avgRating: 4.5,
}

describe("VenueCard", () => {
    it("shows the venue details and opens the right venue page", () => {
        render(<MemoryRouter><VenueCard venue={venue} /></MemoryRouter>)
        expect(screen.getByText("Al Bustan Grand Hall")).toBeInTheDocument()
        expect(screen.getByText("Al Bustan · 500 guests")).toBeInTheDocument()
        expect(screen.getByText(/OMR 120 \/ hour/)).toBeInTheDocument()
        expect(screen.getByText("4.5")).toBeInTheDocument()
        expect(screen.getByRole("link", { name: "View Details" })).toHaveAttribute("href", "/venues/abc123")
    })

    it("hides the rating when the venue has no reviews", () => {
        render(<MemoryRouter><VenueCard venue={{ ...venue, avgRating: null }} /></MemoryRouter>)
        expect(screen.queryByText("4.5")).not.toBeInTheDocument()
    })
})

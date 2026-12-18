import { describe, expect, it } from "vitest";
import { distanceKm } from "./utils";

// The Nearby page sorts the venues with this function, so the distance must be right.
describe("distanceKm (used by the Nearby page)", () => {
    it("gives 0 km when the user is at the venue", () => {
        expect(distanceKm(23.588, 58.3829, 23.588, 58.3829)).toBe(0)
    })

    it("gives the real distance between Qurum and Seeb (about 30 km)", () => {
        const km = distanceKm(23.6089, 58.47, 23.6703, 58.1891)
        expect(km).toBeGreaterThan(28)
        expect(km).toBeLessThan(32)
    })
})

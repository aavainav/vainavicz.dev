import { describe, expect, it } from "vitest";

import { toRandom } from "../src/map/random";

const names = Array.from({ length: 200 }, (_, index) => `module-${index}`);

describe("toRandom", () => {
    it("gives a name the number the design gives it", () => {
        expect(toRandom("workbench")).toBeCloseTo(0.3548898315, 10);
    });

    it("gives numbers from 0 to 1, spread over the whole range", () => {
        const numbers = names.map(toRandom);

        expect(numbers.every(number => number >= 0 && number < 1)).toBe(true);
        expect(Math.min(...numbers)).toBeLessThan(0.1);
        expect(Math.max(...numbers)).toBeGreaterThan(0.9);
    });

    it("gives names that differ by one character different numbers", () => {
        expect(new Set(names.map(toRandom)).size).toBe(names.length);
    });
});

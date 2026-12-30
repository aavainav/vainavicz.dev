import { describe, expect, it, vi } from "vitest";

import { createAtom } from "../src/drawings/atom";
import { createJupiter } from "../src/drawings/jupiter";
import { drawings, pickDrawing, IListedDrawing } from "../src/drawings/list";

/** Lists a drawing that is never loaded. */
function listDrawing(id: string, theme: string): IListedDrawing {
    return { id, name: id, theme, load: () => Promise.reject(new Error("Not loaded in this test.")) };
}

describe("drawings", () => {
    it("lists each drawing once, under the id of what it loads", async () => {
        const loaded = await Promise.all(drawings.map(async ({ id, load }) => ({ id, name: (await load()).name })));

        expect(loaded).toEqual([{ id: "atom", name: createAtom().name }, { id: "jupiter", name: createJupiter().name }]);
    });
});

describe("pickDrawing", () => {
    it("picks a theme first, then a drawing from it, so a theme of one comes up as often as a theme of three", () => {
        const listed = [listDrawing("atom", "Science"), listDrawing("mars", "Planets"), listDrawing("jupiter", "Planets"), listDrawing("saturn", "Planets")];
        const random = vi.spyOn(Math, "random");
        const pick = (theme: number, drawing: number): string => {
            random.mockReturnValueOnce(theme).mockReturnValueOnce(drawing);
            return pickDrawing(listed).id;
        };

        expect([pick(0, 0), pick(0.49, 0.99)]).toEqual(["atom", "atom"]);
        expect([pick(0.5, 0), pick(0.5, 0.5), pick(0.99, 0.99)]).toEqual(["mars", "jupiter", "saturn"]);
    });
});

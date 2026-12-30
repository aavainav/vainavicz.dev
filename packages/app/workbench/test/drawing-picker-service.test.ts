import { describe, expect, it, vi } from "vitest";

import { createJupiter } from "../src/drawings/jupiter";
import { IListedDrawing } from "../src/drawings/list";
import { DrawingPickerService } from "../src/services/drawing-picker";

/** Makes a service with the drawings given registered. */
function createPicker(...drawings: IListedDrawing[]): DrawingPickerService {
    const drawingPickerService = new DrawingPickerService();
    drawings.forEach(drawing => drawingPickerService.registerDrawing(drawing));
    return drawingPickerService;
}

/** Lists a drawing whose code arrives as Jupiter's does. */
function listDrawing(id: string, theme: string): IListedDrawing {
    return { id, name: id, theme, load: vi.fn(() => Promise.resolve(createJupiter())) };
}

describe("DrawingPickerService", () => {
    it("picks a theme first, then a drawing from it, so a theme of one comes up as often as a theme of three", async () => {
        const random = vi.spyOn(Math, "random");
        const pick = async (theme: number, drawing: number): Promise<ReadonlyArray<string>> => {
            const listed = [listDrawing("atom", "Science"), listDrawing("mars", "Planets"), listDrawing("jupiter", "Planets"), listDrawing("saturn", "Planets")];
            random.mockReturnValueOnce(theme).mockReturnValueOnce(drawing);
            await createPicker(...listed).pick();
            return listed.filter(({ load }) => vi.mocked(load).mock.calls.length > 0).map(({ id }) => id);
        };

        expect([await pick(0, 0), await pick(0.49, 0.99)]).toEqual([["atom"], ["atom"]]);
        expect([await pick(0.5, 0), await pick(0.5, 0.5), await pick(0.99, 0.99)]).toEqual([["mars"], ["jupiter"], ["saturn"]]);
    });

    it("holds the drawing picked once its code has arrived", async () => {
        const jupiter = createJupiter();
        const drawingPickerService = createPicker({ id: "jupiter", name: "Jupiter", theme: "Planets", load: () => Promise.resolve(jupiter) });
        expect(drawingPickerService.drawing.value).toBeUndefined();

        await drawingPickerService.pick();

        expect(drawingPickerService.drawing.value).toBe(jupiter);
        expect(drawingPickerService.hasFailed.value).toBe(false);
    });

    it("says that the drawing failed when its code doesn't arrive, and why in the console", async () => {
        const error = new Error("offline");
        const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
        const drawingPickerService = createPicker({ id: "atom", name: "Atom", theme: "Science", load: () => Promise.reject(error) });

        await drawingPickerService.pick();

        expect(drawingPickerService.hasFailed.value).toBe(true);
        expect(drawingPickerService.drawing.value).toBeUndefined();
        expect(logged).toHaveBeenCalledWith("The drawing Atom failed to load.", error);
    });
});

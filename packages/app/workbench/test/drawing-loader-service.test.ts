import { describe, expect, it, vi } from "vitest";

import { createJupiter } from "../src/drawings/jupiter";
import { drawings } from "../src/drawings/list";
import { DrawingLoaderService } from "../src/services/drawing-loader";

describe("DrawingLoaderService", () => {
    it("loads the one drawing it picks, and no other", async () => {
        const jupiter = createJupiter();
        const loads = drawings.map(drawing => vi.spyOn(drawing, "load").mockResolvedValue(jupiter));
        const drawingLoaderService = new DrawingLoaderService();
        expect(drawingLoaderService.drawing.value).toBeUndefined();

        await drawingLoaderService.load();

        expect(drawingLoaderService.drawing.value).toBe(jupiter);
        expect(drawingLoaderService.hasFailed.value).toBe(false);
        expect(loads.flatMap(load => load.mock.calls)).toHaveLength(1);
    });

    it("says that the drawing failed when its code doesn't arrive, and why in the console", async () => {
        const error = new Error("offline");
        const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
        drawings.forEach(drawing => vi.spyOn(drawing, "load").mockRejectedValue(error));
        const drawingLoaderService = new DrawingLoaderService();

        await drawingLoaderService.load();

        expect(drawingLoaderService.hasFailed.value).toBe(true);
        expect(drawingLoaderService.drawing.value).toBeUndefined();
        expect(logged).toHaveBeenCalledWith(expect.stringMatching(/^The drawing (Atom|Jupiter) failed to load\.$/), error);
    });
});

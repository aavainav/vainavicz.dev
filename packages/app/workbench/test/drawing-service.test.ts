import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeMediaQueryList } from "@common/testing";

import { DrawingService } from "../src/services/drawing";

/** Defines a fake of the browser's ResizeObserver. */
interface IResizeWatch {
    /** Everything watched. */
    readonly watched: ReadonlySet<Element>;

    /** Reports a change of size. */
    report: () => void;
}

/** Makes as many elements as asked for, each to be one of a drawing's. */
function createElements(count: number): SVGElement[] {
    return Array.from({ length: count }, () => document.createElementNS("http://www.w3.org/2000/svg", "g"));
}

/** Places an element on the page, as jsdom lays nothing out. */
function place(element: Element, left: number, top: number, width: number, height: number): void {
    vi.spyOn(element, "getBoundingClientRect").mockReturnValue(new DOMRect(left, top, width, height));
}

/** How far each name is moved. */
function toShifts(names: SVGElement[]): string[] {
    return names.map(({ style }) => style.getPropertyValue("--drawing-shift"));
}

/** Puts a fake in place of the browser's ResizeObserver. */
function fakeResizeObserver(): IResizeWatch {
    const watched = new Set<Element>();
    let report = (): void => undefined;
    vi.stubGlobal("ResizeObserver", class {
        constructor(callback: () => void) { report = callback; }
        disconnect(): void { watched.clear(); }
        observe(element: Element): void { watched.add(element); }
    });
    return { report: () => report(), watched };
}

/** How strongly an element is shown, from `0` to `1`. */
function toShown({ style }: SVGElement): number {
    return style.opacity === "" ? 1 : Number(style.opacity);
}

/** How much of a part's lines is drawn, from `0` to `1`. */
function toDrawn({ style }: SVGElement): number {
    return style.strokeDashoffset === "" ? 1 : 1 - Number(style.strokeDashoffset);
}

/** Runs the frames until none is asked for, and answers how long that took, in milliseconds. */
function finish(): number {
    const start = performance.now();
    vi.runAllTimers();
    return performance.now() - start;
}

/** How long a number of parts take to draw in, in milliseconds, once Shrub is drawn. */
function timeParts(count: number): number {
    const drawingService = new DrawingService();
    drawingService.drawShrub([], []);
    finish();

    drawingService.drawParts(createElements(count), createElements(count));
    return finish();
}

describe("DrawingService", () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("fades Shrub in, and what is around it near the end", () => {
        const [shrub, moons] = createElements(2);
        new DrawingService().drawShrub([shrub], [moons]);
        expect([shrub, moons].map(toShown)).toEqual([0, 0]);

        vi.advanceTimersByTime(1000);
        expect(toShown(shrub)).toBeGreaterThan(0.4);
        expect(toShown(moons)).toBe(0);

        vi.advanceTimersByTime(400);
        expect(toShown(moons)).toBeGreaterThan(0);
        expect(toShown(moons)).toBeLessThan(toShown(shrub));

        finish();
        expect([shrub, moons].map(toShown)).toEqual([1, 1]);
    });

    it("draws the parts in one at a time, the first one first, each with its mark, once Shrub is nearly there", () => {
        const drawingService = new DrawingService();
        const [shrub, ...parts] = createElements(4);
        const marks = createElements(3);
        drawingService.drawShrub([shrub], []);
        drawingService.drawParts(parts, marks);

        vi.advanceTimersByTime(1100);
        expect(toShown(shrub)).toBeGreaterThan(0.5);
        expect(parts.map(({ style }) => style.visibility)).toEqual(["hidden", "hidden", "hidden"]);
        expect(marks.map(toShown)).toEqual([0, 0, 0]);

        vi.advanceTimersByTime(600);
        expect(parts.map(({ style }) => style.visibility)).toEqual(["", "", "hidden"]);
        expect(toDrawn(parts[0])).toBeGreaterThan(toDrawn(parts[1]));
        expect(toShown(marks[0])).toBeGreaterThan(toShown(marks[1]));
        expect(toShown(marks[2])).toBe(0);

        finish();
        expect(parts.map(toDrawn)).toEqual([1, 1, 1]);
        expect(marks.map(toShown)).toEqual([1, 1, 1]);
    });

    it("draws twenty parts in no more time than six, and three in less", () => {
        // the last frame can fall just after the end
        expect(Math.abs(timeParts(20) - timeParts(6))).toBeLessThan(20);
        expect(timeParts(3)).toBeLessThan(timeParts(6) - 1000);
    });

    it("asks for no frame once it is finished, nor for an app with no modules", () => {
        const drawingService = new DrawingService();
        drawingService.drawShrub(createElements(1), createElements(1));
        drawingService.drawParts(createElements(2), createElements(2));
        expect(vi.getTimerCount()).toBeGreaterThan(0);
        vi.advanceTimersByTime(5000);
        expect(vi.getTimerCount()).toBe(0);

        drawingService.drawParts([], []);

        expect(vi.getTimerCount()).toBe(0);
    });

    it("starts another app's parts at once, partway through the last one's, and leaves those as they were", () => {
        const drawingService = new DrawingService();
        const [shrub, before, after] = createElements(3);
        drawingService.drawShrub([shrub], []);
        const stop = drawingService.drawParts([before], []);
        vi.advanceTimersByTime(1700);
        const drawn = toDrawn(before);
        expect(drawn).toBeGreaterThan(0);
        expect(drawn).toBeLessThan(1);

        stop();
        drawingService.drawParts([after], []);
        vi.advanceTimersByTime(100);

        expect(toDrawn(after)).toBeGreaterThan(0);
        expect(toDrawn(before)).toBe(drawn);
        expect(toShown(shrub)).toBe(1);
    });

    it("keeps another app's parts waiting while Shrub fades in", () => {
        const drawingService = new DrawingService();
        const [shrub, before, after] = createElements(3);
        drawingService.drawShrub([shrub], []);
        const stop = drawingService.drawParts([before], []);
        vi.advanceTimersByTime(600);

        stop();
        drawingService.drawParts([after], []);
        vi.advanceTimersByTime(400);
        expect(after.style.visibility).toBe("hidden");

        vi.advanceTimersByTime(400);
        expect(after.style.visibility).toBe("");
    });

    it("shows the finished drawing straight away with reduced motion", () => {
        vi.stubGlobal("matchMedia", (query: string) => fakeMediaQueryList(query, query === "(prefers-reduced-motion: reduce)"));
        const drawingService = new DrawingService();
        const [shrub, moons, part, mark] = createElements(4);

        drawingService.drawShrub([shrub], [moons]);
        drawingService.drawParts([part], [mark]);

        expect([shrub, moons, mark].map(toShown)).toEqual([1, 1, 1]);
        expect(toDrawn(part)).toBe(1);
        expect(part.style.visibility).toBe("");
        expect(vi.getTimerCount()).toBe(0);
    });

    it("draws no more once it is stopped", () => {
        const drawingService = new DrawingService();
        const stopShrub = drawingService.drawShrub(createElements(1), []);
        const stopParts = drawingService.drawParts(createElements(1), []);

        stopShrub();
        stopParts();

        expect(vi.getTimerCount()).toBe(0);
    });

    it("moves a name that would run under the list of apps to the left of it, and no other", () => {
        const { report } = fakeResizeObserver();
        const [list, under, beside, above, below, past] = createElements(6);
        place(list, 1000, 100, 200, 200);
        place(under, 900, 150, 130, 16);
        place(beside, 800, 150, 130, 16);
        place(above, 900, 50, 130, 16);
        place(below, 900, 400, 130, 16);
        place(past, 1210, 150, 130, 16);

        new DrawingService().keepClear([under, beside, above, below, past], list);
        report();

        // it ends 12 pixels short of the list
        expect(toShifts([under, beside, above, below, past])).toEqual(["-42px", "", "", "", ""]);
    });

    it("works the names out again as something changes size, until it is stopped", () => {
        const { report, watched } = fakeResizeObserver();
        const [list, name] = createElements(2);
        place(list, 1000, 100, 200, 200);
        place(name, 900, 150, 130, 16);
        const stop = new DrawingService().keepClear([name], list);
        report();
        expect([...watched]).toEqual([document.body, list, name]);

        place(list, 1200, 100, 200, 200);
        report();
        expect(toShifts([name])).toEqual([""]);

        stop();
        expect(watched.size).toBe(0);
    });

    it("leaves the names where they are when the list is a row across the page", () => {
        const { report } = fakeResizeObserver();
        const [list, name] = createElements(2);
        place(list, 32, 60, 936, 200);
        place(name, 600, 200, 130, 16);

        new DrawingService().keepClear([name], list);
        report();

        expect(toShifts([name])).toEqual([""]);
    });
});

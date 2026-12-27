import { act } from "react";
import { vi } from "vitest";

/** Defines the browser's side of a canvas, which jsdom has none of: frames run when a test says, and each colour drawn with is kept. */
export interface IFakeCanvas {
    /** Every colour a line has been drawn in since the last time they were cleared. */
    readonly strokes: Set<string>;

    /** Whether a frame is waiting to be drawn. */
    isDrawing: () => boolean;
    /** Draws every frame of the seconds given. */
    run: (seconds: number) => void;
}

/** Gives every canvas a context to draw on, 480 by 360, until the test ends. */
export function fakeCanvas(): IFakeCanvas {
    const strokes = new Set<string>();
    let frame: FrameRequestCallback | undefined;
    let now = performance.now();

    vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(360);
    vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(480);
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(function (this: HTMLCanvasElement) {
        const ignored = (): void => undefined;
        const context = {
            arc: ignored,
            beginPath: ignored,
            canvas: this,
            clearRect: ignored,
            fill: ignored,
            lineTo: ignored,
            setTransform: ignored,
            stroke: () => strokes.add(context.strokeStyle),
            strokeStyle: ""
        };
        return context as unknown as RenderingContext;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {
        frame = undefined;
    });
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
        frame = callback;
        return 1;
    });
    vi.stubGlobal("ResizeObserver", class {
        constructor(
            private readonly resized: () => void) {
        }

        disconnect(): void {
            return;
        }

        observe(): void {
            this.resized();
        }
    });

    return {
        isDrawing: () => frame !== undefined,
        run: seconds => act(() => {
            for (let count = 0; count < seconds * 50; count++) {
                now += 20;
                frame?.(now);
            }
        }),
        strokes
    };
}

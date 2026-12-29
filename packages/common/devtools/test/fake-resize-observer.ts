import { act } from "react";
import { vi } from "vitest";

import { IMapSize } from "../src/map/stars";

/** Gives everything observed the size given until the test ends, as jsdom lays nothing out, and answers how to change it. */
export function fakeResizeObserver(size: IMapSize): (next: IMapSize) => void {
    const resized = new Set<(size: IMapSize) => void>();

    vi.stubGlobal("ResizeObserver", class {
        private readonly report = (contentRect: IMapSize): void => this.callback([{ contentRect }]);

        constructor(
            private readonly callback: (entries: ReadonlyArray<{ readonly contentRect: IMapSize }>) => void) {
        }

        disconnect(): void {
            resized.delete(this.report);
        }

        observe(): void {
            resized.add(this.report);
            this.report(size);
        }
    });

    return next => act(() => resized.forEach(report => report(next)));
}

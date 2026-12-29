import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ListeningService } from "../src/services/listening";

/** How often each listener has heard the event, by its name. */
function readTimes(listeningService: ListeningService): Record<string, number> {
    return Object.fromEntries(listeningService.listeners.value.map(({ name, times }) => [name, times]));
}

describe("ListeningService", () => {
    beforeEach(() => void vi.useFakeTimers());
    afterEach(() => void vi.useRealTimers());

    it("counts what each way of listening hears: every time, the first, every second, and once it goes quiet", () => {
        const listeningService = new ListeningService();
        listeningService.listen();

        listeningService.raise();
        listeningService.raise();
        listeningService.raise();
        listeningService.raise();
        expect(readTimes(listeningService)).toEqual({ debounce: 0, filter: 2, on: 4, once: 1 });

        vi.advanceTimersByTime(500);
        expect(readTimes(listeningService)).toEqual({ debounce: 1, filter: 2, on: 4, once: 1 });
    });

    it("raises every listener as one hears the event", () => {
        const listeningService = new ListeningService();
        listeningService.listen();
        const changed = vi.fn();
        listeningService.listeners.onChanged(changed);

        listeningService.raise();

        // on and once
        expect(changed).toHaveBeenCalledTimes(2);
        expect(changed).toHaveBeenLastCalledWith(listeningService.listeners.value);
    });

    it("hears nothing once stopped, not even what was still to go quiet, and starts afresh", () => {
        const listeningService = new ListeningService();
        const listening = listeningService.listen();
        listeningService.raise();

        listening.remove();
        listeningService.raise();
        vi.advanceTimersByTime(500);
        expect(readTimes(listeningService)).toEqual({ debounce: 0, filter: 0, on: 1, once: 1 });

        listeningService.listen();
        expect(readTimes(listeningService)).toEqual({ debounce: 0, filter: 0, on: 0, once: 0 });
        listeningService.raise();
        expect(readTimes(listeningService)).toEqual({ debounce: 0, filter: 0, on: 1, once: 1 });
    });
});

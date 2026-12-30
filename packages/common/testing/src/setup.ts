import { afterEach } from "vitest";

import { fakeMediaQueryList } from "./media-query";
import { unmountAll } from "./mounted";

// React warns about updates outside act unless it is told it is under test
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// jsdom has no matchMedia, so every query goes unmatched, as on a desktop; a test playing a phone stubs one that matches
if (typeof window !== "undefined") {
    window.matchMedia = query => fakeMediaQueryList(query, false);

    // nor a ResizeObserver, as it lays nothing out; a test about something's size stubs one that reports it
    window.ResizeObserver ??= class {
        disconnect(): void {}
        observe(): void {}
        unobserve(): void {}
    };

    // its scrollTo only warns that it isn't there; a test about scrolling spies on it
    window.scrollTo = () => undefined;
}

afterEach(() => unmountAll());

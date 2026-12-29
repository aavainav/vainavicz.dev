import { act } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { waitFor } from "@common/testing";
import { WorkbenchBootstrapper } from "@shrub-app/workbench";

import { EventEmitterBootstrapper } from "../src";

describe("EventEmitterModule", () => {
    afterEach(() => history.replaceState(null, "", "/"));

    it("has a page on the site, with what it is for, the code to use it with and a demo at work", async () => {
        // jsdom has no canvas for the shrub to be drawn on
        vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
        history.replaceState(null, "", "/module/event-emitter");
        document.body.innerHTML = `<div id="root"></div>`;

        await WorkbenchBootstrapper.start({ bootstrappers: [EventEmitterBootstrapper] });
        await waitFor(() => document.querySelector("#workbench-module__description") !== null);

        expect(document.querySelector("#workbench-module__name")!.textContent).toBe("event-emitter");
        expect(document.querySelector("#workbench-module__description")!.textContent).toContain("Typed events.");
        expect(document.querySelector("#workbench-module__sample")!.textContent).toContain(`new EventEmitter<number>("saved")`);

        act(() => document.querySelector<HTMLElement>("#event-emitter__raise")!.click());
        act(() => document.querySelector<HTMLElement>("#event-emitter__raise")!.click());
        expect(["on", "once", "filter", "debounce"].map(name => document.querySelector(`#event-emitter__${name} td:last-child`)!.textContent)).toEqual(["2", "1", "1", "0"]);
    });
});

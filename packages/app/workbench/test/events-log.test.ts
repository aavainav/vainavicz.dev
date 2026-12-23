import { createElement } from "react";
import { describe, expect, it } from "vitest";

import { mount } from "@common/testing";

import { EventsLog } from "../src/components/events-log";
import { IEventEntry } from "../src/services";

/** Two minutes and eleven seconds past two this afternoon, by the clock the test runs on, so the log shows `14:02:11` in any timezone. */
const afternoon = new Date(2026, 11, 23, 14, 2, 11).getTime();

/** Five minutes and three seconds past nine this morning, by the same clock: `09:05:03`. */
const morning = new Date(2026, 11, 23, 9, 5, 3).getTime();

/** Draws the log of the entries given. */
function drawLog(entries: ReadonlyArray<IEventEntry>): HTMLElement {
    return mount(createElement(EventsLog, { entries })).container;
}

/** The log's rows, top to bottom, each its cells' text. */
function readRows(container: HTMLElement): (string | null)[][] {
    return [...container.querySelectorAll("tbody tr")].map(row => [...row.querySelectorAll("td")].map(cell => cell.textContent));
}

describe("EventsLog", () => {
    it("lists each event newest first: when it was raised, its service, its name and what it carried", () => {
        const container = drawLog([
            { at: morning, detail: "dark", id: 1, name: "theme-changed", service: "workbench-theme-service" },
            { at: afternoon, detail: "atom-forms", id: 2, name: "tabs-changed", service: "workspace-tab-service" }
        ]);

        expect([...container.querySelectorAll("th")].map(heading => heading.textContent)).toEqual(["Time", "Service", "Event", "Detail"]);
        expect(readRows(container)).toEqual([
            ["14:02:11", "workspace-tab-service", "tabs-changed", "atom-forms"],
            ["09:05:03", "workbench-theme-service", "theme-changed", "dark"]
        ]);
    });

    it("marks each time with the moment it stands for", () => {
        const container = drawLog([{ at: afternoon, detail: "dark", id: 1, name: "theme-changed", service: "workbench-theme-service" }]);

        expect(container.querySelector("time")?.getAttribute("datetime")).toBe(new Date(afternoon).toISOString());
    });

    it("says so before any event is logged", () => {
        const container = drawLog([]);

        expect(container.querySelector("table")).toBeNull();
        expect(container.querySelector("#workbench-panel__no-events")?.textContent).toBe("Nothing logged yet: each event a module registers shows here as its service raises it.");
    });
});

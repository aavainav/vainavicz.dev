import { createElement } from "react";
import { describe, expect, it } from "vitest";

import { mount } from "@common/testing";

import { ServicesTable } from "../src/components/services-table";
import { ICatalogEntry } from "../src/services";

/** Three services as the catalog lists them: one created, one created that takes it, and one not created that takes two. */
const entries: ICatalogEntry[] = [
    { dependencies: [], isCreated: true, key: "service-collection", lifetime: "scoped" },
    { dependencies: ["service-collection"], isCreated: true, key: "workbench-service-catalog-service", lifetime: "scoped" },
    { dependencies: ["workbench-storage-service", "workspace-project-service"], isCreated: false, key: "workspace-tab-service", lifetime: "singleton" }
];

/** Draws the table of the entries given. */
function drawTable(listed: ICatalogEntry[]): HTMLElement {
    return mount(createElement(ServicesTable, { entries: listed })).container;
}

/** What each of the table's rows says, cell by cell. */
function readRows(container: HTMLElement): string[][] {
    return [...container.querySelectorAll("tbody tr")].map(row => [...row.querySelectorAll("td")].map(cell => cell.textContent ?? ""));
}

describe("ServicesTable", () => {
    it("draws a row for each service, in the order given: its key, its lifetime, what it takes, and whether it is created", () => {
        const container = drawTable(entries);

        expect([...container.querySelectorAll("thead th")].map(heading => heading.textContent)).toEqual(["Service", "Lifetime", "Depends on", "Created"]);
        expect(readRows(container)).toEqual([
            ["service-collection", "scoped", "—", "● created"],
            ["workbench-service-catalog-service", "scoped", "service-collection", "● created"],
            ["workspace-tab-service", "singleton", "workbench-storage-service, workspace-project-service", "○ not created"]
        ]);
    });

    it("mutes the row of a service not created", () => {
        expect([...drawTable(entries).querySelectorAll("tbody tr")].map(row => row.classList.contains("panel__row--uncreated"))).toEqual([false, false, true]);
    });

    it("marks the ● of a service created, so it takes the purple", () => {
        expect([...drawTable(entries).querySelectorAll("tbody tr")].map(row => row.querySelector(".panel__mark")?.textContent ?? null)).toEqual(["●", "●", null]);
    });
});

import { createElement } from "react";
import { describe, expect, it } from "vitest";

import { ServicesContext } from "@common/react";
import { createServices, mount } from "@common/testing";

import { ServicesGraph } from "../src/components/services-graph";
import { ICatalogEntry, IServiceGraphService, ServiceGraphService } from "../src/services";

/** An entry for a singleton service, created unless said otherwise, taking the keys given. */
function createEntry(key: string, dependencies: string[] = [], isCreated = true): ICatalogEntry {
    return { dependencies, isCreated, key, lifetime: "singleton" };
}

/** Draws the graph of the entries given over a real graph service. */
function drawGraph(entries: ICatalogEntry[]): HTMLElement {
    const services = createServices(registration => registration.register<IServiceGraphService, ServiceGraphService>(IServiceGraphService, ServiceGraphService));
    return mount(createElement(ServicesContext.Provider, { value: services }, createElement(ServicesGraph, { entries }))).container;
}

/** Where each service's dot is, by key: across, then down. */
function readDots(container: HTMLElement): Record<string, number[]> {
    return Object.fromEntries([...container.querySelectorAll("[id^='workbench-panel__service-']")].map(service => {
        const dot = service.querySelector("circle");
        return [service.id.replace("workbench-panel__service-", ""), [Number(dot?.getAttribute("cx")), Number(dot?.getAttribute("cy"))]];
    }));
}

/** Whether the service's dot and name are drawn as not created. */
function readUncreated(container: HTMLElement, key: string): boolean[] {
    const service = container.querySelector(`#workbench-panel__service-${key}`);
    return [
        service?.querySelector("circle")?.classList.contains("services-graph__dot--uncreated") ?? false,
        service?.querySelector("text")?.classList.contains("services-graph__name--uncreated") ?? false
    ];
}

describe("ServicesGraph", () => {
    it("puts each service in its level's column, under the level's heading, each column past the longest name of the one before", () => {
        const container = drawGraph([createEntry("storage"), createEntry("status"), createEntry("theme", ["storage"]), createEntry("sky", ["theme"])]);

        expect([...container.querySelectorAll(".services-graph__heading")].map(heading => heading.textContent)).toEqual(["Level 0 · depends on nothing", "Level 1", "Level 2"]);
        expect(readDots(container)).toEqual({ sky: [623, 52], status: [40, 76], storage: [40, 52], theme: [338, 52] });
        expect(container.querySelector("#workbench-panel__service-theme text")?.getAttribute("x")).toBe("350");
    });

    it("draws a line from each service to the end of the name of each it takes, with an end mark per service taken", () => {
        const container = drawGraph([createEntry("storage"), createEntry("theme", ["storage"]), createEntry("panel", ["storage"]), createEntry("sky", ["theme", "missing"])]);

        expect([...container.querySelectorAll("#workbench-panel__links path")].map(path => path.getAttribute("d"))).toEqual([
            "M338 52 C222 52 222 52 106 52",
            "M338 76 C222 76 222 52 106 52",
            "M623 52 C507 52 507 52 391 52"
        ]);
        expect([...container.querySelectorAll("#workbench-panel__links circle")].map(end => [end.getAttribute("cx"), end.getAttribute("cy")])).toEqual([["106", "52"], ["391", "52"]]);
    });

    it("draws a service not created hollow, its name muted", () => {
        const container = drawGraph([createEntry("compile", [], false), createEntry("storage")]);

        expect(readUncreated(container, "compile")).toEqual([true, true]);
        expect(readUncreated(container, "storage")).toEqual([false, false]);
    });

    it("is an image to a screen reader, named for what it shows", () => {
        const graph = drawGraph([createEntry("storage")]).querySelector("#workbench-panel__graph");

        expect(graph?.getAttribute("role")).toBe("img");
        expect(graph?.getAttribute("aria-label")).toBe("The services in columns, by what they depend on");
    });
});

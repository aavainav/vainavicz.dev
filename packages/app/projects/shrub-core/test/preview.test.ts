import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { mount } from "@common/testing";

import Preview from "../src/components/preview";
import { source } from "../src/source";

/** Draws the chart. */
function drawChart(): HTMLElement {
    return mount(createElement(Preview)).container;
}

/** The chart's steps, each its title (its number first, if it has one) and the note under it. */
function readSteps(container: HTMLElement): string[][] {
    return [...container.querySelectorAll("text.workflow__title")].flatMap(title => {
        const note = title.nextElementSibling;
        return note?.classList.contains("workflow__note") ? [[title.textContent ?? "", note.textContent ?? ""]] : [];
    });
}

/** The sample's numbered comments, each its number and the method it names, counted only where that method is declared under it. */
function readNumberedMethods(): string[][] {
    return [...source.matchAll(/\/\/ (\d)\. (\w+):[^\n]*\n\s+(?:async )?\2\(/g)].map(match => match.slice(1, 3));
}

/** The names of the sample's modules, in the order it declares them. */
function readModuleNames(): string[] {
    return [...source.matchAll(/readonly name = "([^"]+)";/g)].map(match => match[1]);
}

describe("Preview", () => {
    it("numbers its steps as the sample numbers the methods they run", () => {
        const numbered = readSteps(drawChart()).map(([title]) => /^(\d) (\w+)/.exec(title)?.slice(1, 3)).filter(step => step !== undefined);

        expect(numbered).toEqual([["1", "initialize"], ["2", "configureServices"], ["3", "configure"]]);
        expect(readNumberedMethods()).toEqual(numbered);
    });

    it("starts with the sample's own call, and names its modules in the order they load: the workbench, then the sample's", () => {
        const container = drawChart();
        // the sample's workspace depends on the site's workbench, which it imports rather than declares
        const modules = ["workbench", ...readModuleNames()];
        const steps = readSteps(container);

        expect(source).toContain(`await ${container.querySelector("text.workflow__title")?.textContent};`);
        expect(modules).toEqual(["workbench", "workspace", "project-shrub-core"]);
        expect(steps[0]).toEqual(["discover: dependencies first", modules.join(", ")]);
        expect(steps[3]).toEqual(["3 configure the next module", modules.join(", then ")]);
    });

    it("credits @shrub/core to its author, linking to its repository, as the sample's first line does", () => {
        const credit = drawChart().querySelector(".workflow__credit");
        const link = credit?.querySelector("a");

        expect(credit?.textContent).toContain("@shrub/core is written by Jeremy Vainavicz");
        expect([link?.getAttribute("href"), link?.target, link?.rel]).toEqual(["https://github.com/jjvainav/shrub", "_blank", "noreferrer"]);
        expect(source).toMatch(/^\/\/ @shrub\/core is Jeremy Vainavicz's /);
    });
});

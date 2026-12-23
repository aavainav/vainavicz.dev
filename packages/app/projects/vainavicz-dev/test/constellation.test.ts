import { act, createElement } from "react";
import { describe, expect, it, vi } from "vitest";
import { mount } from "@common/testing";

import { Constellation } from "../src/components/constellation";
import { IComposedModule } from "../src/services/composition";
import { asWritten } from "./main";

/** Defines a star as drawn: its name, where it is, its shapes, and which way its name runs. */
interface IDrawnStar {
    /** Where its name is anchored: `start` beside the star, `middle` under it. */
    readonly anchor: string | null;
    /** Its module's name. */
    readonly name: string;
    /** Its shapes' classes, in order. */
    readonly shapes: ReadonlyArray<string>;
    /** Where it is across the chart. */
    readonly x: number;
    /** Where it is down the chart. */
    readonly y: number;
}

/** The names of the projects main.tsx lists, as written. */
const projects = ["project-atom-forms", "project-atom-workbench", "project-control-panel", "project-records-bot", "project-shrub-core", "project-vainavicz-dev"];

/** Draws the chart of the modules given, as main.tsx would put them together, started and styled, with the star given chosen. */
function draw(modules: IComposedModule[], chosen?: string, onChoose: (name: string | undefined) => void = () => undefined): HTMLElement {
    return mount(createElement(Constellation, { chosen, composition: { isStarted: true, isStyled: true, modules }, onChoose })).container;
}

/** Each star the chart drew, in order, its shapes those the eye sees: not the unseen circle a click chooses it in. */
function readStars(container: HTMLElement): IDrawnStar[] {
    return [...container.querySelectorAll("[id^='vainavicz-dev-preview__star-']")].map(star => {
        const shapes = [...star.querySelectorAll("circle:not(.constellation__target)")];
        const name = star.querySelector("text");
        return {
            anchor: name?.getAttribute("text-anchor") ?? null,
            name: name?.textContent ?? "",
            shapes: shapes.map(shape => shape.getAttribute("class") ?? ""),
            x: Number(shapes[0].getAttribute("cx")),
            y: Number(shapes[0].getAttribute("cy"))
        };
    });
}

describe("Constellation", () => {
    it("draws a star per module, named, in columns from the modules that need nothing to those nothing needs", () => {
        const stars = readStars(draw(asWritten));
        const across = (name: string) => stars.find(star => star.name === name)!.x;

        expect(stars.map(star => star.name)).toEqual(asWritten.map(module => module.name));
        expect(Math.max(across("react"), across("react-router"))).toBeLessThan(across("workbench"));
        expect(across("workbench")).toBeLessThan(across("workspace"));
        expect(across("workspace")).toBeLessThan(Math.min(...projects.map(across)));
    });

    it("draws the workbench as the bright star, the workspace as a planet with its core, and the rest as bodies, filled when listed and hollow when not", () => {
        const shapes = Object.fromEntries(readStars(draw(asWritten)).map(star => [star.name, star.shapes]));

        expect(shapes["workbench"]).toEqual(["constellation__sun", "constellation__sun-core"]);
        expect(shapes["workspace"]).toEqual(["constellation__planet", "constellation__planet-core"]);
        expect(shapes["react"]).toEqual(["constellation__body-ring", "constellation__body constellation__body--needed"]);
        expect(shapes["project-atom-forms"]).toEqual(["constellation__body-ring", "constellation__body"]);
    });

    it("draws the workspace dashed and empty when it loads only for the projects", () => {
        const modules = asWritten.map(module => module.name === "workspace" ? { ...module, isListed: false, listedAs: undefined } : module);
        const workspace = readStars(draw(modules)).find(star => star.name === "workspace");
        expect(workspace?.shapes).toEqual(["constellation__planet constellation__planet--needed"]);
    });

    it("draws a line from each module to each one it needs", () => {
        const container = draw(asWritten);
        const stars = new Map(readStars(container).map(star => [star.name, star]));
        const lines = [...container.querySelectorAll("#vainavicz-dev-preview__links path")].map(line => line.getAttribute("d"));
        const expected = asWritten.flatMap(module => module.dependencies.map(name => {
            const from = stars.get(module.name)!;
            const to = stars.get(name)!;
            return `M${from.x} ${from.y} L${to.x} ${to.y}`;
        }));

        expect(lines).toEqual(expected);
        expect(lines).toHaveLength(10);
    });

    it("names the last column's stars beside them, and the others under them", () => {
        const anchors = Object.fromEntries(readStars(draw(asWritten)).map(star => [star.name, star.anchor]));
        expect(projects.map(name => anchors[name])).toEqual(["start", "start", "start", "start", "start", "start"]);
        expect(["control-panel", "react", "react-router", "workbench", "workspace"].map(name => anchors[name])).toEqual(["middle", "middle", "middle", "middle", "middle"]);
    });

    it("spreads a column evenly about the middle, however many stars it has", () => {
        const downOf = (modules: IComposedModule[]) => readStars(draw(modules)).filter(star => star.name.startsWith("project-")).map(star => star.y);
        expect(downOf(asWritten)).toEqual([70, 130, 190, 250, 310, 370]);
        expect(downOf(asWritten.filter(module => module.name !== "project-atom-forms"))).toEqual([70, 145, 220, 295, 370]);
    });

    it("makes each star a button, named for a screen reader with whether main.tsx lists it, and hides what only the eye needs", () => {
        const container = draw(asWritten);
        const stars = [...container.querySelectorAll("[id^='vainavicz-dev-preview__star-']")];

        expect(container.querySelector("svg")?.getAttribute("aria-label")).toBe("What main.tsx loads");
        expect(stars.map(star => [star.getAttribute("role"), star.getAttribute("tabindex")])).toEqual(stars.map(() => ["button", "0"]));
        expect(stars.map(star => star.getAttribute("aria-label"))).toEqual(["control-panel, loaded for another module", "react, loaded for another module", "react-router, loaded for another module", "workbench, loaded for another module", "workspace", ...projects]);
        expect(container.querySelectorAll("svg > g[aria-hidden='true']")).toHaveLength(3);
    });

    it("chooses a star when it is clicked, or Enter or Space is pressed on it, and lets go of the chosen one the same way", () => {
        const onChoose = vi.fn<(name: string | undefined) => void>();
        const container = draw(asWritten, "workspace", onChoose);
        const star = (name: string) => container.querySelector(`#vainavicz-dev-preview__star-${name}`)!;
        const space = new KeyboardEvent("keydown", { bubbles: true, cancelable: true, key: " " });

        act(() => star("react").dispatchEvent(new MouseEvent("click", { bubbles: true })));
        act(() => star("workbench").dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, key: "Enter" })));
        act(() => star("project-shrub-core").dispatchEvent(space));
        act(() => star("workspace").dispatchEvent(new MouseEvent("click", { bubbles: true })));

        expect(onChoose.mock.calls).toEqual([["react"], ["workbench"], ["project-shrub-core"], [undefined]]);
        expect(space.defaultPrevented).toBe(true);
    });

    it("rings the chosen star, presses it, and lights the lines to what it needs and from what needs it", () => {
        const container = draw(asWritten, "workspace");
        const stars = readStars(container);
        const at = (name: string) => stars.find(star => star.name === name)!;
        const line = (from: string, to: string) => `M${at(from).x} ${at(from).y} L${at(to).x} ${at(to).y}`;

        expect(stars.filter(star => star.shapes.includes("constellation__chosen")).map(star => star.name)).toEqual(["workspace"]);
        expect(at("workspace").shapes).toEqual(["constellation__planet", "constellation__planet-core", "constellation__chosen"]);
        expect([...container.querySelectorAll("[aria-pressed='true']")].map(star => star.id)).toEqual(["vainavicz-dev-preview__star-workspace"]);
        expect([...container.querySelectorAll(".constellation__link--lit")].map(lit => lit.getAttribute("d"))).toEqual([line("workspace", "workbench"), ...projects.map(name => line(name, "workspace"))]);
    });
});

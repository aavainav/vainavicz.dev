import { describe, expect, it } from "vitest";

import { ILine } from "../src/map/branches";
import { createLayout, ILayout } from "../src/map/layout";
import { IMapSize, IPoint } from "../src/map/stars";
import { createTree, IMapModule } from "../src/map/tree";

import { fewModules, manyModules, someModules } from "./sample-modules";

const shell = "workbench";
const wide: IMapSize = { height: 1000, width: 1100 };
const phone: IMapSize = { height: 420, width: 390 };

/** The map of an app's modules. */
function toLayout(modules: ReadonlyArray<IMapModule>, size: IMapSize = wide): ILayout {
    return createLayout(createTree(modules, shell), shell, size);
}

/** Where a module's star is. */
function toPlace({ stars }: ILayout, name: string): IPoint {
    const { x, y } = stars.get(name)!;
    return { x, y };
}

/** The lines that leave the shell for what plugs into it. */
function findFirstLines(layout: ILayout): ReadonlyArray<ILine> {
    const { x, y } = toPlace(layout, shell);
    return layout.lines.filter(({ isDashed, points }) => !isDashed && points[0].x === x && points[0].y === y);
}

describe("createLayout", () => {
    it("draws a shell on its own as one star", () => {
        const { dots, lines, stars } = toLayout([{ name: shell, dependencies: [] }]);

        expect([...stars.keys()]).toEqual([shell]);
        expect([dots, lines]).toEqual([[], []]);
    });

    it("leads from the shell to every module's star, line by line, through the star it hangs from", () => {
        for (const size of [wide, phone]) {
            for (const modules of [fewModules, someModules, manyModules]) {
                const layout = toLayout(modules, size);

                for (const { host, name } of createTree(modules, shell)) {
                    const way = layout.lines.filter(({ serves }) => serves.includes(name)).map(({ points }) => points);
                    const stops = [toPlace(layout, shell), ...way.map(points => points[points.length - 1])];

                    expect(way.map(points => points[0])).toEqual(stops.slice(0, -1));
                    expect(stops[stops.length - 1]).toEqual(toPlace(layout, name));
                    expect(stops).toContainEqual(toPlace(layout, host));
                }
            }
        }
    });

    it("gives three modules or fewer a line each from the star they hang from, in their own colours", () => {
        expect(findFirstLines(toLayout(fewModules)).map(({ colorOf }) => colorOf).sort()).toEqual(["services", "workspace"]);
    });

    it("has more than three share stems, in the colour of the star they leave, each ending at a dot", () => {
        const layout = toLayout(someModules);
        const stems = findFirstLines(layout);

        expect(stems.map(({ colorOf }) => colorOf)).toEqual([shell, shell]);
        for (const { points, serves } of stems) {
            expect(layout.dots).toContainEqual({ ...points[points.length - 1], colorOf: shell, radius: 4, serves });
        }
    });

    it("dashes the lines to the roots, and no other", () => {
        const { lines } = toLayout(someModules);

        expect(lines.filter(({ isDashed }) => isDashed).map(({ serves }) => serves)).toEqual([["react"], ["react-router"]]);
    });

    it("puts every dot on a line that serves the same modules", () => {
        const { dots, lines } = toLayout(manyModules);

        expect(dots.length).toBeGreaterThan(0);
        for (const { serves, x, y } of dots) {
            expect(lines.find(line => line.serves === serves)?.points).toContainEqual({ x, y });
        }
    });

    it("gives the same map every time for the same modules", () => {
        expect(toLayout(manyModules)).toEqual(toLayout(manyModules));
    });

    it("draws a line to a module still loading, or whose import failed", () => {
        const { lines } = toLayout([...fewModules, { name: "loading" }]);

        expect(lines).toContainEqual(expect.objectContaining({ colorOf: "loading", serves: ["loading"] }));
    });
});

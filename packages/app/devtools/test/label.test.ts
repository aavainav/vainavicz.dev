import { describe, expect, it } from "vitest";

import { placeLabels, ILabel } from "../src/map/label";
import { createLayout, ILayout } from "../src/map/layout";
import { IMapSize } from "../src/map/stars";
import { createTree, IMapModule } from "../src/map/tree";

import { fewModules, manyModules, someModules } from "./sample-modules";

const shell = "workbench";
const wide: IMapSize = { height: 1000, width: 1100 };
const phone: IMapSize = { height: 420, width: 390 };
const nothingNoted: ReadonlySet<string> = new Set();

/** The map of an app's modules. */
function toLayout(modules: ReadonlyArray<IMapModule>, size: IMapSize = wide): ILayout {
    return createLayout(createTree(modules, shell), shell, size);
}

/** The names of the modules whose labels are hidden. */
function findHidden(labels: ReadonlyMap<string, ILabel>): ReadonlyArray<string> {
    return [...labels].filter(([, { isHidden }]) => isHidden).map(([name]) => name);
}

describe("placeLabels", () => {
    it("centres a name above its star, and a root's below it, where there is room", () => {
        const layout = toLayout(fewModules);
        const labels = placeLabels(layout, wide, nothingNoted);

        for (const name of ["project", "react"]) {
            const { radius, x, y } = layout.stars.get(name)!;
            const label = labels.get(name)!;

            expect(label.align).toBe("center");
            expect(label.x + label.width / 2).toBeCloseTo(x);
            expect(name === "react" ? label.y - y : y - label.y - label.height).toBeCloseTo(radius + 5);
        }
    });

    it("shows every name of 5 modules, 12 or 32 on a wide map", () => {
        for (const modules of [fewModules, someModules, manyModules]) {
            const labels = placeLabels(toLayout(modules), wide, nothingNoted);

            expect([...labels.keys()].sort()).toEqual(modules.map(({ name }) => name).sort());
            expect(findHidden(labels)).toEqual([]);
        }
    });

    it("hides a name there is no room for, but still places it", () => {
        const labels = placeLabels(toLayout(manyModules, phone), phone, nothingNoted);

        expect(labels.size).toBe(manyModules.length);
        expect(findHidden(labels).length).toBeGreaterThan(0);
        expect(findHidden(labels)).not.toContain(shell);
    });

    it("shows no name over another, over another's star, or off the map", () => {
        for (const size of [wide, phone]) {
            for (const modules of [fewModules, someModules, manyModules]) {
                const layout = toLayout(modules, size);
                const shown = [...placeLabels(layout, size, new Set(["project", "tool-1", "chart-2"]))].filter(([, { isHidden }]) => !isHidden);

                for (const [name, { height, width, x, y }] of shown) {
                    const names = shown.filter(([other, label]) => other !== name && x < label.x + label.width && label.x < x + width && y < label.y + label.height && label.y < y + height);
                    const stars = [...layout.stars.values()].filter(star => star.name !== name && x < star.x + star.radius && star.x - star.radius < x + width && y < star.y + star.radius && star.y - star.radius < y + height);

                    expect([names, stars]).toEqual([[], []]);
                    expect(x >= 0 && y >= 0 && x + width <= size.width && y + height <= size.height).toBe(true);
                }
            }
        }
    });

    it("leaves room under a name for its module's status", () => {
        const layout = toLayout(fewModules);
        const plain = placeLabels(layout, wide, nothingNoted).get("project")!;
        const noted = placeLabels(layout, wide, new Set(["project"])).get("project")!;

        expect(noted.height).toBe(plain.height * 2);
        expect(noted.y + noted.height).toBeCloseTo(plain.y + plain.height);
    });

    it("writes smaller names for many modules", () => {
        const [some, many] = [someModules, manyModules].map(modules => placeLabels(toLayout(modules), wide, nothingNoted).get(shell)!);

        expect(many.fontSize).toBeLessThan(some.fontSize);
    });

    it("gives the same places every time for the same map", () => {
        const layout = toLayout(manyModules, phone);

        expect(placeLabels(layout, phone, nothingNoted)).toEqual(placeLabels(layout, phone, nothingNoted));
    });
});

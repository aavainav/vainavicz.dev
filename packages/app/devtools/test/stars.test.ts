import { describe, expect, it } from "vitest";

import { placeStars, IMapSize, IStar } from "../src/map/stars";
import { createTree, IMapModule } from "../src/map/tree";

import { fewModules, manyModules, someModules } from "./sample-modules";

const shell = "workbench";
const wide: IMapSize = { height: 1000, width: 1100 };
/** Sizes the map might be drawn at: beside the pages, on a small laptop, and above them on a phone. */
const sizes: ReadonlyArray<IMapSize> = [wide, { height: 640, width: 700 }, { height: 420, width: 390 }];
const shellAlone: ReadonlyArray<IMapModule> = [{ name: shell, dependencies: [] }];

/** The stars of an app's modules, in the order they were placed. */
function toStars(modules: ReadonlyArray<IMapModule>, size: IMapSize = wide): ReadonlyArray<IStar> {
    return [...placeStars(createTree(modules, shell), shell, size).values()];
}

/** The star of the module named. */
function findStar(stars: ReadonlyArray<IStar>, name: string): IStar {
    return stars.find(star => star.name === name)!;
}

describe("placeStars", () => {
    it("places a shell on its own in the middle, near the bottom", () => {
        expect(toStars(shellAlone)).toEqual([{ angle: 0, distance: 0, isRoot: false, name: shell, radius: 24, x: 550, y: 880 }]);
    });

    it("places a star for every module, whole and inside the map, at any size", () => {
        for (const size of sizes) {
            for (const modules of [shellAlone, fewModules, someModules, manyModules]) {
                const stars = toStars(modules, size);

                expect(stars.map(({ name }) => name).sort()).toEqual(modules.map(({ name }) => name).sort());
                expect(stars.filter(({ radius, x, y }) => x < radius || x > size.width - radius || y < radius || y > size.height - radius)).toEqual([]);
            }
        }
    });

    it("keeps the stars from touching", () => {
        for (const size of sizes) {
            for (const modules of [fewModules, someModules, manyModules]) {
                const stars = toStars(modules, size);
                const gaps = stars.flatMap((star, index) => stars.slice(index + 1).map(other => Math.hypot(star.x - other.x, star.y - other.y) - star.radius - other.radius));

                expect(Math.min(...gaps)).toBeGreaterThan(0);
            }
        }
    });

    it("places the shell's roots below it, and everything else above", () => {
        const stars = toStars(someModules);
        const { y } = findStar(stars, shell);

        expect(stars.filter(star => star.y > y).map(({ name }) => name)).toEqual(["react", "react-router"]);
        expect(stars.filter(star => star.isRoot).map(({ name }) => name)).toEqual(["react", "react-router"]);
    });

    it("places each module further out than the one it hangs from", () => {
        const stars = toStars(manyModules);

        for (const { host, name } of createTree(manyModules, shell)) {
            expect(findStar(stars, name).distance).toBeGreaterThan(findStar(stars, host).distance);
        }
    });

    it("places a module's fullest branch in the middle of the others", () => {
        const stars = toStars(someModules).filter(({ name }) => name === "workspace" || name.startsWith("tool"));

        expect([...stars].sort((a, b) => a.angle - b.angle).map(({ name }) => name)).toEqual(["tool-2", "workspace", "tool-1", "tool-3"]);
    });

    it("gives the same places every time for the same modules", () => {
        expect(toStars(manyModules)).toEqual(toStars(manyModules));
    });

    it("draws smaller stars for many modules", () => {
        expect(findStar(toStars(manyModules), "charts").radius).toBeLessThan(findStar(toStars(someModules), "workspace").radius);
    });

    it("places a module still loading, or whose import failed, straight from the shell", () => {
        const stars = toStars([...shellAlone, { name: "loading" }]);

        expect(findStar(stars, "loading")).toMatchObject({ angle: 0.12, isRoot: false });
    });
});

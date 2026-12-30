import { describe, expect, it } from "vitest";

import { createAtom } from "../src/drawings/atom";
import { createJupiter } from "../src/drawings/jupiter";
import { drawings } from "../src/drawings/list";

describe("drawings", () => {
    it("lists each drawing once, under the id of what it loads", async () => {
        const loaded = await Promise.all(drawings.map(async ({ id, load }) => ({ id, name: (await load()).name })));

        expect(loaded).toEqual([{ id: "atom", name: createAtom().name }, { id: "jupiter", name: createJupiter().name }]);
    });
});

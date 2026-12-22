import { describe, expect, it } from "vitest";

import { modules } from "../src/modules";
import { source } from "../src/source";

/** Each name main.tsx imports, from `import ... from "x";` and `import "x";`. */
const importPattern = /^import (?:.+ from )?"([^"]+)";$/gm;

describe("modules", () => {
    it("holds what main.tsx imports, and nothing else", () => {
        const imports = [...source.matchAll(importPattern)].map(match => match[1]);
        expect(Object.keys(modules).toSorted()).toEqual(imports.toSorted());
    });
});

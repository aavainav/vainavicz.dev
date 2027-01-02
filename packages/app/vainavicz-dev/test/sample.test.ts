/// <reference types="node" />

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { sample } from "../src/sample";

const source = readFileSync(join(import.meta.dirname, "../../../web/src/main.tsx"), "utf8");

describe("sample", () => {
    it("has only imports that main.tsx still has, and starts the site as it does", () => {
        const imports = sample.split("\n").filter(line => line.startsWith("import "));

        expect(imports).not.toHaveLength(0);
        // only these, as the sample leaves out some of the file, and need not list every app
        for (const line of [...imports, "await WorkbenchBootstrapper.start({ bootstrappers: ["]) {
            expect(sample).toContain(line);
            expect(source).toContain(line);
        }
    });
});

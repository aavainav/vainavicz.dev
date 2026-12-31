/// <reference types="node" />

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { page } from "../src/page";

const repoFolder = join(import.meta.dirname, "../../../..");

describe("page", () => {
    it("shows code that the file it names still has: its imports, and how it starts the site", () => {
        const source = readFileSync(join(repoFolder, page.sample!.file), "utf8");
        const imports = page.sample!.code.split("\n").filter(line => line.startsWith("import "));

        expect(imports).not.toHaveLength(0);
        // only these, as the sample leaves out some of the file, and need not list every app
        for (const line of [...imports, "await WorkbenchBootstrapper.start({ bootstrappers: ["]) {
            expect(page.sample!.code).toContain(line);
            expect(source).toContain(line);
        }
    });
});

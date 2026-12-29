/// <reference types="node" />

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const appImport = /["']@(app|shrub-app)\//;
const packageFolder = join(import.meta.dirname, "..");
const sourceFolder = join(packageFolder, "src");

describe("@common/devtools", () => {
    it("depends on no app's package", () => {
        const manifest = readFileSync(join(packageFolder, "package.json"), "utf8");

        expect(manifest).not.toMatch(appImport);
    });

    it("imports no app's package", () => {
        const files = readdirSync(sourceFolder, { encoding: "utf8", recursive: true }).filter(file => /\.tsx?$/.test(file));

        const importing = files.filter(file => appImport.test(readFileSync(join(sourceFolder, file), "utf8")));

        expect(files).toContain("index.ts");
        expect(importing).toEqual([]);
    });
});

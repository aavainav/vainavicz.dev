/// <reference types="node" />

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { page } from "../src/page";

const repoFolder = join(import.meta.dirname, "../../../..");

describe("page", () => {
    it("shows the code of the file it names, without its doc comment", () => {
        const source = readFileSync(join(repoFolder, page.sample!.file), "utf8").replaceAll("\r\n", "\n");

        expect(page.sample!.code).toBe(source.replace(/^\/\*\*.*\*\/\n/m, "").trimEnd());
    });
});

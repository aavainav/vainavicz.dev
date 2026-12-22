/// <reference types="node" />
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { source } from "../src/source";

/** The workbench's bootstrapper, which source.ts copies; a path rather than `new URL(path, import.meta.url)`, which Vite rewrites to the address it serves the file at. */
const bootstrapperPath = resolve(dirname(fileURLToPath(import.meta.url)), "../../../workbench/src/bootstrapper.ts");

describe("source", () => {
    it("is the workbench's bootstrapper.ts, word for word", () => {
        expect(source).toBe(readFileSync(bootstrapperPath, "utf8").replaceAll("\r\n", "\n").trimEnd());
    });
});

/// <reference types="node" />
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { source } from "../src/source";

/** The site's own entry, which source.ts copies; a path rather than `new URL(path, import.meta.url)`, which Vite rewrites to the address it serves the file at. */
const mainPath = resolve(dirname(fileURLToPath(import.meta.url)), "../../../../web/src/main.tsx");

describe("source", () => {
    it("is the site's main.tsx, word for word", () => {
        expect(source).toBe(readFileSync(mainPath, "utf8").replaceAll("\r\n", "\n").trimEnd());
    });
});

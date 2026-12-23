/// <reference types="node" />
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { source } from "../src/source";

/** The bot's rules, which source.ts copies; a path rather than `new URL(path, import.meta.url)`, which Vite rewrites to the address it serves the file at. */
const composeMessagePath = resolve(dirname(fileURLToPath(import.meta.url)), "../src/compose-message.ts");

describe("source", () => {
    it("is compose-message.ts, word for word", () => {
        expect(source).toBe(readFileSync(composeMessagePath, "utf8").replaceAll("\r\n", "\n").trimEnd());
    });
});

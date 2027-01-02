/// <reference types="node" />

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { sample } from "../src/sample";

const source = readFileSync(join(import.meta.dirname, "../src/modules/reminders.ts"), "utf8").replaceAll("\r\n", "\n");

describe("sample", () => {
    it("is the code of the reminders module, without its doc comment", () => {
        expect(sample).toBe(source.replace(/^\/\*\*.*\*\/\n/m, "").trimEnd());
    });
});

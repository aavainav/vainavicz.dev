/// <reference types="node" />

import { join } from "node:path";
import { compile } from "sass-embedded";
import { describe, expect, it } from "vitest";

const { css } = compile(join(import.meta.dirname, "../theme/_main.scss"));

/** Gives every selector in the stylesheet, those inside a media or container query included. */
function getSelectors(): string[] {
    return [...css.matchAll(/([^{};]+)\{/g)]
        .map(match => match[1].trim())
        .filter(prelude => !prelude.startsWith("@"))
        .flatMap(prelude => prelude.split(",").map(selector => selector.trim()));
}

describe("the theme", () => {
    it("styles nothing outside the devtools", () => {
        const selectors = getSelectors();

        expect(selectors).toContain(".devtools__header");
        expect(selectors.filter(selector => !selector.startsWith(".devtools"))).toEqual([]);
    });

    it("sets and reads no custom property but its own", () => {
        const set = [...css.matchAll(/^\s*(--[\w-]+):/gm)].map(match => match[1]);
        const read = [...css.matchAll(/var\((--[\w-]+)/g)].map(match => match[1]);

        expect(set).toContain("--devtools-ink");
        expect([...set, ...read].filter(name => !name.startsWith("--devtools-"))).toEqual([]);
    });

    it("has ten tones, and lets a failed module's colour win over its tone", () => {
        const tones = getSelectors().filter(selector => /^\.devtools--tone-\d$/.test(selector));

        expect(tones).toHaveLength(10);
        expect(css.lastIndexOf(".devtools--failed")).toBeGreaterThan(css.lastIndexOf(".devtools--tone-"));
    });
});

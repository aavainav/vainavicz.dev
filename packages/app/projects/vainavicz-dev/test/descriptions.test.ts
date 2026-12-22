import { describe, expect, it } from "vitest";

import { descriptions } from "../src/descriptions";
import { modules } from "../src/modules";
import { asWritten } from "./main";

describe("descriptions", () => {
    it("describes exactly the modules main.tsx loads as written", () => {
        expect(Object.keys(descriptions).toSorted()).toEqual(asWritten.map(module => module.name).toSorted());
    });

    it("names, for each module main.tsx lists, the package it imports the module's bootstrapper from", () => {
        const listed = asWritten.filter(module => module.listedAs !== undefined);
        const exporter = (name: string) => Object.keys(modules).find(key => Object.hasOwn(modules[key], name));
        expect(listed.map(module => descriptions[module.name].package)).toEqual(listed.map(module => exporter(module.listedAs!)));
    });
});

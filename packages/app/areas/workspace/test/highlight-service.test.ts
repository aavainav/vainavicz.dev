import { describe, expect, it } from "vitest";

import { HighlightService } from "../src/services";

describe("HighlightService", () => {
    it("colours a declaration's keywords and types, and leaves the rest plain", () => {
        const [line] = new HighlightService().highlight("export class FormsProject implements IProject {");

        expect(line).toEqual([
            { kind: "keyword", text: "export" },
            { kind: "plain", text: " " },
            { kind: "keyword", text: "class" },
            { kind: "plain", text: " " },
            { kind: "type", text: "FormsProject" },
            { kind: "plain", text: " " },
            { kind: "keyword", text: "implements" },
            { kind: "plain", text: " " },
            { kind: "type", text: "IProject" },
            { kind: "plain", text: " {" }
        ]);
    });

    it("colours a string whole, capitals and all", () => {
        const [line] = new HighlightService().highlight("    readonly stack = [\"React\"];");

        expect(line).toEqual([
            { kind: "plain", text: "    " },
            { kind: "keyword", text: "readonly" },
            { kind: "plain", text: " stack = [" },
            { kind: "string", text: "\"React\"" },
            { kind: "plain", text: "];" }
        ]);
    });

    it("colours each line of a doc comment whole", () => {
        expect(new HighlightService().highlight("/** Citations, drawn as\n *  the paper form. */")).toEqual([
            [{ kind: "comment", text: "/** Citations, drawn as" }],
            [{ kind: "comment", text: " *  the paper form. */" }]
        ]);
    });
});

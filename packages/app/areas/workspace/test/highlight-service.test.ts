import { describe, expect, it } from "vitest";

import { HighlightService } from "../src/services";

describe("HighlightService", () => {
    it("colours an import's keywords, its names, its module and its brackets", () => {
        const [line] = new HighlightService().highlight("import { ReportEditor } from \"@forms/report-editor\";");

        expect(line).toEqual([
            { kind: "keyword", text: "import" },
            { kind: "plain", text: " " },
            { kind: "punctuation", text: "{" },
            { kind: "plain", text: " " },
            { kind: "type", text: "ReportEditor" },
            { kind: "plain", text: " " },
            { kind: "punctuation", text: "}" },
            { kind: "plain", text: " " },
            { kind: "keyword", text: "from" },
            { kind: "plain", text: " " },
            { kind: "string", text: "\"@forms/report-editor\"" },
            { kind: "punctuation", text: ";" }
        ]);
    });

    it("colours a call, a member's call with type arguments, and the types they take", () => {
        const [line] = new HighlightService().highlight("followParentTheme(setup.get<IThemeService>(IThemeService));");

        expect(line).toEqual([
            { kind: "function", text: "followParentTheme" },
            { kind: "punctuation", text: "(" },
            { kind: "plain", text: "setup" },
            { kind: "punctuation", text: "." },
            { kind: "function", text: "get" },
            { kind: "punctuation", text: "<" },
            { kind: "type", text: "IThemeService" },
            { kind: "punctuation", text: ">(" },
            { kind: "type", text: "IThemeService" },
            { kind: "punctuation", text: "));" }
        ]);
    });

    it("colours an object's keys, in quotes or not, apart from their values", () => {
        const [line] = new HighlightService().highlight("{ \"day-night-mode\": { enabled: false }, layout: \"paper\", count: 3 }");

        expect(line).toEqual([
            { kind: "punctuation", text: "{" },
            { kind: "plain", text: " " },
            { kind: "property", text: "\"day-night-mode\"" },
            { kind: "punctuation", text: ":" },
            { kind: "plain", text: " " },
            { kind: "punctuation", text: "{" },
            { kind: "plain", text: " " },
            { kind: "property", text: "enabled" },
            { kind: "punctuation", text: ":" },
            { kind: "plain", text: " " },
            { kind: "literal", text: "false" },
            { kind: "plain", text: " " },
            { kind: "punctuation", text: "}," },
            { kind: "plain", text: " " },
            { kind: "property", text: "layout" },
            { kind: "punctuation", text: ":" },
            { kind: "plain", text: " " },
            { kind: "string", text: "\"paper\"" },
            { kind: "punctuation", text: "," },
            { kind: "plain", text: " " },
            { kind: "property", text: "count" },
            { kind: "punctuation", text: ":" },
            { kind: "plain", text: " " },
            { kind: "literal", text: "3" },
            { kind: "plain", text: " " },
            { kind: "punctuation", text: "}" }
        ]);
    });

    it("colours every way of writing a number", () => {
        const [line] = new HighlightService().highlight("const sizes = [0x1F, 1_000, 2.5e3];");

        expect(line).toEqual([
            { kind: "keyword", text: "const" },
            { kind: "plain", text: " sizes " },
            { kind: "punctuation", text: "=" },
            { kind: "plain", text: " " },
            { kind: "punctuation", text: "[" },
            { kind: "literal", text: "0x1F" },
            { kind: "punctuation", text: "," },
            { kind: "plain", text: " " },
            { kind: "literal", text: "1_000" },
            { kind: "punctuation", text: "," },
            { kind: "plain", text: " " },
            { kind: "literal", text: "2.5e3" },
            { kind: "punctuation", text: "];" }
        ]);
    });

    it("colours a JSX tag and its attributes, a dashed one among them", () => {
        const [line] = new HighlightService().highlight("<ReportEditor aria-hidden={true} role=\"author\" />");

        expect(line).toEqual([
            { kind: "punctuation", text: "<" },
            { kind: "type", text: "ReportEditor" },
            { kind: "plain", text: " " },
            { kind: "property", text: "aria-hidden" },
            { kind: "punctuation", text: "={" },
            { kind: "literal", text: "true" },
            { kind: "punctuation", text: "}" },
            { kind: "plain", text: " " },
            { kind: "property", text: "role" },
            { kind: "punctuation", text: "=" },
            { kind: "string", text: "\"author\"" },
            { kind: "plain", text: " " },
            { kind: "punctuation", text: "/>" }
        ]);
    });

    it("colours a member's and an optional one's names as keys, and the types and keywords after them", () => {
        const [line] = new HighlightService().highlight("    onChange?: (source: string) => void;");

        expect(line).toEqual([
            { kind: "plain", text: "    " },
            { kind: "property", text: "onChange" },
            { kind: "punctuation", text: "?:" },
            { kind: "plain", text: " " },
            { kind: "punctuation", text: "(" },
            { kind: "property", text: "source" },
            { kind: "punctuation", text: ":" },
            { kind: "plain", text: " string" },
            { kind: "punctuation", text: ")" },
            { kind: "plain", text: " " },
            { kind: "punctuation", text: "=>" },
            { kind: "plain", text: " " },
            { kind: "keyword", text: "void" },
            { kind: "punctuation", text: ";" }
        ]);
    });

    it("takes no name before == or => for a key, nor one before a ternary's colon, nor a member for a keyword", () => {
        expect(new HighlightService().highlight("if (a==b) run(c=>c);\nconst view = module.default ? a : b;")).toEqual([
            [
                { kind: "keyword", text: "if" },
                { kind: "plain", text: " " },
                { kind: "punctuation", text: "(" },
                { kind: "plain", text: "a" },
                { kind: "punctuation", text: "==" },
                { kind: "plain", text: "b" },
                { kind: "punctuation", text: ")" },
                { kind: "plain", text: " " },
                { kind: "function", text: "run" },
                { kind: "punctuation", text: "(" },
                { kind: "plain", text: "c" },
                { kind: "punctuation", text: "=>" },
                { kind: "plain", text: "c" },
                { kind: "punctuation", text: ");" }
            ],
            [
                { kind: "keyword", text: "const" },
                { kind: "plain", text: " view " },
                { kind: "punctuation", text: "=" },
                { kind: "plain", text: " module" },
                { kind: "punctuation", text: "." },
                { kind: "plain", text: "default " },
                { kind: "punctuation", text: "?" },
                { kind: "plain", text: " a " },
                { kind: "punctuation", text: ":" },
                { kind: "plain", text: " b" },
                { kind: "punctuation", text: ";" }
            ]
        ]);
    });

    it("colours a comment after code, and one over lines a line at a time", () => {
        expect(new HighlightService().highlight("const form = \"Demo Citation\"; // the form\n/* one\n   two */ open();")).toEqual([
            [
                { kind: "keyword", text: "const" },
                { kind: "plain", text: " form " },
                { kind: "punctuation", text: "=" },
                { kind: "plain", text: " " },
                { kind: "string", text: "\"Demo Citation\"" },
                { kind: "punctuation", text: ";" },
                { kind: "plain", text: " " },
                { kind: "comment", text: "// the form" }
            ],
            [{ kind: "comment", text: "/* one" }],
            [
                { kind: "comment", text: "   two */" },
                { kind: "plain", text: " " },
                { kind: "function", text: "open" },
                { kind: "punctuation", text: "();" }
            ]
        ]);
    });

    it("colours a template over lines, and a string in single quotes", () => {
        expect(new HighlightService().highlight("const text = `one\ntwo ${name}`;\nrequire('x');")).toEqual([
            [
                { kind: "keyword", text: "const" },
                { kind: "plain", text: " text " },
                { kind: "punctuation", text: "=" },
                { kind: "plain", text: " " },
                { kind: "string", text: "`one" }
            ],
            [
                { kind: "string", text: "two ${name}`" },
                { kind: "punctuation", text: ";" }
            ],
            [
                { kind: "function", text: "require" },
                { kind: "punctuation", text: "(" },
                { kind: "string", text: "'x'" },
                { kind: "punctuation", text: ");" }
            ]
        ]);
    });

    it("colours a class's declaration, and its doc comment after the indent", () => {
        expect(new HighlightService().highlight("    /** The workspace. */\nexport class WorkspaceModule implements IModule {")).toEqual([
            [
                { kind: "plain", text: "    " },
                { kind: "comment", text: "/** The workspace. */" }
            ],
            [
                { kind: "keyword", text: "export" },
                { kind: "plain", text: " " },
                { kind: "keyword", text: "class" },
                { kind: "plain", text: " " },
                { kind: "type", text: "WorkspaceModule" },
                { kind: "plain", text: " " },
                { kind: "keyword", text: "implements" },
                { kind: "plain", text: " " },
                { kind: "type", text: "IModule" },
                { kind: "plain", text: " " },
                { kind: "punctuation", text: "{" }
            ]
        ]);
    });

    it("keeps a line for every line of the code, an empty one empty", () => {
        expect(new HighlightService().highlight("a\n\nb")).toEqual([
            [{ kind: "plain", text: "a" }],
            [],
            [{ kind: "plain", text: "b" }]
        ]);
    });
});

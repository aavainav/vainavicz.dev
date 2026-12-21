import { describe, expect, it } from "vitest";

import { HighlightService } from "../src/services";

describe("HighlightService", () => {
    it("colours an import's keywords, its names and its module, and leaves the rest plain", () => {
        const [line] = new HighlightService().highlight("import { ReportEditor } from \"@forms/report-editor\";");

        expect(line).toEqual([
            { kind: "keyword", text: "import" },
            { kind: "plain", text: " { " },
            { kind: "type", text: "ReportEditor" },
            { kind: "plain", text: " } " },
            { kind: "keyword", text: "from" },
            { kind: "plain", text: " " },
            { kind: "string", text: "\"@forms/report-editor\"" },
            { kind: "plain", text: ";" }
        ]);
    });

    it("colours a string whole, capitals and all", () => {
        const [line] = new HighlightService().highlight("        identity={{ name: \"Demo Citation\" }}");

        expect(line).toEqual([
            { kind: "plain", text: "        identity={{ name: " },
            { kind: "string", text: "\"Demo Citation\"" },
            { kind: "plain", text: " }}" }
        ]);
    });

    it("colours a check that throws, and true and false", () => {
        expect(new HighlightService().highlight("if (!root) throw new Error(\"No root.\");\n{ shown: true, open: false }")).toEqual([
            [
                { kind: "keyword", text: "if" },
                { kind: "plain", text: " (!root) " },
                { kind: "keyword", text: "throw" },
                { kind: "plain", text: " " },
                { kind: "keyword", text: "new" },
                { kind: "plain", text: " " },
                { kind: "type", text: "Error" },
                { kind: "plain", text: "(" },
                { kind: "string", text: "\"No root.\"" },
                { kind: "plain", text: ");" }
            ],
            [
                { kind: "plain", text: "{ shown: " },
                { kind: "keyword", text: "true" },
                { kind: "plain", text: ", open: " },
                { kind: "keyword", text: "false" },
                { kind: "plain", text: " }" }
            ]
        ]);
    });

    it("colours a class's declaration, and a doc comment whole", () => {
        expect(new HighlightService().highlight("    /** The workspace. */\nexport class WorkspaceModule implements IModule {")).toEqual([
            [{ kind: "comment", text: "    /** The workspace. */" }],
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
                { kind: "plain", text: " {" }
            ]
        ]);
    });

    it("colours a comment line whole", () => {
        expect(new HighlightService().highlight("// the forms it can open\nconst setup = await start();")).toEqual([
            [{ kind: "comment", text: "// the forms it can open" }],
            [
                { kind: "keyword", text: "const" },
                { kind: "plain", text: " setup = " },
                { kind: "keyword", text: "await" },
                { kind: "plain", text: " start();" }
            ]
        ]);
    });
});

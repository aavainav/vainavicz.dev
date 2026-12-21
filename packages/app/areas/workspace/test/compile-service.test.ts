import { describe, expect, it } from "vitest";

import { CompileService } from "../src/services";

describe("CompileService", () => {
    it("compiles TypeScript and JSX to JavaScript that imports with require, its JSX through react/jsx-runtime, awaiting at its top level", async () => {
        const code = await new CompileService().compile([
            "import { createRoot } from \"react-dom/client\";",
            "const name: string = await Promise.resolve(\"forms\");",
            "createRoot(document.body).render(<p>{name}</p>);"
        ].join("\n"));

        expect(code).toContain("require('react-dom/client')");
        expect(code).toContain("require(\"react/jsx-runtime\")");
        expect(code).toContain("const name = await Promise.resolve(\"forms\");");
    });

    it("rejects code that doesn't parse, naming the line and column", async () => {
        await expect(new CompileService().compile("const ok = 1;\nconst broken = <p>;")).rejects.toThrow(/^Unexpected token \(2:\d+\)$/);
    });
});

import { createService, Singleton } from "@shrub/core";

export const ICompileService = createService<ICompileService>("workspace-compile-service");

/** Defines the service that compiles a project's file for its preview page to run. */
export interface ICompileService {
    /** Compiles TypeScript and JSX to plain JavaScript whose imports are `require` calls and whose JSX calls `react/jsx-runtime`, for a preview page to run against the modules it bundles. Types are dropped, not checked. Rejects with what is wrong and where: `SyntaxError: Unexpected token (3:12)`. */
    compile: (source: string) => Promise<string>;
}

/** Compiles an edit with sucrase, loaded the first time something is compiled, so a visitor who never edits never downloads it. */
@Singleton
export class CompileService implements ICompileService {
    async compile(source: string): Promise<string> {
        // sucrase loads the first time something is compiled, in a chunk of its own, so a visitor who never edits never downloads it
        const { transform } = await import("sucrase");
        return transform(source, { jsxRuntime: "automatic", production: true, transforms: ["typescript", "jsx", "imports"] }).code;
    }
}

import { createService, Singleton } from "@shrub/core";

export const IHighlightService = createService<IHighlightService>("workspace-highlight-service");

/** What a piece of code is, which picks its colour. */
export type TokenKind = "comment" | "function" | "keyword" | "literal" | "plain" | "property" | "punctuation" | "string" | "type";

/** Defines the service that splits code into pieces to colour. */
export interface IHighlightService {
    /** Splits the code into lines, and each line into its tokens. */
    highlight: (source: string) => IToken[][];
}

/** Defines a piece of a line of code. */
export interface IToken {
    /** What the piece is. */
    readonly kind: TokenKind;
    /** The piece's text. */
    readonly text: string;
}

/** What follows a function's name: its call or its parameters, after any type arguments (`get<IThemeService>(`). */
const callPattern = /^(?:<[\w$\s,.|&[\]<>]*>)?\(/;

/** What follows a key: an object's (`layout:`), an optional one's (`label?:`) or a JSX attribute's (`role=`), but not `==` or `=>`. */
const keyPattern = /^\??:(?!:)|^=(?![=>])/;

/** The words TypeScript keeps for itself. */
const keywords: ReadonlySet<string> = new Set([
    "as", "async", "await", "break", "case", "catch", "class", "const", "continue", "default", "delete", "do", "else", "enum", "export", "extends",
    "finally", "for", "from", "function", "if", "implements", "import", "in", "instanceof", "interface", "keyof", "let", "new", "of", "private",
    "protected", "public", "readonly", "return", "satisfies", "static", "super", "switch", "this", "throw", "try", "type", "typeof", "var", "void",
    "while", "yield"
]);

/** The words that are values. */
const literals: ReadonlySet<string> = new Set(["false", "null", "true", "undefined"]);

/** One piece of code at a time, each kind in a group of its own; what lies between them is plain. Comments and strings come first, so a word inside one isn't taken for code. */
const tokenPattern = new RegExp([
    // a comment to the end of its line, or from /* to */ over as many lines as it takes
    /(?<comment>\/\/.*|\/\*[\s\S]*?(?:\*\/|$))/,
    // a string in any of the three quotes: one in " or ' left open ends with its line, a template runs on
    /(?<string>"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\[\s\S]|[^`\\])*`?)/,
    // a number: whole, decimal, hex or big, with _ between digits
    /(?<number>\b(?:0[xX][\da-fA-F_]+|\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?)n?\b)/,
    // a name, with the dashes a JSX attribute can have (aria-hidden=)
    /(?<name>[A-Za-z_$][\w$]*(?:(?:-[A-Za-z_$][\w$]*)+(?==(?![=>])))?)/,
    // a bracket, an operator or a mark between things
    /(?<punctuation>[^\w\s"'`])/
].map(pattern => pattern.source).join("|"), "g");

/** Joins the pieces of a line that sit side by side and are the same kind (`={{`), so it is drawn in fewer spans. */
function joinKinds(line: ReadonlyArray<IToken>): IToken[] {
    return line.reduce<IToken[]>((joined, token) => {
        const last = joined.at(-1);
        return last?.kind === token.kind ? [...joined.slice(0, -1), { kind: token.kind, text: last.text + token.text }] : [...joined, token];
    }, []);
}

/** Highlights the workspace's code: TypeScript and JSX, the way an editor colours it. */
@Singleton
export class HighlightService implements IHighlightService {
    highlight(source: string): IToken[][] {
        return this.toLines(this.tokenize(source));
    }

    /** Splits the code into tokens, a comment or a template running over lines as one. */
    private tokenize(source: string): IToken[] {
        const tokens: IToken[] = [];
        let plainStart = 0;
        for (const match of source.matchAll(tokenPattern)) {
            if (match.index > plainStart) {
                tokens.push({ kind: "plain", text: source.slice(plainStart, match.index) });
            }

            tokens.push({ kind: this.toKind(match, source), text: match[0] });
            plainStart = match.index + match[0].length;
        }

        if (plainStart < source.length) {
            tokens.push({ kind: "plain", text: source.slice(plainStart) });
        }

        return tokens;
    }

    private toKind(match: RegExpExecArray, source: string): TokenKind {
        const { comment, name, number, string } = match.groups ?? {};
        const after = source.slice(match.index + match[0].length);
        if (comment) {
            return "comment";
        }

        // a key in quotes is still a key ("day-night-mode": ...)
        if (string) {
            return /^:(?!:)/.test(after) ? "property" : "string";
        }

        if (number) {
            return "literal";
        }

        if (!name) {
            return "punctuation";
        }

        // a member (setup.get, module.default) is never a keyword
        if (source[match.index - 1] === ".") {
            return callPattern.test(after) ? "function" : "plain";
        }

        if (keyPattern.test(after)) {
            return "property";
        }

        if (literals.has(name)) {
            return "literal";
        }

        if (keywords.has(name)) {
            return "keyword";
        }

        // a word starting with a capital: a class, an interface or a JSX component
        if (/^[A-Z]/.test(name)) {
            return "type";
        }

        return callPattern.test(after) ? "function" : "plain";
    }

    /** Splits the tokens at each line's end. */
    private toLines(tokens: IToken[]): IToken[][] {
        const lines: IToken[][] = [[]];
        for (const token of tokens) {
            token.text.split("\n").forEach((text, index) => {
                if (index > 0) {
                    lines.push([]);
                }

                if (text) {
                    lines[lines.length - 1].push({ kind: token.kind, text });
                }
            });
        }

        return lines.map(line => joinKinds(line));
    }
}

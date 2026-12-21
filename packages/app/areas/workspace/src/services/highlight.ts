import { createService, Singleton } from "@shrub/core";

export const IHighlightService = createService<IHighlightService>("workspace-highlight-service");

/** What a piece of code is, which picks its colour. */
export type TokenKind = "comment" | "keyword" | "plain" | "string" | "type";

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

/** A string, a keyword, or a type (a word starting with a capital); whatever lies between them is plain. */
const tokenPattern = /"[^"]*"|\b(?:async|await|class|const|export|false|from|if|implements|import|interface|new|readonly|throw|true|void)\b|\b[A-Z]\w*/g;

/** Highlights the workspace's code. It knows only what that code uses: an app's entry file, its imports and its setup, whose comments are whole lines. */
@Singleton
export class HighlightService implements IHighlightService {
    highlight(source: string): IToken[][] {
        return source.split("\n").map(line => this.highlightLine(line));
    }

    private highlightLine(line: string): IToken[] {
        // a comment is a line of its own: // after the indent, or a /** */ that closes on the line it opens
        if (/^\s*(?:\/\/|\/\*.*\*\/\s*$)/.test(line)) {
            return [{ kind: "comment", text: line }];
        }

        const tokens: IToken[] = [];
        let plainStart = 0;
        for (const match of line.matchAll(tokenPattern)) {
            if (match.index > plainStart) {
                tokens.push({ kind: "plain", text: line.slice(plainStart, match.index) });
            }

            tokens.push({ kind: this.toKind(match[0]), text: match[0] });
            plainStart = match.index + match[0].length;
        }

        if (plainStart < line.length) {
            tokens.push({ kind: "plain", text: line.slice(plainStart) });
        }

        return tokens;
    }

    private toKind(text: string): TokenKind {
        if (text.startsWith("\"")) {
            return "string";
        }

        return /^[A-Z]/.test(text) ? "type" : "keyword";
    }
}

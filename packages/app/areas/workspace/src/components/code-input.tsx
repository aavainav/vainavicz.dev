import React, { useRef } from "react";

/** Defines the code box's props. */
export interface ICodeInputProps {
    /** Names the box to screen readers: its file's name. */
    readonly label: string;
    /** The code in the box. */
    readonly source: string;

    /** Takes the code each time the visitor edits it. */
    onChange: (source: string) => void;
}

/** The indent Tab puts in: four spaces, as the projects' files are written. */
const indent = "    ";

/** Puts text in at the cursor, over any selection, as typing it would. */
function insert(input: HTMLTextAreaElement, text: string, onChange: (source: string) => void): void {
    // execCommand is deprecated, but it is still the one way to edit a box that its undo remembers; where it is
    // missing (jsdom) the text is set straight in, past undo's reach
    if (typeof document.execCommand !== "function" || !document.execCommand("insertText", false, text)) {
        input.setRangeText(text, input.selectionStart, input.selectionEnd, "end");
        onChange(input.value);
    }
}

/** The spaces the cursor's line starts with, up to the cursor. */
function toIndent(input: HTMLTextAreaElement): string {
    const lineStart = input.value.lastIndexOf("\n", input.selectionStart - 1) + 1;
    return /^ */.exec(input.value.slice(lineStart, input.selectionStart))?.[0] ?? "";
}

/** The box the visitor edits code in, laid over its colours with its own text see-through. Tab indents, Enter keeps the line's indent, and Escape then Tab leaves the box. */
export default function CodeInput({ label, onChange, source }: ICodeInputProps): React.JSX.Element {
    // a box where Tab indents needs another way out for a keyboard: Escape, then Tab
    const escaped = useRef(false);

    const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>): void => {
        const leaving = escaped.current;
        escaped.current = event.key === "Escape";
        if (event.nativeEvent.isComposing) {
            return;
        }

        if (event.key === "Tab" && !event.shiftKey && !leaving) {
            event.preventDefault();
            insert(event.currentTarget, indent, onChange);
        } else if (event.key === "Enter" && !event.ctrlKey && !event.metaKey) {
            event.preventDefault();
            insert(event.currentTarget, `\n${toIndent(event.currentTarget)}`, onChange);
        }
    };

    return <textarea id="workspace-code__input" className="code__input" aria-label={label} autoCapitalize="off" onChange={event => onChange(event.target.value)} onKeyDown={onKeyDown} spellCheck={false} value={source} />;
}

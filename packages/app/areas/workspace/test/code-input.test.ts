import { act, createElement } from "react";
import { afterEach, describe, expect, it, vi, Mock } from "vitest";

import { mount } from "@common/testing";

import { CodeInput } from "../src/components/code-input";

/** Defines a drawn code box: the box, and the `onChange` it was given. */
interface IDrawnInput {
    /** The box. */
    readonly input: HTMLTextAreaElement;
    /** What the box hands each edit to. */
    readonly onChange: Mock<(source: string) => void>;
}

/** Draws the box holding the code given, with the cursor at `cursor`. */
function drawInput(source: string, cursor: number): IDrawnInput {
    const onChange = vi.fn<(source: string) => void>();
    const { container } = mount(createElement(CodeInput, { label: "forms/main.tsx", onChange, source }));
    const input = container.querySelector<HTMLTextAreaElement>("#workspace-code__input")!;
    input.setSelectionRange(cursor, cursor);

    return { input, onChange };
}

/** Presses a key in the box, and answers whether the box kept the browser from doing what the key does. */
function press(input: HTMLTextAreaElement, key: string): boolean {
    const event = new KeyboardEvent("keydown", { bubbles: true, cancelable: true, key });
    act(() => {
        input.dispatchEvent(event);
    });

    return event.defaultPrevented;
}

describe("CodeInput", () => {
    afterEach(() => {
        // jsdom has no execCommand; a test that gives it one takes it away again
        Reflect.deleteProperty(document, "execCommand");
    });

    it("puts four spaces in at the cursor on Tab", () => {
        const { input, onChange } = drawInput("await setup();", 0);

        expect(press(input, "Tab")).toBe(true);

        expect(onChange).toHaveBeenCalledWith("    await setup();");
    });

    it("starts the line Enter makes at the indent of the one it breaks", () => {
        const source = "render(\n    <App />\n);";
        const { input, onChange } = drawInput(source, source.indexOf("/>") + 2);

        expect(press(input, "Enter")).toBe(true);

        expect(onChange).toHaveBeenCalledWith("render(\n    <App />\n    \n);");
    });

    it("leaves the box on Tab after Escape, putting nothing in", () => {
        const { input, onChange } = drawInput("await setup();", 0);

        press(input, "Escape");

        expect(press(input, "Tab")).toBe(false);
        expect(onChange).not.toHaveBeenCalled();
    });

    it("edits through the browser's own editing where it has it, so undo can take the edit out", () => {
        const execCommand = vi.fn(() => true);
        Object.defineProperty(document, "execCommand", { configurable: true, value: execCommand });
        const { input, onChange } = drawInput("await setup();", 0);

        press(input, "Tab");

        expect(execCommand).toHaveBeenCalledWith("insertText", false, "    ");
        expect(onChange).not.toHaveBeenCalled();
    });
});

import { act, createElement, ReactElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { IThemeService, StorageService, Theme, ThemeService } from "@app/workbench";
import { ServicesContext } from "@common/react";
import { createServices, mount, settle } from "@common/testing";

import { PreviewFrame } from "../src/components/preview-frame";
import { ICompileService, IRecordService, CompileService, RecordService } from "../src/services";

/** Defines a drawn preview frame: the services it runs over, and a way to draw it with another edit. */
interface IDrawnFrame {
    /** Compiles the edits; its `compile` is watched, and answers `compiled <the file>`. */
    readonly compileService: CompileService;
    /** Hears the audit records the frames send. */
    readonly recordService: RecordService;
    /** The site's theme, which the frames follow. */
    readonly themeService: ThemeService;

    /** Draws the frame again with the file as the visitor now has it. */
    edit: (source: string) => void;
}

/** The file as written. */
const written = "await setup();";

/** Draws the preview frame of a page at `/previews/forms/index.html`, with the file as given, in the theme given. */
function drawFrame(source = written, theme: Theme = "light"): IDrawnFrame {
    const compileService = new CompileService();
    vi.spyOn(compileService, "compile").mockImplementation(async file => `compiled ${file}`);
    const recordService = new RecordService();
    const themeService = new ThemeService(new StorageService());
    themeService.setTheme(theme);

    const services = createServices(registration => {
        registration.registerInstance<ICompileService, CompileService>(ICompileService, compileService);
        registration.registerInstance<IRecordService, RecordService>(IRecordService, recordService);
        registration.registerInstance<IThemeService, ThemeService>(IThemeService, themeService);
    });
    const draw = (file: string): ReactElement => createElement(ServicesContext.Provider, { value: services },
        createElement(PreviewFrame, { address: "/previews/forms/index.html", source: file, title: "forms preview", written }));
    const { render } = mount(draw(source));

    return { compileService, edit: file => render(draw(file)), recordService, themeService };
}

/** The frames drawn: the one on show, then any loading behind it. */
function toFrames(): HTMLIFrameElement[] {
    return [...document.querySelectorAll<HTMLIFrameElement>(".workspace__frame")];
}

/** The frame loading behind the one on show. */
function toPending(): HTMLIFrameElement {
    return document.querySelector<HTMLIFrameElement>(".workspace__frame--pending")!;
}

/** What went wrong, as shown under the bar. */
function toProblem(): string | null | undefined {
    return document.querySelector("#workspace-preview__problem")?.textContent;
}

/** What the bar says the preview shows. */
function toStatus(): string | null | undefined {
    return document.querySelector("#workspace-preview__status")?.textContent;
}

/** Each frame's address. */
function toAddresses(): (string | null)[] {
    return toFrames().map(frame => frame.getAttribute("src"));
}

/** Sends the site a message, as a page would. */
function send(data: unknown, source: MessageEventSource | null): void {
    act(() => {
        window.dispatchEvent(new MessageEvent("message", { data, source }));
    });
}

/** Lets typing's pause pass, and the edit compile. */
async function pause(): Promise<void> {
    act(() => vi.advanceTimersByTime(600));
    await settle();
}

/** Runs an edit to its end: past the pause, loaded, and shown. Answers its frame. */
async function runEdit(drawn: IDrawnFrame, source: string): Promise<HTMLIFrameElement> {
    drawn.edit(source);
    await pause();
    const frame = toPending();
    send({ type: "ran" }, frame.contentWindow);

    return frame;
}

describe("PreviewFrame", () => {
    beforeEach(() => {
        vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    });

    afterEach(() => {
        vi.useRealTimers();
        localStorage.clear();
        delete document.documentElement.dataset.theme;
    });

    it("frames the page as built, in the site's theme, while the file is as written", () => {
        drawFrame(written, "dark");

        expect(toAddresses()).toEqual(["/previews/forms/index.html?theme=dark"]);
        expect(toFrames()[0].title).toBe("forms preview");
        expect(toStatus()).toBe("As written");
    });

    it("sends the page each theme the site changes to, without loading it again", () => {
        const { themeService } = drawFrame();
        const post = vi.spyOn(toFrames()[0].contentWindow!, "postMessage");

        act(() => themeService.toggleTheme());

        expect(post).toHaveBeenCalledWith({ theme: "dark", type: "theme" }, window.location.origin);
        expect(toAddresses()).toEqual(["/previews/forms/index.html?theme=light"]);
    });

    it("answers the page's ready message with the site's theme", () => {
        drawFrame(written, "dark");
        const frame = toFrames()[0];
        const post = vi.spyOn(frame.contentWindow!, "postMessage");

        send({ type: "ready" }, frame.contentWindow);

        expect(post).toHaveBeenCalledWith({ theme: "dark", type: "theme" }, window.location.origin);
    });

    it("passes over a ready message from another page, and a message from the page that isn't one", () => {
        drawFrame();
        const frame = toFrames()[0];
        const post = vi.spyOn(frame.contentWindow!, "postMessage");

        send({ type: "ready" }, window);
        send("ready", frame.contentWindow);

        expect(post).not.toHaveBeenCalled();
    });

    it("runs an edit once typing pauses: compiled, loaded behind the page on show, sent its code as it waits, and shown once it has run", async () => {
        const { compileService, edit } = drawFrame();

        edit("await start();");
        expect(toStatus()).toBe("Updating…");
        expect(compileService.compile).not.toHaveBeenCalled();

        await pause();
        expect(compileService.compile).toHaveBeenCalledWith("await start();");
        const pending = toPending();
        expect(toAddresses()).toEqual(["/previews/forms/index.html?theme=light", "/previews/forms/index.html?sandbox&theme=light"]);

        const post = vi.spyOn(pending.contentWindow!, "postMessage");
        send({ type: "waiting" }, pending.contentWindow);
        expect(post).toHaveBeenCalledWith({ code: "compiled await start();", type: "run" }, window.location.origin);

        send({ type: "ran" }, pending.contentWindow);
        expect(toFrames()).toEqual([pending]);
        expect(pending.classList.contains("workspace__frame--pending")).toBe(false);
        expect(toStatus()).toBe("Your edit");
    });

    it("runs only the latest edit, a newer one taking the place of a run still loading", async () => {
        const { compileService, edit } = drawFrame();
        edit("await start();");
        await pause();
        const first = toPending();

        edit("await stop();");
        await pause();

        expect(compileService.compile).toHaveBeenLastCalledWith("await stop();");
        expect(toFrames()).toHaveLength(2);
        expect(toPending()).not.toBe(first);
    });

    it("shows why an edit doesn't compile, keeping the page on show", async () => {
        const { compileService, edit } = drawFrame();
        vi.mocked(compileService.compile).mockRejectedValue(new SyntaxError("Unexpected token (1:7)"));

        edit("await (");
        await pause();

        expect(toProblem()).toBe("SyntaxError: Unexpected token (1:7)");
        expect(toStatus()).toBe("Error");
        expect(toAddresses()).toEqual(["/previews/forms/index.html?theme=light"]);
    });

    it("shows what stopped a run before it drew, and drops the run, keeping the page on show", async () => {
        const { edit } = drawFrame();
        edit("await start();");
        await pause();

        send({ message: "Error: broken", type: "error" }, toPending().contentWindow);

        expect(toProblem()).toBe("Error: broken");
        expect(toStatus()).toBe("Error");
        expect(toAddresses()).toEqual(["/previews/forms/index.html?theme=light"]);
    });

    it("shows what goes wrong in an edit once it is on show, leaving it there", async () => {
        const drawn = drawFrame();
        const frame = await runEdit(drawn, "await start();");

        send({ message: "TypeError: drawn wrong", type: "error" }, frame.contentWindow);

        expect(toProblem()).toBe("TypeError: drawn wrong");
        expect(toFrames()).toEqual([frame]);
    });

    it("puts the page as built back at once when the file is as written again", async () => {
        const drawn = drawFrame();
        await runEdit(drawn, "await start();");

        drawn.edit(written);

        expect(toAddresses()).toEqual(["/previews/forms/index.html?theme=light"]);
        expect(toStatus()).toBe("As written");
    });

    it("hands on the audit records each frame sends, the one loading behind the page on show too", async () => {
        const { edit, recordService } = drawFrame();
        const received = vi.fn<(records: ReadonlyArray<unknown>) => void>();
        recordService.onReceived(received);

        send({ records: [{ id: "record-1" }], type: "audit" }, toFrames()[0].contentWindow);
        edit("await start();");
        await pause();
        send({ records: [{ id: "record-2" }], type: "audit" }, toPending().contentWindow);

        expect(received.mock.calls).toEqual([[[{ id: "record-1" }]], [[{ id: "record-2" }]]]);
    });

    it("passes over audit records from another page, and an audit message whose records aren't a list", () => {
        const { recordService } = drawFrame();
        const received = vi.fn<(records: ReadonlyArray<unknown>) => void>();
        recordService.onReceived(received);

        send({ records: [{ id: "record-1" }], type: "audit" }, window);
        send({ records: { id: "record-1" }, type: "audit" }, toFrames()[0].contentWindow);

        expect(received).not.toHaveBeenCalled();
    });
});

import React, { useCallback, useEffect, useRef, useState } from "react";
import * as zod from "zod";
import { IThemeService, Theme } from "@app/workbench";
import { useService } from "@common/react";

import { ICompileService, IRecordService } from "../services";

/** Defines the preview frame's props. */
export interface IPreviewFrameProps {
    /** Where the preview page is, from the site's root: `/previews/atom-forms/index.html`. */
    readonly address: string;
    /** The file as the visitor has it; one that differs from `written` runs in the page as a sandbox. */
    readonly source: string;
    /** Names the frame to screen readers. */
    readonly title: string;
    /** The file as written, which the page runs as built. */
    readonly written: string;
}

/** Defines a frame of the preview page: what it runs, and the theme it opens in. */
interface IFrame {
    /** The file compiled, for the page to run as a sandbox; `undefined` runs the page as built. */
    readonly code?: string;
    /** Counts the frames made: each is drawn under a key of its own, so it loads once and keeps its page as it goes from hidden to shown. */
    readonly key: number;
    /** The file the frame runs. */
    readonly source: string;
    /** The theme the frame opens in. */
    readonly theme: Theme;
}

/** What the preview page tells the site: it is `ready` for the theme, `waiting` for code, the code `ran`, an `error` stopped it, or a report's `audit` records, as its host would be handed them. */
const frameMessageSchema = zod.discriminatedUnion("type", [
    zod.object({ type: zod.literal("ready") }),
    zod.object({ type: zod.literal("waiting") }),
    zod.object({ type: zod.literal("ran") }),
    zod.object({ message: zod.string(), type: zod.literal("error") }),
    // each record is checked by what reads it, which alone knows what it reads
    zod.object({ records: zod.array(zod.unknown()), type: zod.literal("audit") })
]);

/** How long typing pauses before an edit runs, in milliseconds: each run loads the page afresh, too much for every key. */
const pause = 600;

/** The frame's address: the page as built, or as a sandbox, in the frame's theme. */
function toAddress(address: string, frame: IFrame): string {
    return `${address}?${frame.code === undefined ? "" : "sandbox&"}theme=${frame.theme}`;
}

/** What the bar says the preview shows: an error, an edit on its way, the visitor's edit, or the file as written. */
function toStatus(source: string, shown: IFrame, pending: IFrame | undefined, problem: string | undefined): string {
    if (problem !== undefined) {
        return "Error";
    }

    if (pending || shown.source !== source) {
        return "Updating…";
    }

    return shown.code === undefined ? "As written" : "Your edit";
}

/** A preview page built elsewhere, framed and kept in the site's theme, running the file as the visitor has it: the page as built while the file is as written, else, once typing pauses, their edit, run in a fresh frame of the page as a sandbox that takes the shown frame's place once it has run. The audit records a frame sends go on to the record service. */
export default function PreviewFrame({ address, source, title, written }: IPreviewFrameProps): React.JSX.Element {
    const compileService = useService<ICompileService>(ICompileService);
    const recordService = useService<IRecordService>(IRecordService);
    const themeService = useService<IThemeService>(IThemeService);
    const keys = useRef(0);
    const elements = useRef(new Map<number, HTMLIFrameElement>());
    const createFrame = useCallback((file: string, code?: string): IFrame => ({ code, key: ++keys.current, source: file, theme: themeService.theme }), [themeService]);
    // the frame on show, and one loading the latest edit behind it
    const [shown, setShown] = useState<IFrame>(() => createFrame(written));
    const [pending, setPending] = useState<IFrame>();
    const [problem, setProblem] = useState<string>();

    // an edit runs once typing pauses; back as written, the page as built comes back at once
    useEffect(() => {
        if (source === written) {
            setPending(undefined);
            setProblem(undefined);
            setShown(frame => frame.code === undefined ? frame : createFrame(written));
            return;
        }

        let current = true;
        const timer = setTimeout(() => {
            compileService.compile(source).then(code => {
                if (current) {
                    setProblem(undefined);
                    setPending(createFrame(source, code));
                }
            }, (error: unknown) => {
                if (current) {
                    setPending(undefined);
                    setProblem(String(error));
                }
            });
        }, pause);

        return () => {
            current = false;
            clearTimeout(timer);
        };
    }, [compileService, createFrame, source, written]);

    // what the frames say, and the site's theme as it changes
    useEffect(() => {
        const frames = [shown, pending].filter(frame => frame !== undefined);
        const post = (frame: IFrame, message: object): void => elements.current.get(frame.key)?.contentWindow?.postMessage(message, window.location.origin);

        const onMessage = (event: MessageEvent): void => {
            const frame = frames.find(frame => elements.current.get(frame.key)?.contentWindow === event.source);
            const message = frameMessageSchema.safeParse(event.data);
            if (!frame || !message.success) {
                return;
            }

            if (message.data.type === "ready") {
                post(frame, { theme: themeService.theme, type: "theme" });
            } else if (message.data.type === "waiting" && frame.code !== undefined) {
                post(frame, { code: frame.code, type: "run" });
            } else if (message.data.type === "ran" && frame === pending) {
                setShown(frame);
                setPending(undefined);
            } else if (message.data.type === "error") {
                // a run that fails before it has drawn is dropped, and the frame on show stays
                setProblem(message.data.message);
                if (frame === pending) {
                    setPending(undefined);
                }
            } else if (message.data.type === "audit") {
                // from either frame: a run loading behind the one on show has opened its report too
                recordService.receive(message.data.records);
            }
        };

        const listener = themeService.onChanged(theme => frames.forEach(frame => post(frame, { theme, type: "theme" })));
        window.addEventListener("message", onMessage);
        return () => {
            listener.remove();
            window.removeEventListener("message", onMessage);
        };
    }, [pending, recordService, shown, themeService]);

    return (
        <div className="workspace__sandbox">
            <div className="workspace__bar">
                <span>Preview</span>
                <span id="workspace-preview__status">{toStatus(source, shown, pending, problem)}</span>
            </div>
            {/* a live region, so a screen reader hears what went wrong once typing pauses */}
            <p id="workspace-preview__problem" className="workspace__problem" role="status">{problem}</p>
            <div className="workspace__frames">
                {[shown, pending].filter(frame => frame !== undefined).map(frame => (
                    <iframe
                        key={frame.key}
                        ref={element => {
                            if (element) {
                                elements.current.set(frame.key, element);
                            }

                            return () => {
                                elements.current.delete(frame.key);
                            };
                        }}
                        className={frame === pending ? "workspace__frame workspace__frame--pending" : "workspace__frame"}
                        src={toAddress(address, frame)}
                        title={title}
                    />
                ))}
            </div>
        </div>
    );
}

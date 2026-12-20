import React from "react";

import { IProject } from "../models/project";
import { IRun } from "../services";
import Preview from "./preview";

/** The panel's tabs: what running the project printed, and what it drew. */
export type PanelTab = "output" | "preview";

/** Defines the panel's props. */
export interface IPanelProps {
    /** The project open in the editor. */
    readonly project: IProject;
    /** The project's last run, when it has run. */
    readonly run?: IRun;
    /** The tab showing. */
    readonly tab: PanelTab;

    /** Raised with the tab the visitor picks. */
    onSelect: (tab: PanelTab) => void;
}

/** The class of one of the panel's tabs; the one showing is marked. */
function toTabClass(open: boolean): string {
    return open ? "panel__tab panel__tab--open" : "panel__tab";
}

/** The panel under the editor: Output, what running the project printed, and Preview, what it drew. */
export default function Panel({ onSelect, project, run, tab }: IPanelProps): React.JSX.Element {
    const file = project.file.name;

    const output = run
        ? (
            <div className="panel__output">
                <div className="panel__line panel__line--command">&gt; run {file}</div>
                {run.lines.map((line, index) => <div key={index} className="panel__line">{line}</div>)}
            </div>
        )
        : <p className="panel__hint">Press <span aria-hidden="true">▶ </span>Run to run {file}.</p>;

    const preview = run?.status === "done"
        ? <Preview load={project.preview} />
        : <p className="panel__hint">Run {file} to see what it draws.</p>;

    return (
        <section id="workspace-panel" className="panel">
            <div className="panel__tabs" role="tablist">
                <button id="workspace-panel__output" className={toTabClass(tab === "output")} type="button" role="tab" aria-selected={tab === "output"} aria-controls="workspace-panel__body" onClick={() => onSelect("output")}>Output</button>
                <button id="workspace-panel__preview" className={toTabClass(tab === "preview")} type="button" role="tab" aria-selected={tab === "preview"} aria-controls="workspace-panel__body" onClick={() => onSelect("preview")}>Preview</button>
            </div>
            <div id="workspace-panel__body" className="panel__body" role="tabpanel" aria-labelledby={`workspace-panel__${tab}`}>
                {tab === "output" ? output : preview}
            </div>
        </section>
    );
}

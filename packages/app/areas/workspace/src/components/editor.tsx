import React, { useEffect, useState } from "react";
import { IStatusService } from "@app/workbench";
import { useService } from "@common/react";

import { IProject } from "../models/project";
import { IRun, IRunService, ITabService } from "../services";
import Code from "./code";
import Panel, { PanelTab } from "./panel";
import Tabs from "./tabs";

/** Follows a project's last run: what it has printed, and whether it is done. */
function useRun(projectId: string): IRun | undefined {
    const runService = useService<IRunService>(IRunService);
    const [run, setRun] = useState(() => runService.getRun(projectId));

    useEffect(() => {
        const listener = runService.onChanged(changed => {
            if (changed.projectId === projectId) {
                setRun(changed);
            }
        });
        return () => listener.remove();
    }, [projectId, runService]);

    return run;
}

/** Defines the editor's props. */
export interface IEditorProps {
    /** The project open in the editor. */
    readonly project: IProject;
}

/** A project open in the editor: its file under the tab strip, which ends in ▶ Run, and the panel under it. */
export default function Editor({ project }: IEditorProps): React.JSX.Element {
    const runService = useService<IRunService>(IRunService);
    const statusService = useService<IStatusService>(IStatusService);
    const tabService = useService<ITabService>(ITabService);
    const run = useRun(project.id);
    const [chosenTab, setChosenTab] = useState<PanelTab>();
    const lines = project.file.source.split("\n").length;

    // until the visitor picks a tab, the panel follows the run: its output while it prints, its preview once it is done
    const tab = chosenTab ?? (run?.status === "done" ? "preview" : "output");
    const running = run?.status === "running";

    const start = (): void => {
        setChosenTab(undefined);
        runService.run(project);
    };

    // opening a project's file gives it a tab, which stays when the visitor moves on
    useEffect(() => {
        tabService.open(project.id);
    }, [project.id, tabService]);

    // the status bar names the open file and its length while it shows
    useEffect(() => {
        statusService.setEntries([project.file.name, `${lines} lines · TypeScript`]);
        return () => statusService.setEntries([]);
    }, [lines, project.file.name, statusService]);

    return (
        <section id="workspace-project" className="workspace">
            <Tabs projectId={project.id}>
                <button id="workspace-project__run" className="workspace__run" type="button" disabled={running} onClick={start}>
                    <span aria-hidden="true">▶</span> {running ? "Running" : "Run"}
                </button>
            </Tabs>
            <div className="workspace__file">
                <Code source={project.file.source} />
            </div>
            <Panel project={project} run={run} tab={tab} onSelect={setChosenTab} />
        </section>
    );
}

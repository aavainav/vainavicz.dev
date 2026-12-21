import React, { useEffect } from "react";
import { IStatusService } from "@app/workbench";
import { useService } from "@common/react";

import { IProject } from "../models/project";
import { ITabService } from "../services";
import Code from "./code";
import Preview from "./preview";
import Tabs from "./tabs";

/** Defines the editor's props. */
export interface IEditorProps {
    /** The project open in the editor. */
    readonly project: IProject;
}

/** A project open in the editor: under the tab strip, its file on the left and what it draws on the right. */
export default function Editor({ project }: IEditorProps): React.JSX.Element {
    const statusService = useService<IStatusService>(IStatusService);
    const tabService = useService<ITabService>(ITabService);
    const lines = project.file.source.split("\n").length;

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
            <Tabs projectId={project.id} />
            <div className="workspace__split">
                <div className="workspace__file">
                    <Code source={project.file.source} />
                </div>
                <section id="workspace-preview" className="workspace__preview" aria-label="Preview">
                    <Preview load={project.preview} />
                </section>
            </div>
        </section>
    );
}

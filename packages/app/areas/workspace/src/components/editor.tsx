import React, { useEffect, useState } from "react";
import { IStatusService } from "@app/workbench";
import { useService } from "@common/react";

import { IProject } from "../models/project";
import { IDraftService, ITabService } from "../services";
import { Code } from "./code";
import { Preview } from "./preview";
import { Tabs } from "./tabs";

/** Defines the editor's props. */
export interface IEditorProps {
    /** The project open in the editor. */
    readonly project: IProject;
}

/** A project open in the editor: under the tab strip, its file on the left (editable, if it says so) and what it draws on the right. */
export const Editor = ({ project }: IEditorProps): React.JSX.Element => {
    const draftService = useService<IDraftService>(IDraftService);
    const statusService = useService<IStatusService>(IStatusService);
    const tabService = useService<ITabService>(ITabService);
    const { file } = project;
    // the file as the visitor left it this session, else as written; only a file that can be edited takes edits
    const [source, setSource] = useState<string>(() => (file.editable ? draftService.get(project.id) : undefined) ?? file.source);
    const lines = source.split("\n").length;

    // an edit is kept for the session; one that puts the file back as written is no edit
    const edit = (next: string): void => {
        setSource(next);
        if (next === file.source) {
            draftService.remove(project.id);
        } else {
            draftService.set(project.id, next);
        }
    };

    // opening a project's file gives it a tab, which stays when the visitor moves on
    useEffect(() => {
        tabService.open(project.id);
    }, [project.id, tabService]);

    // the status bar names the open file and its length while it shows
    useEffect(() => {
        statusService.setEntries([file.name, `${lines} lines · TypeScript`]);
        return () => statusService.setEntries([]);
    }, [file.name, lines, statusService]);

    return (
        <section id="workspace-project" className="workspace">
            <Tabs projectId={project.id} />
            <div className="workspace__split">
                <div className="workspace__file">
                    {file.editable && (
                        <div className="workspace__bar">
                            <span>{source === file.source ? "Editable" : "Edited"}</span>
                            <button id="workspace-reset" type="button" className="workspace__reset" disabled={source === file.source} onClick={() => edit(file.source)}>Reset</button>
                        </div>
                    )}
                    <Code label={file.name} onChange={file.editable ? edit : undefined} source={source} />
                </div>
                <section id="workspace-preview" className="workspace__preview" aria-label="Preview">
                    <Preview load={project.preview} source={source} />
                </section>
            </div>
        </section>
    );
};

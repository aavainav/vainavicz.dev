import React from "react";
import { useParams } from "react-router";
import { NotFound } from "@app/workbench";
import { useService } from "@common/react";

import { IProjectService } from "../services";
import Code from "./code";

/** The route at `/project/:id`: the project's file open in the editor, or not found when no project has the id. */
export default function Project(): React.JSX.Element {
    const { id = "" } = useParams();
    const project = useService<IProjectService>(IProjectService).getProject(id);

    if (!project) {
        return <NotFound />;
    }

    return (
        <section id="workspace-project" className="workspace">
            <div className="workspace__tabs">
                <span id="workspace-project__file" className="workspace__tab workspace__tab--open">{project.file.name}</span>
            </div>
            <Code source={project.file.source} />
        </section>
    );
}

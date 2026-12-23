import React from "react";
import { useParams } from "react-router";
import { NotFound } from "@app/workbench";
import { useService } from "@common/react";

import { IProjectService } from "../services";
import { Editor } from "./editor";

/** The route at `/project/:id`: the project open in the editor, or not found when no project has the id. */
export default function Project(): React.JSX.Element {
    const { id = "" } = useParams();
    const project = useService<IProjectService>(IProjectService).getProject(id);

    // keyed, so opening another project starts its editor afresh
    return project ? (
        <Editor key={project.id} project={project} />
    ) : (
        <NotFound />
    );
}

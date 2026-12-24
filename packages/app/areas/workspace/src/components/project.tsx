import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { NotFound } from "@app/workbench";
import { useService } from "@common/react";

import { IProjectService } from "../services";
import { Editor } from "./editor";

/** The route at `/project/:id`: the project open in the editor, or not found while no project has the id; it follows the projects as they register, so a project that registers late opens when it does. */
export default function Project(): React.JSX.Element {
    const { id = "" } = useParams();
    const projectService = useService<IProjectService>(IProjectService);
    const [projects, setProjects] = useState(() => projectService.getProjects());
    const project = projects.find(each => each.id === id);

    useEffect(() => {
        const listener = projectService.onRegistered(() => setProjects(projectService.getProjects()));
        // a project can register between the first draw and now: catch up with it
        setProjects(projectService.getProjects());
        return () => listener.remove();
    }, [projectService]);

    // keyed, so opening another project starts its editor afresh
    return project ? (
        <Editor key={project.id} project={project} />
    ) : (
        <NotFound />
    );
}

import React, { useEffect } from "react";
import { Link } from "react-router";
import { IStatusService } from "@app/workbench";
import { useService } from "@common/react";

import { IProjectService } from "../services";
import Orbits from "./orbits";
import Tabs from "./tabs";

/** The workspace's front page, `overview.md`: the orbits of the site's modules, who built the site, and the manifest of its projects. */
export default function Overview(): React.JSX.Element {
    const projects = useService<IProjectService>(IProjectService).getProjects();
    const statusService = useService<IStatusService>(IStatusService);

    // the status bar names the open file while it shows
    useEffect(() => {
        statusService.setEntries(["overview.md", "Markdown"]);
        return () => statusService.setEntries([]);
    }, [statusService]);

    return (
        <section id="workspace-overview" className="workspace">
            <Tabs />
            <article className="overview">
                <Orbits projects={projects} />
                <p className="overview__eyebrow">Adam · Software developer</p>
                <h1 className="overview__title">I build software out of small, swappable pieces.</h1>
                <p className="overview__lede">This README is the front page. Every project is a file in the tree, written in the code style I use every day.</p>
                <h2 className="overview__heading">Manifest</h2>
                <ol id="workspace-overview__manifest" className="overview__manifest">
                    {projects.map((project, index) => (
                        <li key={project.id}>
                            <Link className="overview__project" to={`/project/${project.id}`}>
                                <span className="overview__number">{String(index + 1).padStart(2, "0")}</span>
                                <span className="overview__name">{project.title}</span>
                                <span className="overview__kind">{project.kind} <span aria-hidden="true">→</span></span>
                            </Link>
                        </li>
                    ))}
                </ol>
            </article>
        </section>
    );
}

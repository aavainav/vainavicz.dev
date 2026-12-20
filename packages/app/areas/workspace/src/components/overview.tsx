import React, { useEffect } from "react";
import { Link } from "react-router";
import { IStatusService } from "@app/workbench";
import { useService } from "@common/react";

import { IProjectService } from "../services";
import Tabs from "./tabs";

/** The workspace's front page, `overview.md`: a course from the origin to a project, who built the site, and the manifest of its projects. */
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
                <svg className="overview__drawing" aria-hidden="true" fill="none" height="130" preserveAspectRatio="xMinYMid meet" viewBox="0 0 640 130" width="100%">
                    <circle className="overview__origin" cx="56" cy="66" r="34" />
                    <path className="overview__course" d="M92 62 C 230 -14, 420 150, 590 56" />
                    <circle className="overview__target" cx="590" cy="56" r="12" />
                    <circle className="overview__target-core" cx="590" cy="56" r="2.5" />
                    <text className="overview__label" x="22" y="124">ORIGIN</text>
                    <text className="overview__label" x="520" y="96">/PROJECT/:ID</text>
                </svg>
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

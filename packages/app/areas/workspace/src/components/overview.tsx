import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { IStatusService } from "@app/devtools";
import { useService } from "@common/react";

import { IProjectService } from "../services";
import { Orbits } from "./orbits";
import { Tabs } from "./tabs";

/** A tool the site is written in, as the overview lists it. */
interface IStackItem {
    /** What it is called. */
    readonly name: string;
    /** What the site does with it. */
    readonly note: string;
}

/** The stack, in the order the overview lists it. */
const stack: IStackItem[] = [
    { name: "TypeScript", note: "Every package, typed end to end: services behind interfaces, and data from outside checked with zod as it comes in." },
    { name: "React", note: "Function components and hooks, each reaching its services through useService, and every page loaded lazily by the router." }
];

/** A row's number, as the manifest and the stack give it: its place in its list, in two digits (`01`). */
function toNumber(index: number): string {
    return String(index + 1).padStart(2, "0");
}

/** The workspace's front page, `overview.md`: the orbits of the site's modules, who built the site, the manifest of its projects, and the stack it is written in. It follows the projects as they register. */
export default function Overview(): React.JSX.Element {
    const projectService = useService<IProjectService>(IProjectService);
    const statusService = useService<IStatusService>(IStatusService);
    const [projects, setProjects] = useState(() => projectService.getProjects());

    useEffect(() => {
        const listener = projectService.onRegistered(() => setProjects(projectService.getProjects()));
        // a project can register between the first draw and now: catch up with it
        setProjects(projectService.getProjects());
        return () => listener.remove();
    }, [projectService]);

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
                <h1 className="overview__title">I build software out of small modular pieces.</h1>
                <p className="overview__lede">Each piece owns one job and meets the others at an interface, so it can be added, swapped or removed without touching the rest. This site is built that way: the shell, the workspace and every project below are modules.</p>
                <h2 className="overview__heading">Manifest</h2>
                <ol id="workspace-overview__manifest" className="overview__manifest">
                    {projects.map((project, index) => (
                        <li key={project.id}>
                            <Link className="overview__project" to={`/project/${project.id}`}>
                                <span className="overview__number">{toNumber(index)}</span>
                                <span className="overview__name">{project.title}</span>
                                <span className="overview__note">{project.note}</span>
                                <span className="overview__kind">{project.kind} <span aria-hidden="true">→</span></span>
                            </Link>
                        </li>
                    ))}
                </ol>
                <h2 className="overview__heading">Stack</h2>
                <ol id="workspace-overview__stack" className="overview__stack">
                    {stack.map((item, index) => (
                        <li key={item.name} className="overview__tool">
                            <span className="overview__number">{toNumber(index)}</span>
                            <span className="overview__name">{item.name}</span>
                            <span className="overview__note">{item.note}</span>
                        </li>
                    ))}
                </ol>
            </article>
        </section>
    );
}

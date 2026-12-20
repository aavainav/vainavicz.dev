import React, { ReactNode, useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { useService } from "@common/react";

import { ITabService } from "../services";

/** Defines the tab strip's props. */
export interface ITabsProps {
    /** What sits at the strip's far end: the open project's ▶ Run. */
    readonly children?: ReactNode;
    /** The id of the project open in the editor; without one, overview.md's tab is the open one. */
    readonly projectId?: string;
}

/** The class of one of the strip's tabs; the open one is marked. */
function toTabClass(open: boolean): string {
    return open ? "workspace__tab workspace__tab--open" : "workspace__tab";
}

/** The editor's tab strip: overview.md, then a tab for each project opened, each closing with its ×. */
export default function Tabs({ children, projectId }: ITabsProps): React.JSX.Element {
    const tabService = useService<ITabService>(ITabService);
    const navigate = useNavigate();
    const [projects, setProjects] = useState(() => tabService.projects);

    useEffect(() => {
        const listener = tabService.onChanged(setProjects);
        return () => listener.remove();
    }, [tabService]);

    const close = (closing: string): void => {
        // closing the open tab opens the one to its left: the project before it, or overview.md
        if (closing === projectId) {
            const before = projects[projects.findIndex(project => project.id === closing) - 1];
            void navigate(before ? `/project/${before.id}` : "/");
        }

        tabService.close(closing);
    };

    return (
        <div id="workspace-tabs" className="workspace__tabs">
            <div id="workspace-tabs__overview" className={toTabClass(projectId === undefined)}>
                <NavLink className="workspace__tab-link" end to="/">overview.md</NavLink>
            </div>
            {projects.map(project => (
                <div key={project.id} id={`workspace-tabs__${project.id}`} className={toTabClass(project.id === projectId)}>
                    <NavLink className="workspace__tab-link" to={`/project/${project.id}`}>{project.file.name}</NavLink>
                    <button className="workspace__tab-close" type="button" aria-label={`Close ${project.file.name}`} onClick={() => close(project.id)}>
                        <span aria-hidden="true">×</span>
                    </button>
                </div>
            ))}
            {children}
        </div>
    );
}

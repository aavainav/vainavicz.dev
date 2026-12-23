import { createService, Singleton } from "@shrub/core";
import * as zod from "zod";
import { IStorageService } from "@app/workbench";
import { IEvent, EventEmitter } from "@common/event-emitter";

import { IProject } from "../models/project";
import { IProjectService } from "./project";

export const ITabService = createService<ITabService>("workspace-tab-service");

/** Defines the service holding the editor's tabs: one for each project opened, kept until the browser tab closes. overview.md's tab is always there, so it is not among them. */
export interface ITabService {
    /** Raised with the projects in tabs each time one opens or closes. */
    readonly onChanged: IEvent<IProject[]>;
    /** The projects in tabs, in the order they opened. */
    readonly projects: IProject[];

    /** Closes the project's tab; a project with no tab is left as it is. */
    close: (projectId: string) => void;
    /** Opens a tab for the project, after the others; a project already in a tab keeps its place. */
    open: (projectId: string) => void;
}

/** The ids of the projects in tabs, as a schema to check what storage hands back. */
const tabsSchema = zod.array(zod.string());

/** Holds the ids of the projects in tabs, in the order they opened, kept in session storage; an id that names no project now gets no tab. */
@Singleton
export class TabService implements ITabService {
    private readonly changed = new EventEmitter<IProject[]>("tabs-changed");
    private ids: string[];
    private readonly storageKey = "tabs";

    constructor(
        @IProjectService private readonly projectService: IProjectService,
        @IStorageService private readonly storageService: IStorageService) {
        this.ids = this.storageService.get("session", this.storageKey, tabsSchema) ?? [];
    }

    get onChanged(): IEvent<IProject[]> { return this.changed.event; }

    // an id kept from an earlier version of the site may name no project now, so it gets no tab
    get projects(): IProject[] {
        return this.ids.map(id => this.projectService.getProject(id)).filter(project => project !== undefined);
    }

    close(projectId: string): void {
        if (this.ids.includes(projectId)) {
            this.update(this.ids.filter(id => id !== projectId));
        }
    }

    open(projectId: string): void {
        if (!this.ids.includes(projectId)) {
            this.update([...this.ids, projectId]);
        }
    }

    private update(ids: string[]): void {
        this.ids = ids;
        this.storageService.set("session", this.storageKey, ids);
        void this.changed.emit(this.projects);
    }
}

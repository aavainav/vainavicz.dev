import { createService, Singleton } from "@shrub/core";

import { IProject } from "../models/project";

export const IProjectService = createService<IProjectService>("workspace-project-service");

/** Defines the service holding the workspace's projects. */
export interface IProjectService {
    /** Gets the project with the id given, or `undefined` when there is none. */
    getProject: (id: string) => IProject | undefined;
    /** Gets every project in manifest order; those with no order come last, in the order they registered. */
    getProjects: () => IProject[];
    /** Registers a project. */
    registerProject: (project: IProject) => void;
}

/** Holds the projects registered, by id, refusing an id already taken. */
@Singleton
export class ProjectService implements IProjectService {
    private readonly projects = new Map<string, IProject>();

    getProject(id: string): IProject | undefined {
        return this.projects.get(id);
    }

    getProjects(): IProject[] {
        const order = (project: IProject): number => project.order ?? Number.MAX_SAFE_INTEGER;
        return [...this.projects.values()].sort((left, right) => order(left) - order(right));
    }

    registerProject(project: IProject): void {
        if (this.projects.has(project.id)) {
            throw new Error(`A project with the id ${project.id} is already registered.`);
        }

        this.projects.set(project.id, project);
    }
}

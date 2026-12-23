import { createService, Singleton } from "@shrub/core";
import * as zod from "zod";
import { IStorageService } from "@app/workbench";

export const IDraftService = createService<IDraftService>("workspace-draft-service");

/** Defines the service holding the visitor's edits to the projects' files, kept until the browser tab closes. */
export interface IDraftService {
    /** Answers the visitor's edit of the project's file, or `undefined` for a file they haven't changed. */
    get: (projectId: string) => string | undefined;
    /** Forgets the edit of the project's file, which then shows as written. */
    remove: (projectId: string) => void;
    /** Keeps the visitor's edit of the project's file. */
    set: (projectId: string, source: string) => void;
}

/** The edits, by project id, as a schema to check what storage hands back. */
const draftsSchema = zod.record(zod.string(), zod.string());

/** Holds the visitor's edits by project id, kept in session storage, so moving between tabs or reloading keeps them. */
@Singleton
export class DraftService implements IDraftService {
    private drafts: ReadonlyMap<string, string>;
    private readonly storageKey = "drafts";

    constructor(
        @IStorageService private readonly storageService: IStorageService) {
        this.drafts = new Map(Object.entries(this.storageService.get("session", this.storageKey, draftsSchema) ?? {}));
    }

    get(projectId: string): string | undefined {
        return this.drafts.get(projectId);
    }

    remove(projectId: string): void {
        if (this.drafts.has(projectId)) {
            this.update(new Map([...this.drafts].filter(([id]) => id !== projectId)));
        }
    }

    set(projectId: string, source: string): void {
        this.update(new Map([...this.drafts, [projectId, source]]));
    }

    private update(drafts: ReadonlyMap<string, string>): void {
        this.drafts = drafts;
        this.storageService.set("session", this.storageKey, Object.fromEntries(drafts));
    }
}

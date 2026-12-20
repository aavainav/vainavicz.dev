import { EventEmitter, IEvent } from "@common/event-emitter";
import { createService, Singleton } from "@shrub/core";

export const IStatusService = createService<IStatusService>("workbench-status-service");

/** Defines the service holding what the status bar says about the page open in the editor. */
export interface IStatusService {
    /** What the status bar says about the open page, left to right: `atom-forms.project.ts`, `12 lines · TypeScript`. */
    readonly entries: string[];
    /** Raised with the entries each time they change. */
    readonly onChanged: IEvent<string[]>;

    /** Says what the status bar shows about the open page; a page clears its entries with `[]` as it closes. */
    setEntries: (entries: string[]) => void;
}

@Singleton
export class StatusService implements IStatusService {
    private readonly changed = new EventEmitter<string[]>("status-changed");
    private current: string[] = [];

    get entries(): string[] { return this.current; }
    get onChanged(): IEvent<string[]> { return this.changed.event; }

    setEntries(entries: string[]): void {
        this.current = entries;
        void this.changed.emit(entries);
    }
}

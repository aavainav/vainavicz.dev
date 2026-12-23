import { EventEmitter, IEvent } from "@common/event-emitter";
import { createService, Singleton } from "@shrub/core";
import * as zod from "zod";

import { IStorageService } from "./storage";

export const IPanelService = createService<IPanelService>("workbench-panel-service");

/** The panel's tabs, as a schema to check what storage hands back. */
const panelTabSchema = zod.enum(["services"]);

/** A tab of the panel along the bottom of the shell: for now, Services. */
export type PanelTab = zod.infer<typeof panelTabSchema>;

/** Defines the service holding which tab of the panel along the bottom of the shell is open, if any. */
export interface IPanelService {
    /** Raised with the tab open, or `undefined` once the panel closes, each time that changes. */
    readonly onChanged: IEvent<PanelTab | undefined>;
    /** The tab open, or `undefined` while the panel is closed. */
    readonly tab: PanelTab | undefined;

    /** Closes the panel. */
    close: () => void;
    /** Opens the panel at the tab given. */
    open: (tab: PanelTab) => void;
    /** Opens the panel at the tab given, or closes it if that tab is open already. */
    toggle: (tab: PanelTab) => void;
}

/** Holds which tab of the panel is open: closed until the visitor opens it, and kept for the session, so a reload (the control panel's Publish) leaves the panel as it was. */
@Singleton
export class PanelService implements IPanelService {
    private readonly changed = new EventEmitter<PanelTab | undefined>("panel-changed");
    private current: PanelTab | undefined;
    private readonly storageKey = "panel";

    constructor(
        @IStorageService private readonly storageService: IStorageService) {
        this.current = this.storageService.get("session", this.storageKey, panelTabSchema);
    }

    get onChanged(): IEvent<PanelTab | undefined> { return this.changed.event; }
    get tab(): PanelTab | undefined { return this.current; }

    close(): void {
        this.set(undefined);
    }

    open(tab: PanelTab): void {
        this.set(tab);
    }

    toggle(tab: PanelTab): void {
        this.set(this.current === tab ? undefined : tab);
    }

    private keep(tab: PanelTab | undefined): void {
        // a closed panel is the site as it starts, so nothing is kept
        if (tab === undefined) {
            this.storageService.remove("session", this.storageKey);
            return;
        }

        this.storageService.set("session", this.storageKey, tab);
    }

    private set(tab: PanelTab | undefined): void {
        if (tab === this.current) {
            return;
        }

        this.current = tab;
        this.keep(tab);
        void this.changed.emit(tab);
    }
}

import { EventEmitter, IEvent } from "@common/event-emitter";
import { createService, Singleton } from "@shrub/core";
import * as zod from "zod";

import { IStorageService } from "./storage";

export const IPanelService = createService<IPanelService>("workbench-panel-service");

/** The panel's tabs, as a schema to check what storage hands back. */
const panelTabSchema = zod.enum(["events", "services"]);

/** How the Services tab shows the services, as a schema to check what storage hands back. */
const servicesViewSchema = zod.enum(["graph", "table"]);

/** A tab of the panel along the bottom of the shell: Events or Services. */
export type PanelTab = zod.infer<typeof panelTabSchema>;

/** How the panel's Services tab shows the services: as a table or as a graph. */
export type ServicesView = zod.infer<typeof servicesViewSchema>;

/** Defines the service holding which tab of the panel along the bottom of the shell is open, if any, and how its Services tab shows the services. */
export interface IPanelService {
    /** Raised with the tab open, or `undefined` once the panel closes, each time that changes. */
    readonly onChanged: IEvent<PanelTab | undefined>;
    /** Raised with how the Services tab shows the services, each time that changes. */
    readonly onViewChanged: IEvent<ServicesView>;
    /** The tab open, or `undefined` while the panel is closed. */
    readonly tab: PanelTab | undefined;
    /** How the Services tab shows the services: as a table until the visitor picks the graph. */
    readonly view: ServicesView;

    /** Closes the panel. */
    close: () => void;
    /** Opens the panel at the tab given. */
    open: (tab: PanelTab) => void;
    /** Shows the Services tab's services as the view given. */
    setView: (view: ServicesView) => void;
    /** Opens the panel at the tab given, or closes it if that tab is open already. */
    toggle: (tab: PanelTab) => void;
}

/** Holds which tab of the panel is open, closed until the visitor opens it, and how the Services tab shows the services, a table until they pick the graph; both kept for the session, so a reload (the control panel's Publish) leaves the panel as it was. */
@Singleton
export class PanelService implements IPanelService {
    private readonly changed = new EventEmitter<PanelTab | undefined>("panel-changed");
    private current: PanelTab | undefined;
    private currentView: ServicesView;
    private readonly tabKey = "panel";
    private readonly viewChanged = new EventEmitter<ServicesView>("panel-view-changed");
    private readonly viewKey = "panel-view";

    constructor(
        @IStorageService private readonly storageService: IStorageService) {
        this.current = this.storageService.get("session", this.tabKey, panelTabSchema);
        this.currentView = this.storageService.get("session", this.viewKey, servicesViewSchema) ?? "table";
    }

    get onChanged(): IEvent<PanelTab | undefined> { return this.changed.event; }
    get onViewChanged(): IEvent<ServicesView> { return this.viewChanged.event; }
    get tab(): PanelTab | undefined { return this.current; }
    get view(): ServicesView { return this.currentView; }

    close(): void {
        this.setTab(undefined);
    }

    open(tab: PanelTab): void {
        this.setTab(tab);
    }

    setView(view: ServicesView): void {
        if (view === this.currentView) {
            return;
        }

        this.currentView = view;
        this.storageService.set("session", this.viewKey, view);
        void this.viewChanged.emit(view);
    }

    toggle(tab: PanelTab): void {
        this.setTab(this.current === tab ? undefined : tab);
    }

    private keepTab(tab: PanelTab | undefined): void {
        // a closed panel is the site as it starts, so nothing is kept
        if (tab === undefined) {
            this.storageService.remove("session", this.tabKey);
            return;
        }

        this.storageService.set("session", this.tabKey, tab);
    }

    private setTab(tab: PanelTab | undefined): void {
        if (tab === this.current) {
            return;
        }

        this.current = tab;
        this.keepTab(tab);
        void this.changed.emit(tab);
    }
}

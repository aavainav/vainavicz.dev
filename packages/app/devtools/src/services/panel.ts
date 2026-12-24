import { createService, Singleton } from "@shrub/core";
import { IEvent, EventEmitter } from "@common/event-emitter";

export const IPanelService = createService<IPanelService>("devtools-panel-service");

/** A tab of the panel along the bottom of the site: Events or Services. */
export type PanelTab = "events" | "services";

/** How the panel's Services tab shows the services: as a table or as a graph. */
export type ServicesView = "graph" | "table";

/** Defines the service holding which tab of the panel along the bottom of the site is open, if any, and how its Services tab shows the services. */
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

/** Holds which tab of the panel is open, closed until the visitor opens it, and how the Services tab shows the services, a table until they pick the graph. Neither is kept: a reload starts closed, on the table. */
@Singleton
export class PanelService implements IPanelService {
    private readonly changed = new EventEmitter<PanelTab | undefined>("panel-changed");
    private current: PanelTab | undefined;
    private currentView: ServicesView = "table";
    private readonly viewChanged = new EventEmitter<ServicesView>("panel-view-changed");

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
        void this.viewChanged.emit(view);
    }

    toggle(tab: PanelTab): void {
        this.setTab(this.current === tab ? undefined : tab);
    }

    private setTab(tab: PanelTab | undefined): void {
        if (tab === this.current) {
            return;
        }

        this.current = tab;
        void this.changed.emit(tab);
    }
}

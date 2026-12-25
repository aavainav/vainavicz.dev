import { createService, Singleton } from "@shrub/core";
import { IEvent, EventEmitter } from "@common/event-emitter";

export const IPanelService = createService<IPanelService>("devtools-panel-service");

/** A tab of the panel along the bottom of the site: Events, Modules or Services. */
export type PanelTab = "events" | "modules" | "services";

/** Defines the service holding which tab of the panel along the bottom of the site is open, if any. */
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

/** Holds which tab of the panel is open, closed until the visitor opens it. It isn't kept: a reload starts closed. How the Services tab shows the services is `IServicesViewService`'s. */
@Singleton
export class PanelService implements IPanelService {
    private readonly changed = new EventEmitter<PanelTab | undefined>("panel-changed");
    private current: PanelTab | undefined;

    get onChanged(): IEvent<PanelTab | undefined> { return this.changed.event; }
    get tab(): PanelTab | undefined { return this.current; }

    close(): void {
        this.setTab(undefined);
    }

    open(tab: PanelTab): void {
        this.setTab(tab);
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

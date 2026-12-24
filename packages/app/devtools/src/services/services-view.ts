import { createService, Singleton } from "@shrub/core";
import { IEvent, EventEmitter } from "@common/event-emitter";

export const IServicesViewService = createService<IServicesViewService>("devtools-services-view-service");

/** How the panel's Services tab shows the services: as a table or as a graph. */
export type ServicesView = "graph" | "table";

/** Defines the service holding how the panel's Services tab shows the services. */
export interface IServicesViewService {
    /** Raised with how the Services tab shows the services, each time that changes. */
    readonly onChanged: IEvent<ServicesView>;
    /** How the Services tab shows the services: as a table until the visitor picks the graph. */
    readonly view: ServicesView;

    /** Shows the Services tab's services as the view given. */
    setView: (view: ServicesView) => void;
}

/** Holds how the Services tab shows the services, a table until the visitor picks the graph. It isn't kept: a reload starts on the table. */
@Singleton
export class ServicesViewService implements IServicesViewService {
    private readonly changed = new EventEmitter<ServicesView>("services-view-changed");
    private current: ServicesView = "table";

    get onChanged(): IEvent<ServicesView> { return this.changed.event; }
    get view(): ServicesView { return this.current; }

    setView(view: ServicesView): void {
        if (view === this.current) {
            return;
        }

        this.current = view;
        void this.changed.emit(view);
    }
}

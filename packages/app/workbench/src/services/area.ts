import type { ComponentType } from "react";
import { createService, Singleton } from "@shrub/core";
import { IEvent, EventEmitter } from "@common/event-emitter";

export const IAreaService = createService<IAreaService>("workbench-area-service");

/** Defines the service holding the workbench's areas. */
export interface IAreaService {
    /** Raised with every area, in menu order, each time one registers or its links change. */
    readonly onChanged: IEvent<IWorkbenchArea[]>;

    /** Gets every area in menu order; those with no order come last, in the order they registered. */
    getAreas: () => IWorkbenchArea[];
    /** Registers an area: its section of the explorer, and its route in the editor. */
    registerArea: (area: IWorkbenchArea) => void;
    /** Replaces the links in an area's section of the explorer, keeping its place and its route. */
    setMenuItems: (name: string, items: IWorkbenchMenuItem[]) => void;
}

/** Defines what a route's `load` answers: a module whose default export is the page it draws, as `import("./components/x")` gives it. */
export interface IRouteModule {
    /** The page. */
    readonly default: ComponentType;
}

/** Defines an area of the site: a section the workbench lists in its explorer and draws in its editor. */
export interface IWorkbenchArea {
    /** The area's entry in the explorer. */
    readonly menu: IWorkbenchMenu;
    /** A unique name for the area. */
    readonly name: string;
}

/** Defines an area's section of the explorer, and the route it draws in the editor. */
export interface IWorkbenchMenu {
    /** The links the section lists, under its title. */
    readonly items: IWorkbenchMenuItem[];
    /** Where the section sits among the others; lower comes first. */
    readonly order?: number;
    /** The route the area draws in the editor. */
    readonly route: IWorkbenchRoute;
    /** The section's heading. */
    readonly title: string;
}

/** Defines a link in an area's section of the explorer. */
export interface IWorkbenchMenuItem {
    /** Where the link goes. */
    readonly href: string;
    /** The link's label. */
    readonly title: string;
}

/** Defines an area's route: where in the editor it draws, under the workbench's path, and the page it draws there. */
export interface IWorkbenchRoute {
    /** Whether it draws at the workbench's own path, `/`; a route needs this or a path. */
    readonly index?: boolean;
    /** Its path, under the workbench's (`project/:id`); a route needs this or index. */
    readonly path?: string;

    /** Loads its page, the first time the route is drawn. */
    load: () => Promise<IRouteModule>;
}

/** Holds the areas by name, refusing a name already taken and a route with neither an index nor a path, and raises them all, in menu order, as each registers or its links change. The workbench draws an area from the moment it registers, so an area can register at any time. */
@Singleton
export class AreaService implements IAreaService {
    private areas: ReadonlyMap<string, IWorkbenchArea> = new Map();
    private readonly changed = new EventEmitter<IWorkbenchArea[]>("areas-changed");

    get onChanged(): IEvent<IWorkbenchArea[]> { return this.changed.event; }

    getAreas(): IWorkbenchArea[] {
        const order = (area: IWorkbenchArea): number => area.menu.order ?? Number.MAX_SAFE_INTEGER;
        return [...this.areas.values()].sort((left, right) => order(left) - order(right));
    }

    registerArea(area: IWorkbenchArea): void {
        if (this.areas.has(area.name)) {
            throw new Error(`An area named ${area.name} is already registered.`);
        }

        if (!area.menu.route.index && !area.menu.route.path) {
            throw new Error("A route needs an index or a path.");
        }

        this.areas = new Map([...this.areas, [area.name, area]]);
        void this.changed.emit(this.getAreas());
    }

    setMenuItems(name: string, items: IWorkbenchMenuItem[]): void {
        const area = this.areas.get(name);
        if (area === undefined) {
            throw new Error(`No area named ${name} is registered.`);
        }

        // the route stays the same object, so the area's page stays loaded and mounted
        this.areas = new Map([...this.areas, [name, { ...area, menu: { ...area.menu, items } }]]);
        void this.changed.emit(this.getAreas());
    }
}

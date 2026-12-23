import { createService, Singleton } from "@shrub/core";

import { INavigationRegistrationService, IWorkbenchRoute } from "./navigation";

export const IAreaService = createService<IAreaService>("workbench-area-service");

/** Defines the service holding the workbench's areas. */
export interface IAreaService {
    /** Gets every area in menu order; those with no order come last, in the order they registered. */
    getAreas: () => IWorkbenchArea[];
    /** Registers an area, and its route as a child of the workbench route. */
    registerArea: (area: IWorkbenchArea) => void;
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

/** Holds the areas by name, refusing a name already taken, and registers each one's route as a child of the workbench route. */
@Singleton
export class AreaService implements IAreaService {
    private readonly areas = new Map<string, IWorkbenchArea>();

    constructor(
        @INavigationRegistrationService private readonly navigationRegistrationService: INavigationRegistrationService) {
    }

    getAreas(): IWorkbenchArea[] {
        const order = (area: IWorkbenchArea): number => area.menu.order ?? Number.MAX_SAFE_INTEGER;
        return [...this.areas.values()].sort((left, right) => order(left) - order(right));
    }

    registerArea(area: IWorkbenchArea): void {
        if (this.areas.has(area.name)) {
            throw new Error(`An area named ${area.name} is already registered.`);
        }

        this.navigationRegistrationService.registerChildRoute("workbench", area.menu.route);
        this.areas.set(area.name, area);
    }
}

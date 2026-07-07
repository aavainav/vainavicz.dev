import kebabCase from "lodash.kebabcase";
import { createService, Singleton } from "@shrub/core";
import { INavigationRegistrationService, IWorkbenchRoute } from "./navigation";

export const IAreaService = createService<IAreaService>("workbench-area-service");

/** Defines a service for the workbench menu area. */
export interface IAreaService {
    /** Gets a sorted list of menus for the workbench. */
    getMenus(): IWorkbenchMenu[];
    /** Gets an area with the specified name. */
    getArea(name: string): IWorkbenchArea | undefined;
    /** Gets an iterable list of areas for the workbench. */
    getAreas(): Iterable<IWorkbenchArea>;
    /** Registers a workbench area. */
    registerArea(area: IWorkbenchArea): void;
}

/** Defines an area for the workbench. */
export interface IWorkbenchArea {
    /** A unique name for the workbench part. */
    readonly name: string;
    /** A title to display for the workbench. */
    readonly title: string;
    /** A menu for the workbench part. */
    readonly menu: IWorkbenchMenu;
}

/** Represents the menu for the workbench. */
export interface IWorkbenchMenu {
    /** The title for the menu. */
    readonly title: string;
    /** An icon name for the menu. */
    readonly icon?: string;
    /** A route for the menu. */
    readonly route: IWorkbenchRoute;
    /** Optional set of menu items. */
    readonly items?: IWorkbenchMenuItemGroup[];
    /** The url or path to use for the workbench menu item; if not specified the menu's route path will be used. */
    readonly href?: string;
    /** Optionally sets an order index to provide some control over the menu's location. */
    readonly order?: number;
    /** 
     * Determines if the current path is a match for the current item when determining if it should be active in the sidebar. 
     * The default behavior is to compare with the current item's path and all of it's sidebar panel links.
     */
     readonly isMatch?: (currentPath: string) => boolean;
}

/** Represents an item in a menu if the menu supports one or more sub resources. */
export interface IWorkbenchMenuItem {
    /** A label for the menu item. */
    readonly label: string;
    /** A route for the menu item. */
    readonly route: IWorkbenchRoute;
}

/** Represents a group of menu items. */
export interface IWorkbenchMenuItemGroup {
    /** A title for the group. */
    readonly title: string;
    /** A set of items for the group. */
    readonly items: IWorkbenchMenuItem[];
}

interface IOrderable {
    readonly order?: number;
}

const orderComparer = (lhs: IOrderable, rhs: IOrderable): number => {
    const left = lhs.order ?? Infinity;
    const right = rhs.order ?? Infinity;
    
    return left - right;
};

@Singleton
export class AreaService implements IAreaService {
    private readonly areas: Map<string, IWorkbenchArea> = new Map<string, IWorkbenchArea>();

    constructor(
        @INavigationRegistrationService private readonly navigationRegistrationService: INavigationRegistrationService) { 
    }

    getMenus(): Array<IWorkbenchMenu> {
        const menus: Array<IWorkbenchMenu> = []; 

        for (const kvp of this.areas) {
            menus.push(kvp[1].menu);
        }

        menus.sort(orderComparer);
        return menus;
    }

    getArea(name: string): IWorkbenchArea | undefined {
        throw new Error("Method not implemented.");
    }

    getAreas(): Iterable<IWorkbenchArea> {
        throw new Error("Method not implemented.");
    }

    registerArea(area: IWorkbenchArea): void {
        area = { ...area, name: kebabCase(area.name) };
        if (this.areas.has(area.name)) {
            throw new Error(`An area has already been registered with the name: (${area.name}).`);
        }

        // TODO: Construct the whole route tree from the workbench area object and then register it with the navigation service.
        // Also, do not hardcore workbench.
        this.navigationRegistrationService.registerChildRoute("workbench", area.menu.route);

        /* if (area.menu.items) {
            area.menu.items.forEach(group => group.items.forEach(item => {
                if (item) {
                    this.navigationRegistrationService.registerChildRoute("workbench", item.route);
                }
            }));
        } */

        this.areas.set(area.name, area);
    }
}
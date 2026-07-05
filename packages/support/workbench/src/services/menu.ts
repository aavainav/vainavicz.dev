import kebabCase from "lodash.kebabcase";
import { createService, Singleton } from "@shrub/core";
import { IWorkbenchRoute } from "./navigation";

export const IMenuService = createService<IMenuService>("workbench-menu-service");

export interface IMenuService {
    /** Gets a sorted list of menus for the workbench. */
    getMenus(): IWorkbenchMenu[];
    /** Gets a link with the specified name. */
    getPart(name: string): IWorkbenchMenuLink | undefined;
    /** Gets an interable list of workbench menu links. */
    getParts(): Iterable<IWorkbenchMenuLink>;
    /** Registers a workbench link. */
    registerLink(link: IWorkbenchMenuLink): void;
}

/** Represents the menu for a workbench part. */
export interface IWorkbenchMenu {
    /** The title for the menu. */
    readonly title: string;
    /** An icon name for the menu. */
    readonly icon: string;
    /** A route for the menu. */
    readonly route: IWorkbenchRoute;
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

/** The navigation link used for setting route links. */
export interface IWorkbenchMenuLink {
    /** An optional icon to display. */
    readonly icon?: string;
    /** An optional label to display. */
    readonly label?: string;
    /** An optional tooltip to display. */
    readonly tooltip?: string;
    /** A route path. */
    readonly path: string;
}

@Singleton
export class MenuService implements IMenuService {
    private readonly links: Map<string, IWorkbenchMenuLink> = new Map<string, IWorkbenchMenuLink>();

    getMenus(): IWorkbenchMenu[] {
        throw new Error("Method not implemented.");
    }

    getPart(name: string): IWorkbenchMenuLink | undefined {
        throw new Error("Method not implemented.");
    }

    getParts(): Iterable<IWorkbenchMenuLink> {
        throw new Error("Method not implemented.");
    }

    registerLink(link: IWorkbenchMenuLink): void {
        link = { ...link, title: kebabCase(link.) };
        if (this.links.has(link.)) {
            throw new Error(`Duplicate part (${part.name}).`);
        }
    }
    
}
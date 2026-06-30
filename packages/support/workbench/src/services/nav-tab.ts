import { createService, Singleton } from "@shrub/core";
import React from "react";

export const INavTabService = createService<INavTabService>("workbench-nav-tab-service");

export interface INavTabService {
    /** Gets a tab with the specified name. */
    getTab(name: string): ITab | undefined;
    /** Gets a filtered list of tabs based on the current report's agency details. */
    getTabs(): Iterable<ITab>;
    /** Registers a tab for the nav tab component. */
    registerTab(tab: ITab): void;
}

/** The nav tab component. */
export interface INavTab {
    /** The unique identifier for the nav tab component. */
    readonly id: string;
    /** A collection of tab/pane pairs where the key is the name of the tab. */
    readonly tabs: Map<string, ReadonlyMap<ITab, IPane>>;
}

export interface ITab {
    /** A unique name for the tab. */
    readonly name: string;
    /** A title to display for the tab. */
    readonly title: string;
    /** A flag to indicate if the tab should be disabled or not. Default to false. */
    readonly disabled: boolean;
}

export interface IPane {
    /** A title to display for the nav tab. */
    readonly title: string;
    /** A subtitle to display for the nav tab. */
    readonly subtitle: string;
    /** The content to display inside the pane for the nav tab. */
    readonly content: React.ReactNode;
}

@Singleton
export class NavTabService implements INavTabService {
    private readonly tabs: Map<string, ITab> = new Map<string, ITab>();

    getTab(name: string): ITab | undefined {
        if (name == '') {
            throw new Error(`A name is required to get a tab from the nav-tab service.`)
        }

        return this.tabs.get(name);
    }
    
    getTabs(): Iterable<ITab> {
        return this.tabs.values();
    }

    registerTab(tab: ITab): void {
        if (this.tabs.has(tab.name)) {
            throw new Error(`Duplicate tab being registered with the nav-tab service: ${tab.name}`);
        }

        if (tab.name === '') {
            throw new Error(`A name must be set when registering a tab.`)
        }

        this.tabs.set(tab.name, tab);
    }
}
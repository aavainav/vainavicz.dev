import { act } from "react";
import { IModule } from "@shrub/core";
import { waitFor } from "@common/testing";

import { Category, ISiteModuleBootstrapper, WorkbenchBootstrapper } from "../src";
import { fakeCanvas } from "./fake-canvas";

/** Defines a module whose arrival a test decides. */
export interface ITestModule {
    /** What main.tsx would list. */
    readonly bootstrapper: ISiteModuleBootstrapper;

    /** Fails its download. */
    fail: () => Promise<void>;
    /** Lands it: its chunk arrives. */
    land: () => Promise<void>;
}

/** A module named `name`, yet to arrive. */
export function createTestModule(name: string, category: Category = "interface"): ITestModule {
    const { promise, reject, resolve } = Promise.withResolvers<IModule>();
    return {
        bootstrapper: { category, name, load: () => promise },
        fail: () => act(async () => reject(new Error("offline"))),
        land: () => act(async () => resolve({ name }))
    };
}

/** Starts the site as main.tsx does, listing the modules given, at the address the browser is at, and waits for the shell alone. */
export async function startSite(...modules: ITestModule[]): Promise<void> {
    fakeCanvas();
    document.body.innerHTML = `<div id="root"></div>`;
    void WorkbenchBootstrapper.start({ bootstrappers: modules.map(({ bootstrapper }) => bootstrapper) });
    await waitFor(() => document.querySelector("#workbench") !== null);
}

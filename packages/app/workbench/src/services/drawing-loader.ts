import { createService, Singleton } from "@shrub/core";
import { IObservableValue, ObservableValue } from "@common/event-emitter";

import { IDrawing } from "../drawings/drawing";
import { drawings, pickDrawing } from "../drawings/list";

export const IDrawingLoaderService = createService<IDrawingLoaderService>("workbench-drawing-loader-service");

/** Defines the service that picks the drawing the page shows, and loads it. */
export interface IDrawingLoaderService {
    /** The drawing picked; none until its code has arrived. */
    readonly drawing: IObservableValue<IDrawing | undefined>;
    /** Whether the drawing picked didn't load. */
    readonly hasFailed: IObservableValue<boolean>;

    /** Picks a drawing at random and loads it. Called once, as the site starts, so a page keeps one drawing until it is loaded again. */
    load: () => Promise<void>;
}

/** Holds the drawing the page shows, picked from the list of drawings, and downloads the code of that one alone. */
@Singleton
export class DrawingLoaderService implements IDrawingLoaderService {
    private readonly failed = new ObservableValue<boolean>("drawing-failed", false);
    private readonly loaded = new ObservableValue<IDrawing | undefined>("drawing-loaded", undefined);

    get drawing(): IObservableValue<IDrawing | undefined> { return this.loaded; }
    get hasFailed(): IObservableValue<boolean> { return this.failed; }

    async load(): Promise<void> {
        const { load, name } = pickDrawing(drawings);
        try {
            this.loaded.set(await load());
        } catch (error) {
            console.error(`The drawing ${name} failed to load.`, error);
            this.failed.set(true);
        }
    }
}

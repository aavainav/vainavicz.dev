import { createService, Singleton } from "@shrub/core";
import { IObservableValue, ObservableValue } from "@common/event-emitter";

import { IDrawing } from "../drawings/drawing";
import { IDrawingRegistration } from "../models/drawing";

export const IDrawingPickerService = createService<IDrawingPickerService>("workbench-drawing-picker-service");

/** Defines the service that holds the drawings the page can open with, and picks the one it shows. */
export interface IDrawingPickerService {
    /** The drawing picked; none until its code has arrived. */
    readonly drawing: IObservableValue<IDrawing | undefined>;
    /** Whether the drawing picked didn't load. */
    readonly hasFailed: IObservableValue<boolean>;

    /** Picks one of the drawings registered, at random, and loads it. Called once, as the site starts, so a page keeps one drawing until it is loaded again. */
    pick: () => Promise<void>;
    /** Adds a drawing to those the page can open with. */
    registerDrawing: (drawing: IDrawingRegistration) => void;
}

/** Chooses one of a list at random, each as likely as the others. */
function chooseOne<T>(choices: ReadonlyArray<T>): T {
    return choices[Math.floor(Math.random() * choices.length)];
}

/** Holds the drawings registered and the one the page shows, and downloads the code of that one alone. */
@Singleton
export class DrawingPickerService implements IDrawingPickerService {
    private readonly failed = new ObservableValue<boolean>("drawing-failed", false);
    private readonly loaded = new ObservableValue<IDrawing | undefined>("drawing-loaded", undefined);
    private registered: ReadonlyArray<IDrawingRegistration> = [];

    get drawing(): IObservableValue<IDrawing | undefined> { return this.loaded; }
    get hasFailed(): IObservableValue<boolean> { return this.failed; }

    async pick(): Promise<void> {
        const { load, name } = this.chooseDrawing();
        try {
            this.loaded.set(await load());
        } catch (error) {
            console.error(`The drawing ${name} failed to load.`, error);
            this.failed.set(true);
        }
    }

    registerDrawing(drawing: IDrawingRegistration): void {
        this.registered = [...this.registered, drawing];
    }

    /** Chooses a theme first, then a drawing from it, so a theme with one drawing comes up as often as a theme with eight. */
    private chooseDrawing(): IDrawingRegistration {
        const chosen = chooseOne([...new Set(this.registered.map(({ theme }) => theme))]);
        return chooseOne(this.registered.filter(({ theme }) => theme === chosen));
    }
}

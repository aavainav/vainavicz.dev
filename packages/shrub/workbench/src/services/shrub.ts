import { createService, Singleton } from "@shrub/core";
import { IObservableValue, ObservableValue } from "@common/event-emitter";

import { categories } from "../models/category";
import { ShrubDrawing } from "../shrub/drawing";

import { IModuleService, ISiteModule } from "./module";
import { INavigationService } from "./navigation";

export const IShrubService = createService<IShrubService>("workbench-shrub-service");

/** Defines the service growing the shrub, the site's drawing: a branch for each module. */
export interface IShrubService {
    /** Every branch, from left to right: the site's modules, by category; changes each time one is lit, or its module arrives, loads or fails, and as the shrub is first drawn. */
    readonly branches: IObservableValue<ReadonlyArray<IShrubBranch>>;

    /** Grows the shrub on the canvas given, frame by frame, until the function it answers is called. `tips` are the elements laid over the branches' tips, one for each and in their order; a branch is drawn in its element's colour. */
    draw: (canvas: HTMLCanvasElement, tips: ReadonlyArray<HTMLElement>) => () => void;
    /** Lights the branch of the module named and dims the rest, whatever page is open; with none, lights the open page's again. */
    pointAt: (name: string | undefined) => void;
}

/** Defines a branch of the shrub: a module, and how its branch is. */
export interface IShrubBranch extends ISiteModule {
    /** Whether its name shows at its tip: from the moment its module loads or fails, once the shrub is drawn. */
    readonly hasArrived: boolean;
    /** Whether it is the one lit: its module is pointed at, by its star or its row; or, while none is, has its page open. */
    readonly isLit: boolean;
}

/** The most time a frame draws, in seconds, so the shrub goes on from where it was after a pause, as in a hidden tab. */
const longestFrame = 0.05;

/** Grows the shrub as the modules load, on the one canvas it is given, and keeps the branch of the module whose page is open lit. */
@Singleton
export class ShrubService implements IShrubService {
    private drawing?: ShrubDrawing;
    private readonly grown: ObservableValue<ReadonlyArray<IShrubBranch>>;
    /** The name of the module pointed at. */
    private pointedAt?: string;

    constructor(
        @IModuleService private readonly moduleService: IModuleService,
        @INavigationService private readonly navigationService: INavigationService) {
        this.grown = new ObservableValue("shrub-changed", this.readBranches());
        this.moduleService.modules.onChanged(() => {
            this.grow();
            this.grown.set(this.readBranches());
        });
        // a row followed is gone from the page before the pointer leaves it, so a page opening leaves nothing pointed at
        this.navigationService.onNavigated(() => this.pointAt(undefined));
    }

    get branches(): IObservableValue<ReadonlyArray<IShrubBranch>> { return this.grown; }

    draw(canvas: HTMLCanvasElement, tips: ReadonlyArray<HTMLElement>): () => void {
        const context = canvas.getContext("2d");
        if (!context) {
            return () => undefined;
        }

        const still = matchMedia("(prefers-reduced-motion: reduce)");
        const drawing = new ShrubDrawing(context, tips.length);
        // a canvas can't read the theme's custom properties, so it takes the colours the page gave the elements
        drawing.setColors({ branches: tips.map(tip => getComputedStyle(tip).color), ink: getComputedStyle(canvas).color });

        let last = performance.now();
        let frame = 0;
        const drawFrame = (now: number): void => {
            drawing.draw(Math.max(0, Math.min(longestFrame, (now - last) / 1000)), still.matches);
            last = now;
            frame = requestAnimationFrame(drawFrame);
        };

        const observer = new ResizeObserver(() => {
            const places = drawing.resize(canvas.clientWidth, canvas.clientHeight, Math.max(2, devicePixelRatio));
            places.forEach(({ left, size, top }, index) => {
                Object.assign(tips[index].style, { height: `${size}px`, left: `${left}px`, top: `${top}px`, width: `${size}px` });
            });
            // resizing a canvas clears it, so it is drawn again before the page shows
            drawing.draw(0, still.matches);
        });

        this.drawing = drawing;
        this.grow();
        this.light();
        observer.observe(canvas);
        frame = requestAnimationFrame(drawFrame);
        // the name of a module that finished before the shrub was drawn shows from now
        this.grown.set(this.readBranches());
        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }

    pointAt(name: string | undefined): void {
        this.pointedAt = name;
        this.light();
        this.grown.set(this.readBranches());
    }

    /** Tells the drawing where every module is; one that fails goes to its tip too, so there is a star to say so. */
    private grow(): void {
        this.readBranches().forEach(({ status }, index) => status === "loading" ? this.drawing?.start(index) : this.drawing?.finish(index));
    }

    /** Tells the drawing which branch is lit. */
    private light(): void {
        const index = this.readBranches().findIndex(branch => branch.isLit);
        this.drawing?.pointAt(index < 0 ? undefined : index);
    }

    /** Every branch, as its module, the page open and the drawing are now. */
    private readBranches(): ReadonlyArray<IShrubBranch> {
        const modules = this.moduleService.modules.value;
        const lit = this.pointedAt ?? this.navigationService.module;
        const sorted = categories.flatMap(category => modules.filter(module => module.category === category.id));
        return sorted.map((module, index) => ({ ...module, hasArrived: this.drawing?.finished[index] ?? false, isLit: module.name === lit }));
    }
}

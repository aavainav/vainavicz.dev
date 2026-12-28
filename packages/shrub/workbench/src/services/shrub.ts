import { createService, Singleton } from "@shrub/core";
import { IEvent, EventEmitter } from "@common/event-emitter";

import { categories } from "../models/category";
import { ShrubDrawing } from "../shrub/drawing";
import { IModuleService, ISiteModule } from "./module";
import { INavigationService } from "./navigation";

export const IShrubService = createService<IShrubService>("workbench-shrub-service");

/** Defines the service growing the shrub, the site's drawing: a branch for each module. */
export interface IShrubService {
    /** Raised with every branch each time one reaches its tip or is lit, or its module arrives, loads or fails. */
    readonly onChanged: IEvent<IShrubBranch[]>;

    /** Grows the shrub on the canvas given, frame by frame, until the function it answers is called. `tips` are the elements laid over the branches' tips, one for each and in their order; a branch is drawn in its element's colour. */
    draw: (canvas: HTMLCanvasElement, tips: ReadonlyArray<HTMLElement>) => () => void;
    /** Gets every branch, from left to right: the site's modules, by category. */
    getBranches: () => IShrubBranch[];
    /** Lights the branch of the module named and dims the rest, whatever page is open; with none, lights the open page's again. */
    pointAt: (name: string | undefined) => void;
}

/** Defines a branch of the shrub: a module, and how its branch is. */
export interface IShrubBranch extends ISiteModule {
    /** Whether the branch has reached its tip, a little after its module loads or fails. */
    readonly hasArrived: boolean;
    /** Whether it is the one lit: its module is pointed at, by its star or its row; or, while none is, has its page open. */
    readonly isLit: boolean;
}

/** The most time a frame draws, in seconds, so the shrub goes on from where it was after a pause, as in a hidden tab. */
const longestFrame = 0.05;

/** Grows the shrub as the modules load, on the one canvas it is given, keeps the branch of the module whose page is open lit, and raises every branch as any one changes. */
@Singleton
export class ShrubService implements IShrubService {
    private readonly changed = new EventEmitter<IShrubBranch[]>("shrub-changed");
    private drawing?: ShrubDrawing;
    /** The name of the module pointed at. */
    private pointedAt?: string;

    constructor(
        @IModuleService private readonly moduleService: IModuleService,
        @INavigationService private readonly navigationService: INavigationService) {
        this.moduleService.onChanged(() => {
            this.grow();
            void this.changed.emit(this.getBranches());
        });
        // a row followed is gone from the page before the pointer leaves it, so a page opening leaves nothing pointed at
        this.navigationService.onNavigated(() => this.pointAt(undefined));
    }

    get onChanged(): IEvent<IShrubBranch[]> { return this.changed.event; }

    draw(canvas: HTMLCanvasElement, tips: ReadonlyArray<HTMLElement>): () => void {
        const context = canvas.getContext("2d");
        if (!context) {
            return () => undefined;
        }

        const dark = matchMedia("(prefers-color-scheme: dark)");
        const still = matchMedia("(prefers-reduced-motion: reduce)");
        const drawing = new ShrubDrawing(context, tips.length);
        // a canvas can't read the theme's custom properties, so it takes the colours the page gave the elements
        const paint = (): void => drawing.setColors({ branches: tips.map(tip => getComputedStyle(tip).color), ink: getComputedStyle(canvas).color });

        let last = performance.now();
        let frame = 0;
        const drawFrame = (now: number): void => {
            const before = drawing.arrived;
            drawing.draw(Math.max(0, Math.min(longestFrame, (now - last) / 1000)), still.matches);
            last = now;
            if (drawing.arrived.some((hasArrived, index) => hasArrived !== before[index])) {
                void this.changed.emit(this.getBranches());
            }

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
        paint();
        dark.addEventListener("change", paint);
        observer.observe(canvas);
        frame = requestAnimationFrame(drawFrame);
        return () => {
            cancelAnimationFrame(frame);
            dark.removeEventListener("change", paint);
            observer.disconnect();
        };
    }

    getBranches(): IShrubBranch[] {
        const modules = this.moduleService.getModules();
        const lit = this.pointedAt ?? this.navigationService.module;
        const sorted = categories.flatMap(category => modules.filter(module => module.category === category.id));
        return sorted.map((module, index) => ({ ...module, hasArrived: this.drawing?.arrived[index] ?? false, isLit: module.name === lit }));
    }

    pointAt(name: string | undefined): void {
        this.pointedAt = name;
        this.light();
        void this.changed.emit(this.getBranches());
    }

    /** Tells the drawing where every module is; one that fails grows to its tip too, so there is a star to say so. */
    private grow(): void {
        this.getBranches().forEach(({ status }, index) => status === "loading" ? this.drawing?.start(index) : this.drawing?.finish(index));
    }

    /** Tells the drawing which branch is lit. */
    private light(): void {
        const index = this.getBranches().findIndex(branch => branch.isLit);
        this.drawing?.pointAt(index < 0 ? undefined : index);
    }
}

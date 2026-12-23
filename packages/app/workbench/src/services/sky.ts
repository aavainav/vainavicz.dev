import { createService, Singleton } from "@shrub/core";

import { IThemeService } from "./theme";

export const ISkyService = createService<ISkyService>("workbench-sky-service");

/** Defines the service drawing deep space's sky. */
export interface ISkyService {
    /** Draws the sky across the canvas, sized to the box it fills at the screen's pixel ratio; in light it leaves the canvas clear. */
    draw: (canvas: HTMLCanvasElement) => void;
}

/** Defines the stars' colours, read from the theme's custom properties. */
interface IPalette {
    /** Lavender stars: `--ui-star-accent`. */
    readonly accent: string;
    /** Faint stars: `--ui-star-dim`. */
    readonly dim: string;
    /** White stars: `--ui-star`. */
    readonly star: string;
}

/** Defines a canvas's size, in CSS pixels. */
interface ISize {
    /** How tall it is. */
    readonly height: number;
    /** How wide it is. */
    readonly width: number;
}

/** A low and a high bound. */
type Range = readonly [number, number];

// each layer draws from a sequence of its own, so a bigger window adds to a layer without moving what it drew before:
// every star keeps its place, as a fraction of the window
const seeds = { far: 7, mid: 13, near: 17 };

/** A sequence of numbers in [0, 1) that starts the same from the same seed (Park and Miller's). */
function createRandom(seed: number): () => number {
    let state = seed;
    return () => (state = (state * 16807) % 2147483647) / 2147483647;
}

/** A number between the range's bounds. */
function between(random: () => number, [low, high]: Range): number {
    return low + random() * (high - low);
}

/** How many stars to draw, at so many to a million square pixels. */
function toCount(size: ISize, density: number): number {
    return Math.round(density * size.width * size.height / 1e6);
}

/** The stars' colours, as the theme sets them on the canvas. */
function toPalette(canvas: HTMLCanvasElement): IPalette {
    const style = getComputedStyle(canvas);
    const read = (name: string): string => style.getPropertyValue(`--ui-${name}`).trim();
    return { accent: read("star-accent"), dim: read("star-dim"), star: read("star") };
}

/** A star: a dot of colour at an opacity. */
function dot(context: CanvasRenderingContext2D, x: number, y: number, radius: number, colour: string, alpha: number): void {
    context.globalAlpha = alpha;
    context.fillStyle = colour;
    context.beginPath();
    context.arc(x, y, radius, 0, 2 * Math.PI);
    context.fill();
}

/** The field, in three layers for depth: many far, faint stars, fewer nearer ones, and a few bright ones. */
function drawField(context: CanvasRenderingContext2D, size: ISize, palette: IPalette): void {
    const colours = [palette.star, palette.star, palette.star, palette.accent, palette.dim];
    const layer = (seed: number, density: number, radius: Range, alpha: Range): void => {
        const random = createRandom(seed);
        for (let index = 0; index < toCount(size, density); index++) {
            dot(context, random() * size.width, random() * size.height, between(random, radius), colours[Math.floor(random() * colours.length)], between(random, alpha));
        }
    };

    layer(seeds.far, 500, [0.3, 0.6], [0.15, 0.4]);
    layer(seeds.mid, 160, [0.6, 1], [0.4, 0.75]);
    layer(seeds.near, 43, [1, 1.6], [0.8, 1]);
}

/** Draws deep space's sky: three layers of stars, the same every time for the same window. */
@Singleton
export class SkyService implements ISkyService {
    constructor(
        @IThemeService private readonly themeService: IThemeService) {
    }

    draw(canvas: HTMLCanvasElement): void {
        const size: ISize = { height: canvas.clientHeight, width: canvas.clientWidth };
        const ratio = window.devicePixelRatio || 1;
        // sizing the canvas clears it, so light, which draws no sky, stops here
        canvas.width = Math.round(size.width * ratio);
        canvas.height = Math.round(size.height * ratio);
        if (this.themeService.theme === "light") {
            return;
        }

        const context = canvas.getContext("2d");
        if (!context) {
            return;
        }

        context.scale(ratio, ratio);
        drawField(context, size, toPalette(canvas));
    }
}

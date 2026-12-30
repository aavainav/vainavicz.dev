import { createService, Singleton } from "@shrub/core";

export const IDrawingService = createService<IDrawingService>("workbench-drawing-service");

/** Defines the service building the drawing up, frame by frame: Shrub first, then the app's modules, one at a time. */
export interface IDrawingService {
    /** Draws the parts in, the first one first, each with its mark, until they are finished or the function it answers is called. They wait for Shrub. `marks` has what fades in with each part, its name and any circles, in the same order. */
    drawParts: (parts: ReadonlyArray<SVGElement>, marks: ReadonlyArray<SVGElement>) => () => void;
    /** Fades Shrub in, then what is around it, until they are finished or the function it answers is called. */
    drawShrub: (shrub: ReadonlyArray<SVGElement>, surroundings: ReadonlyArray<SVGElement>) => () => void;
}

/** The most time a frame draws, in seconds, so the drawing goes on from where it was after a pause, as in a hidden tab. */
const longestFrame = 0.1;
/** How long a part's lines take to draw themselves in, in seconds. */
const partDuration = 0.9;
/** How long a part's mark takes to fade in, in seconds. */
const markDuration = 0.4;
/** The most time between one part starting and the next, in seconds. */
const longestStagger = 0.36;
/** The most time between the first part starting and the last, in seconds: as long as six take, however many there are. */
const longestSpread = longestStagger * 5;
/** When Shrub starts to fade in, in seconds. */
const shrubStart = 0.3;
/** How long Shrub takes to fade in, in seconds. */
const shrubDuration = 1.3;
/** When the first part starts, in seconds from when Shrub's drawing began: a little before Shrub is finished. */
const partsStart = 1.2;

/** How far through something is, from `0` to `1`. */
function toProgress(seconds: number, start: number, duration: number): number {
    return Math.max(0, Math.min(1, (seconds - start) / duration));
}

/** Starts and ends a movement gently. */
function toSmooth(progress: number): number {
    return progress * progress * (3 - 2 * progress);
}

/** Shows an element as strongly as given, from `0` to `1`. A finished one keeps no style, so the stylesheet has it back. */
function fade({ style }: SVGElement, shown: number): void {
    style.opacity = shown < 1 ? String(shown) : "";
}

/** Draws as much of a part's lines as given, from `0` to `1`. They take their dashes from the part, and each line's `pathLength` is 1, so one dash is as long as the whole line. */
function drawLines({ style }: SVGElement, drawn: number): void {
    style.strokeDasharray = drawn < 1 ? "1" : "";
    style.strokeDashoffset = drawn < 1 ? String(1 - drawn) : "";
    style.visibility = drawn > 0 ? "" : "hidden";
}

/** Paints each frame, given the seconds drawn so far, from none up to `end`, then asks for no more. With reduced motion it paints only the end. */
function animate(end: number, paint: (seconds: number) => void): () => void {
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = performance.now();
    let seconds = 0;

    const paintFrame = (now: number): void => {
        // a frame's time can be from just before it was asked for
        const passed = Math.max(0, Math.min(longestFrame, (now - last) / 1000));
        last = now;
        seconds = still.matches ? end : Math.min(end, seconds + passed);
        paint(seconds);

        if (seconds < end) {
            frame = requestAnimationFrame(paintFrame);
        }
    };

    paintFrame(last);
    return () => cancelAnimationFrame(frame);
}

/** Builds the drawing up by changing its elements' styles directly, so React draws nothing again while it moves. */
@Singleton
export class DrawingService implements IDrawingService {
    /** How much of Shrub's drawing has been drawn, in seconds, which the parts wait for. */
    private shrubSeconds = 0;

    drawParts(parts: ReadonlyArray<SVGElement>, marks: ReadonlyArray<SVGElement>): () => void {
        if (parts.length === 0) {
            return () => undefined;
        }

        const start = Math.max(0, partsStart - this.shrubSeconds);
        const stagger = Math.min(longestStagger, longestSpread / Math.max(1, parts.length - 1));

        return animate(start + stagger * (parts.length - 1) + partDuration, seconds => {
            parts.forEach((part, index) => drawLines(part, toSmooth(toProgress(seconds, start + stagger * index, partDuration))));
            marks.forEach((mark, index) => fade(mark, toProgress(seconds, start + stagger * index, markDuration)));
        });
    }

    drawShrub(shrub: ReadonlyArray<SVGElement>, surroundings: ReadonlyArray<SVGElement>): () => void {
        return animate(shrubStart + shrubDuration, seconds => {
            this.shrubSeconds = seconds;
            const shown = toProgress(seconds, shrubStart, shrubDuration);
            shrub.forEach(element => fade(element, shown));
            // what is around Shrub appears in the last third of the time
            surroundings.forEach(element => fade(element, toProgress(shown, 2 / 3, 1 / 3)));
        });
    }
}

import { IBranchGrowth, seedling, toFinished, toLoading, toNext } from "./growth";
import { createLayout, ILayout, layoutSize } from "./layout";
import { createRandom } from "./random";
import { IPoint, Route, toDistance } from "./route";

/** Defines the colours the shrub is drawn in. */
export interface IShrubColors {
    /** Each branch's own, from left to right, which it takes once it has left the others. */
    readonly branches: ReadonlyArray<string>;
    /** The sky's stars', the root's, and the part of a branch it shares. */
    readonly ink: string;
}

/** Defines where a tip is on the page. */
export interface ITipPlace {
    /** How far from the drawing's left it is, in pixels. */
    readonly left: number;
    /** How wide and high it can be to point at, clear of the tips around it. */
    readonly size: number;
    /** How far from the drawing's top it is, in pixels. */
    readonly top: number;
}

/** Defines a star of the sky behind the shrub, which twinkles where it is. */
interface ISkyStar extends IPoint {
    /** How bright it is. */
    readonly brightness: number;
    /** Where in its twinkle it starts. */
    readonly phase: number;
    /** Its radius. */
    readonly radius: number;
    /** How fast it twinkles. */
    readonly speed: number;
}

/** Defines how the shrub fits the page. */
interface IFit {
    /** How high the page's half is, in pixels. */
    readonly height: number;
    /** How far from its left the shrub starts. */
    readonly left: number;
    /** How many of the screen's dots a pixel is drawn with. */
    readonly ratio: number;
    /** How much the shrub is scaled. */
    readonly scale: number;
    /** How far from its top the shrub starts. */
    readonly top: number;
    /** What lines and stars are thickened by, to be seen when the shrub is small. */
    readonly weight: number;
    /** How wide it is. */
    readonly width: number;
}

const fullTurn = Math.PI * 2;
/** The most the shrub is scaled: on a wide screen it leaves the sky some room. */
const maxScale = 2.1;
/** The radius of the ring round a tip. */
const ringRadius = 9.5;
/** The seed the sky's stars are scattered from. */
const skySeed = 1854;

/** From 0 to 1, quick at first and slowing to its end. */
function toEased(fraction: number): number {
    return 1 - Math.pow(1 - Math.max(0, Math.min(1, fraction)), 3);
}

/** From one number to another, by a fraction of the way. */
function toBetween(from: number, to: number, fraction: number): number {
    return from + (to - from) * fraction;
}

/** The sky behind the shrub: more stars on a bigger page, most of them small and faint. */
function createSky(width: number, height: number): ISkyStar[] {
    const random = createRandom(skySeed);
    const count = Math.round(Math.min(420, (70 + width * height / 2600) * 1.3));
    return Array.from({ length: count }, () => {
        const size = Math.pow(random(), 2.4);
        return {
            x: random() * width,
            y: random() * height,
            brightness: 0.26 + size * 0.62,
            radius: 0.5 + size * 0.8,
            speed: 0.4 + random() * 1.3,
            phase: random() * fullTurn
        };
    });
}

/** Draws the shrub on a canvas: a line for each module, which grows from star to star while the module loads, and sweeps in to its tip, where a star appears and a ring closes round it, once the module is here. It draws a frame when it is told how much time has passed, and keeps no time of its own. */
export class ShrubDrawing {
    private branches: ReadonlyArray<IBranchGrowth>;
    private colors: IShrubColors = { branches: [], ink: "" };
    /** How long the shrub has been drawn, in seconds, which the stars twinkle by. */
    private elapsed = 0;
    private fit: IFit = { height: 0, left: 0, ratio: 1, scale: 1, top: 0, weight: 1, width: 0 };
    private readonly layout: ILayout;
    /** How long ago a branch reached each of the layout's stars, in seconds; none for one yet to be reached. */
    private lit: ReadonlyArray<number | undefined>;
    /** The branch pointed at. */
    private pointedAt?: number;
    /** How far along each branch the last star it shares with another is. */
    private readonly shared: ReadonlyArray<number>;
    private sky: ReadonlyArray<ISkyStar> = [];

    constructor(
        private readonly context: CanvasRenderingContext2D,
        count: number) {
        this.layout = createLayout(count);
        this.branches = this.layout.branches.map(() => seedling);
        this.lit = this.layout.stars.map(() => undefined);

        const forks = this.layout.stars.filter(star => star.passes.length > 1).flatMap(star => star.passes);
        this.shared = this.layout.branches.map((_, index) => Math.max(0, ...forks.filter(pass => pass.branch === index).map(pass => pass.fraction)));
    }

    /** Which branches' modules are here, or have failed, from left to right: each is at its tip, or sweeping in to it. */
    get finished(): ReadonlyArray<boolean> { return this.branches.map(branch => branch.goal === 1); }

    /** Draws a frame, some seconds after the last. A still one has nothing that moves but the lines themselves. */
    draw(seconds: number, isStill: boolean): void {
        this.elapsed += seconds;
        this.branches = this.branches.map((branch, index) => toNext(branch, seconds, index === this.pointedAt, isStill));
        this.lit = this.layout.stars.map(({ passes }, index) => {
            const age = this.lit[index];
            if (age !== undefined) {
                return age + seconds;
            }

            return passes.some(pass => this.branches[pass.branch].grown >= pass.fraction) ? 0 : undefined;
        });

        const { height, left, ratio, scale, top, width } = this.fit;
        this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
        this.context.clearRect(0, 0, width, height);
        this.drawSky(isStill);

        this.context.setTransform(ratio * scale, 0, 0, ratio * scale, left * ratio, top * ratio);
        this.context.lineCap = "round";
        this.context.lineJoin = "round";
        this.layout.branches.forEach((route, index) => this.drawBranch(route, index, isStill));
        this.layout.stars.forEach((_, index) => this.drawStar(index, isStill));
        this.layout.branches.forEach((_, index) => this.drawTip(index, isStill));
        this.setColor(this.colors.ink);
        this.drawDot(this.layout.root, 2.6, 1);
    }

    /** Grows a branch to its tip: its module is here, or has failed. */
    finish(index: number): void {
        this.branches = this.branches.map((branch, each) => each === index ? toFinished(branch) : branch);
    }

    /** Lights the branch given and dims the rest, or lights none. */
    pointAt(index: number | undefined): void {
        this.pointedAt = index;
    }

    /** Fits the shrub to the page, in the middle of it, and answers where its tips are. */
    resize(width: number, height: number, ratio: number): ITipPlace[] {
        const scale = Math.min(width / layoutSize.width, height / layoutSize.height, maxScale);
        const left = (width - layoutSize.width * scale) / 2;
        const top = (height - layoutSize.height * scale) / 2;
        this.fit = { height, left, ratio, scale, top, weight: Math.max(1, 0.78 / scale), width };
        this.context.canvas.height = Math.round(height * ratio);
        this.context.canvas.width = Math.round(width * ratio);
        this.sky = createSky(width, height);

        const tips = this.layout.branches.map((_, index) => this.toTip(index));
        return tips.map(tip => {
            const nearest = Math.min(...tips.filter(other => other !== tip).map(other => toDistance(other, tip))) * scale;
            return { left: left + tip.x * scale, size: Math.max(24, Math.min(48, nearest)), top: top + tip.y * scale };
        });
    }

    /** Sets the colours the next frame is drawn in. */
    setColors(colors: IShrubColors): void {
        this.colors = colors;
    }

    /** Starts a branch growing: its module is loading. */
    start(index: number): void {
        this.branches = this.branches.map((branch, each) => each === index ? toLoading(branch) : branch);
    }

    /** A branch's line, as far as it has grown: in the ink where it runs with others, then in its own colour. */
    private drawBranch(route: Route, index: number, isStill: boolean): void {
        const { age, glow, grown } = this.branches[index];
        const hasArrived = age !== undefined;
        this.setColor(this.colors.ink);
        if (!hasArrived) {
            // where the tip will be: a star like the rest of the sky's
            this.drawUnlit(this.toTip(index), index, 0.25 * grown, isStill);
        }

        if (grown === 0) {
            return;
        }

        // the line stops at the ring, not at the dot in it
        const end = grown * Math.max(0, 1 - ringRadius * this.fit.weight / route.length);
        const fork = Math.min(end, this.shared[index]);
        const width = 1.25 + 0.6 * glow;
        this.drawLine(route, 0, fork, width, hasArrived ? toBetween(0.62, 1, glow) * this.toDimmed(index) : 0.9);
        if (end > fork) {
            this.setColor(this.colors.branches[index]);
            this.drawLine(route, fork, end, width, hasArrived ? toBetween(0.85, 1, glow) * this.toDimmed(index) : 0.95);
        }

        if (!hasArrived) {
            this.drawDot(route.toPoint(end), 2.2, 1);
        }
    }

    private drawDot({ x, y }: IPoint, radius: number, opacity: number): void {
        this.context.globalAlpha = opacity;
        this.context.beginPath();
        this.context.arc(x, y, radius * this.fit.weight, 0, fullTurn);
        this.context.fill();
    }

    /** The part of a line between two fractions of it. */
    private drawLine(route: Route, from: number, to: number, width: number, opacity: number): void {
        if (to - from < 0.0005) {
            return;
        }

        const between = route.points.filter((_, index) => route.fractions[index] > from && route.fractions[index] < to);
        this.context.globalAlpha = opacity;
        this.context.lineWidth = width * this.fit.weight;
        this.context.beginPath();
        [route.toPoint(from), ...between, route.toPoint(to)].forEach(({ x, y }) => this.context.lineTo(x, y));
        this.context.stroke();
    }

    /** The sky's stars, but for any so near a tip that it would be inside the ring. */
    private drawSky(isStill: boolean): void {
        const { left, scale, top, weight } = this.fit;
        const tips = this.layout.branches.map((_, index) => this.toTip(index)).map(({ x, y }) => ({ x: left + x * scale, y: top + y * scale }));
        this.setColor(this.colors.ink);
        for (const star of this.sky.filter(each => tips.every(tip => toDistance(tip, each) >= 13 * weight * scale))) {
            this.context.globalAlpha = star.brightness * (isStill ? 1 : 0.72 + 0.28 * Math.sin(this.elapsed * star.speed + star.phase));
            this.context.beginPath();
            this.context.arc(star.x, star.y, star.radius, 0, fullTurn);
            this.context.fill();
        }
    }

    /** A star on the way, which flashes as a branch reaches it. */
    private drawStar(index: number, isStill: boolean): void {
        const { passes, point } = this.layout.stars[index];
        const age = this.lit[index];
        if (age === undefined) {
            this.setColor(this.colors.ink);
            this.drawUnlit(point, index * 3 + 5, 0, isStill);
            return;
        }

        this.setColor(passes.length === 1 ? this.colors.branches[passes[0].branch] : this.colors.ink);
        const flash = isStill ? 0 : Math.max(0, 1 - age / 0.5);
        const radius = 1.5 + index * 7 % 4 * 0.28;
        this.drawDot(point, radius + 2 * flash, Math.max(0.35, ...passes.map(pass => this.toDimmed(pass.branch))) * 0.95);
        if (flash > 0) {
            this.drawDot(point, radius + 7 * (1 - flash) + 2, 0.16 * flash);
        }
    }

    /** A tip, once its branch has reached it: the dot lands, then the ring draws itself round it, from the bottom. */
    private drawTip(index: number, isStill: boolean): void {
        const { age, glow } = this.branches[index];
        if (age === undefined) {
            return;
        }

        const landing = Math.max(0, Math.min(1, age / 0.45));
        const swell = isStill || landing === 1 ? 1 : toEased(age / 0.25) * (1 + 0.5 * Math.sin(landing * Math.PI));
        const tip = this.toTip(index);
        this.setColor(this.colors.branches[index]);
        this.drawDot(tip, (3.6 + 2.2 * glow) * swell, 1);

        const turn = isStill ? 1 : toEased((age - 0.1) / 0.6);
        if (turn > 0) {
            this.context.globalAlpha = 1;
            this.context.lineWidth = 1.35 * this.fit.weight;
            this.context.beginPath();
            this.context.arc(tip.x, tip.y, ringRadius * this.fit.weight * (1 + 0.16 * glow), Math.PI / 2, Math.PI / 2 + fullTurn * turn);
            this.context.stroke();
        }
    }

    /** A star no branch has reached yet: as small as the sky's, whatever the shrub's scale, and a little brighter by `lift`. Each twinkles in its own time, by its `index`. */
    private drawUnlit(point: IPoint, index: number, lift: number, isStill: boolean): void {
        const twinkle = isStill ? 0 : 0.2 * Math.sin(this.elapsed * (0.7 + index % 4 * 0.25) + index * 1.9);
        this.drawDot(point, (0.95 + index * 7 % 5 * 0.09 + lift) / (this.fit.scale * this.fit.weight), Math.min(1, 0.68 + lift + twinkle));
    }

    private setColor(color: string): void {
        this.context.fillStyle = color;
        this.context.strokeStyle = color;
    }

    /** How bright a branch is while another is pointed at. */
    private toDimmed(index: number): number {
        const brightest = Math.max(...this.branches.map(branch => branch.glow));
        return 1 - 0.5 * brightest * (1 - this.branches[index].glow);
    }

    private toTip(index: number): IPoint {
        const { points } = this.layout.branches[index];
        return points[points.length - 1];
    }
}

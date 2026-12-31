import { describe, expect, it } from "vitest";

import { createSaturn, createSaturnParts } from "../src/drawings/saturn";
import { ILine, IPoint } from "../src/models/drawing";

const counts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 20, 24];
const pastSix = counts.filter(count => count > 6);
/** Where the handoff's Saturn has the names, for one to six modules: how far across, how far down, and the side. */
const labels = [
    [[748, 168, 0.5]],
    [[748, 168, 0.5], [520, 402, -0.5]],
    [[748, 168, 0.5], [340, 330, -0.5], [720, 428, 0.5]],
    [[548, 148, -0.5], [748, 168, 0.5], [520, 402, -0.5], [720, 428, 0.5]],
    [[548, 148, -0.5], [748, 168, 0.5], [940, 204, 0.5], [520, 402, -0.5], [720, 428, 0.5]],
    [[548, 148, -0.5], [748, 168, 0.5], [340, 330, -0.5], [940, 204, 0.5], [520, 402, -0.5], [720, 428, 0.5]]
];

/** How far a point is from the planet's middle. */
function toDistance({ x, y }: IPoint): number {
    return Math.hypot(x - 640, y - 286);
}

/** Turns a point back as it was before the planet was tipped over, 12 degrees anticlockwise, and measures it from the planet's middle. */
function toUpright({ x, y }: IPoint): IPoint {
    const angle = 12 * Math.PI / 180;
    return {
        x: (x - 640) * Math.cos(angle) - (y - 286) * Math.sin(angle),
        y: (x - 640) * Math.sin(angle) + (y - 286) * Math.cos(angle)
    };
}

/** The radius of the ring a point is on. */
function toRingRadius(point: IPoint): number {
    const { x, y } = toUpright(point);
    return Math.hypot(x, y / Math.sin(17 * Math.PI / 180));
}

/** Whether a point of the planet shows: it isn't behind the rings in front, nor behind Shrub. */
function isShown(point: IPoint): boolean {
    const radius = toRingRadius(point);
    const isBehindRings = toUpright(point).y > 0 && radius > 155 && radius < 269;
    return !isBehindRings && toDistance(point) > 53;
}

/** The length of what shows of a line. */
function toShownLength({ points }: ILine): number {
    return points.slice(1).reduce((sum, point, index) => isShown(point) && isShown(points[index]) ? sum + Math.hypot(point.x - points[index].x, point.y - points[index].y) : sum, 0);
}

describe("createSaturnParts", () => {
    it("draws a part for each module, and none for no modules", () => {
        expect(createSaturnParts(0)).toEqual([]);

        for (const count of counts) {
            const parts = createSaturnParts(count);

            expect(parts).toHaveLength(count);
            // a band has at least its two sides and a line of cloud
            expect(parts.filter(({ lines }) => lines.length < 3)).toEqual([]);
        }
    });

    it("draws the same planet each time", () => {
        for (const count of counts) {
            expect(createSaturnParts(count)).toEqual(createSaturnParts(count));
        }
    });

    it("puts the names where the handoff's Saturn has them, up to six modules", () => {
        labels.forEach((expected, index) => {
            expect(createSaturnParts(index + 1).map(({ label }) => [label.x, label.y, label.side])).toEqual(expected);
        });
    });

    it("shares out the same lines among one to six modules", () => {
        const lineCounts = [1, 2, 3, 6].map(count => createSaturnParts(count).map(({ lines }) => lines.length));

        // the number of lines in the handoff's file
        expect(lineCounts).toEqual([[40], [20, 20], [13, 15, 12], [6, 7, 7, 8, 7, 5]]);
    });

    it("keeps every line on the planet", () => {
        for (const count of counts) {
            const points = createSaturnParts(count).flatMap(({ lines }) => lines).flatMap(line => line.points);

            expect(points.filter(point => toDistance(point) > 128.001)).toEqual([]);
        }
    });

    it("tips the planet over, so that its lowest point is right of the middle", () => {
        for (const count of counts) {
            const rim = createSaturnParts(count).flatMap(({ lines }) => lines).filter(({ width }) => width === 2);
            const ends = rim.slice(-2).map(({ points }) => toUpright(points[points.length - 1]));

            for (const { x, y } of ends) {
                expect(x).toBeCloseTo(0, 5);
                expect(y).toBeCloseTo(128, 5);
            }
        }
    });

    it("draws the storm whole, in the first part", () => {
        for (const count of counts) {
            const storms = createSaturnParts(count).map(({ lines }) => lines.filter(({ opacity, points, width }) => opacity === 1 && width === 1.5 && points.length === 61));

            expect(storms.map(lines => lines.length)).toEqual(Array.from({ length: count }, (_, index) => index === 0 ? 1 : 0));
            // how far each point is from the pole, seen from straight above it: the farthest are the storm's six corners
            const across = storms[0][0].points.map(toUpright).map(({ x, y }) => Math.hypot(x, (y + 128 * Math.cos(17 * Math.PI / 180) * Math.sin(77 * Math.PI / 180)) / Math.sin(17 * Math.PI / 180)));
            expect(across.filter((distance, index) => index > 0 && distance > across[index - 1] && distance > (across[index + 1] ?? across[1]))).toHaveLength(6);
        }
    });

    it("draws clouds in every band past six modules, the second of them bolder", () => {
        for (const count of pastSix) {
            // the last band's second one can be round the far side of the south pole
            for (const { lines } of createSaturnParts(count).slice(0, -1)) {
                const clouds = lines.filter(({ opacity }) => opacity < 1);
                expect(clouds.length).toBeGreaterThanOrEqual(2);
                expect(clouds.map(({ width }) => width)).toEqual(clouds.map((_, index) => index === 1 ? 1.5 : 1.05));
            }
        }
    });

    it("shows some of every band past the rings and Shrub", () => {
        for (const count of counts) {
            const lengths = createSaturnParts(count).map(({ lines }) => lines.reduce((sum, line) => sum + toShownLength(line), 0));

            expect(Math.min(...lengths)).toBeGreaterThan(60);
        }
    });

    it("puts the names on the left and the right in turn past six modules, clear of the planet and its rings", () => {
        for (const count of pastSix) {
            const names = createSaturnParts(count).map(({ label }) => label);

            expect(names.map(({ side }) => side)).toEqual(names.map((_, index) => index % 2 === 0 ? -0.5 : 0.5));
            for (const { side, x, y } of names) {
                // along the middle of the name and its edges, for as long as a name of twenty letters
                const points = [-8, 0, 8].flatMap(down => [0, 5, 10, 20, 40, 80, 130].map(along => ({ x: x + 2 * side * along, y: y + down })));
                expect(points.filter(point => toDistance(point) < 134 || toRingRadius(point) < 272)).toEqual([]);
                // and no further out than it needs to be: the ring's ends are 266 from the middle
                expect(Math.min(toDistance({ x, y }) - 128, toRingRadius({ x: x - 40 * side, y }) - 266)).toBeLessThan(40);
            }
        }
    });

    it("puts the names on the higher side of the planet higher past six modules", () => {
        for (const count of pastSix) {
            const [first, second] = createSaturnParts(count).map(({ label }) => label.y);

            // the second would be a step below the first if the planet were upright
            expect(second - first).toBeCloseTo(260 / (count - 1) - 28, 5);
        }
    });

    it("leaves room for a line of text between two names on the same side, up to twenty-four modules", () => {
        for (const count of counts) {
            for (const side of [-0.5, 0.5]) {
                const heights = createSaturnParts(count).map(({ label }) => label).filter(label => label.side === side).map(({ y }) => y).sort((a, b) => a - b);

                expect(heights.slice(1).filter((height, index) => height - heights[index] < 16)).toEqual([]);
            }
        }
    });
});

describe("createSaturn", () => {
    const { core, createParts, name, scenery, sky } = createSaturn();
    const [area, ...front] = core.front ?? [];
    const back = scenery.lines.filter(({ points }) => toDistance(points[0]) < 270 && toRingRadius(points[0]) < 267);

    it("puts Shrub in the middle of the planet and the app's name below it", () => {
        expect(core.disc).toMatchObject({ isFilled: true, radius: 46, x: 640, y: 286 });
        expect(core.halo.filter(({ radius }) => radius <= core.disc.radius)).toEqual([]);
        expect(name).toEqual({ x: 640, y: 600 });
    });

    it("draws twenty rings in front of the planet, over an area that hides it", () => {
        const radii = front.map(({ points }) => toRingRadius(points[0]));

        expect(area).toMatchObject({ isFilled: true, opacity: 1, width: 0 });
        expect(area.points.map(toRingRadius).filter(radius => Math.abs(radius - 155) > 0.001 && Math.abs(radius - 269) > 0.001)).toEqual([]);
        expect(front).toHaveLength(20);
        expect([radii[0], radii[10], radii[11], radii[19]].map(radius => Number(radius.toFixed(1)))).toEqual([158, 204, 216, 266]);
        expect(front.flatMap(({ width }, index) => width === 1.6 ? [index] : [])).toEqual([0, 3, 7, 10, 11, 15, 18]);
        expect(front.flatMap(({ points }) => points).filter(point => toUpright(point).y < -0.001)).toEqual([]);
    });

    it("draws the rings behind the planet on both sides of it, joined to those in front", () => {
        expect(back).toHaveLength(40);
        expect(back.flatMap(({ points }) => points).filter(point => toDistance(point) < 132 || toUpright(point).y > 0.001)).toEqual([]);
        front.forEach(({ opacity, points, width }, index) => {
            const [left, right] = back.slice(2 * index, 2 * index + 2);
            expect([left, right].map(line => [line.opacity, line.width])).toEqual([[opacity, width], [opacity, width]]);
            expect(left.points[0].x).toBeCloseTo(points[points.length - 1].x, 5);
            expect(right.points[right.points.length - 1].x).toBeCloseTo(points[0].x, 5);
        });
    });

    it("has five moons, clear of the planet and its rings", () => {
        const moons = scenery.circles.filter(({ isFilled }) => isFilled);

        expect(moons.map(({ radius, x, y }) => [x, y, radius])).toEqual([[404, 112, 14], [812, 92, 8], [884, 436, 10], [470, 476, 7], [918, 128, 5]]);
        expect(moons.filter(moon => toDistance(moon) < 128 + moon.radius || toRingRadius(moon) < 269)).toEqual([]);
    });

    it("leaves few stars behind the planet and its rings", () => {
        const stars = sky.stars.flatMap(({ points }) => points);

        expect(stars.filter(point => toDistance(point) < 128 || toRingRadius(point) < 266).length).toBeLessThan(40);
        expect(stars.length).toBeGreaterThan(2000);
    });

    it("draws the parts for the number of modules it is given", () => {
        expect(createParts(3)).toEqual(createSaturnParts(3));
    });
});

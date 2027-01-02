import { ILine, IPoint } from "./drawing";

/** Defines a planet, seen from a little above its equator. */
export interface IPlanet {
    /** Where its middle is. */
    readonly center: IPoint;
    /** Its radius. */
    readonly radius: number;
    /** How far its north pole leans towards us, in radians. */
    readonly tilt: number;
}

/** Defines a planet that is tipped over, rings and all, and the rings round its equator. */
export interface IRingedPlanet extends IPlanet {
    /** The radii its rings lie between, with a little room on each side: those in front of it hide what is behind them, and its names are clear of them. */
    readonly ringEdges: IRingEdges;
    /** Its rings, from the nearest to it. */
    readonly rings: ReadonlyArray<IPlanetRing>;
    /** How far it is tipped over, in degrees: less than 0 is anticlockwise, which makes its right side the higher one. */
    readonly tip: number;
}

/** Defines the radii a planet's rings lie between. */
export interface IRingEdges {
    /** The smaller one. */
    readonly inner: number;
    /** The larger one. */
    readonly outer: number;
}

/** Defines one of a planet's rings. */
export interface IPlanetRing {
    /** Its radius. */
    readonly radius: number;
    /** How it is drawn. */
    readonly style: LineStyle;
}

/** Defines a place on a planet, in radians. */
export interface IPlace {
    /** How far north of the equator it is; less than 0 is south. */
    readonly latitude: number;
    /** How far to the right it is of the line down the middle of the side facing us; less than 0 is to the left. */
    readonly longitude: number;
}

/** Defines the ripple of a line round a planet. */
export interface IRipple {
    /** How far it rises and falls, in radians. */
    readonly height: number;
    /** How far along it starts, in radians. */
    readonly shift: number;
    /** How many times it rises and falls in a turn of the planet. */
    readonly waves: number;
}

/** Defines how a line is drawn. */
export type LineStyle = Pick<ILine, "opacity" | "width">;

/** Gives how far north to move a line where it passes a longitude, by the line's own latitude, both in radians. */
export type Bend = (latitude: number, longitude: number) => number;

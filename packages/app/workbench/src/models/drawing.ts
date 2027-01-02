/** Defines a point in a drawing, on a canvas 1280 wide and 744 high, from its top left. */
export interface IPoint {
    /** How far across it is. */
    readonly x: number;
    /** How far down it is. */
    readonly y: number;
}

/** Defines a line in a drawing. */
export interface ILine {
    /** Whether the area inside it is filled with the site's background, which hides what is behind it, whether or not it is solid too. */
    readonly isFilled?: boolean;
    /** Whether the area inside it is filled with its colour. */
    readonly isSolid?: boolean;
    /** How strongly it is drawn, from `0` to `1`. */
    readonly opacity: number;
    /** The points it runs through, in order. */
    readonly points: ReadonlyArray<IPoint>;
    /** How thick it is. */
    readonly width: number;
}

/** Defines where a part's name goes. */
export interface ILabel extends IPoint {
    /** Which way the name grows from its point, whatever its length: `-0.5` ends there, `0` is centred on it and `0.5` starts there. One in between is drawn wholly to its side. */
    readonly side: number;
}

/** Defines the part of a drawing that stands for one module. */
export interface IPart {
    /** Where its name goes. */
    readonly label: ILabel;
    /** Its lines, in the order they are drawn. */
    readonly lines: ReadonlyArray<ILine>;
    /** What is drawn over the lines of every part, in order; none for a drawing made only of lines. Stars take the part's colour. */
    readonly shapes?: ReadonlyArray<ICircle | ILine | IStars>;
}

/** Defines a circle in a drawing. */
export interface ICircle extends IPoint {
    /** Whether it is filled with the site's background, which hides what is behind it. */
    readonly isFilled: boolean;
    /** How strongly it is drawn, from `0` to `1`. */
    readonly opacity: number;
    /** Its radius. */
    readonly radius: number;
    /** How thick its line is; `0` for none. */
    readonly width: number;
}

/** Defines stars that are drawn alike. */
export interface IStars {
    /** How strongly they are drawn, from `0` to `1`. */
    readonly opacity: number;
    /** Where each one is. */
    readonly points: ReadonlyArray<IPoint>;
    /** How wide each one is. */
    readonly size: number;
    /** Which of the site's module colours they are tinted with, from `0` to `9`; none for the site's ink. */
    readonly tone?: number;
}

/** Defines a layer of what is behind a drawing's parts, drawn in this order: the stars, the circles, then the lines. */
export interface IScenery {
    /** Its circles. */
    readonly circles: ReadonlyArray<ICircle>;
    /** Its lines. */
    readonly lines: ReadonlyArray<ILine>;
    /** Its stars. */
    readonly stars: ReadonlyArray<IStars>;
}

/** Defines the core of a drawing, which is always Shrub. It is drawn over the parts. */
export interface ICore {
    /** Shrub itself, with its label in the middle. */
    readonly disc: ICircle;
    /** What is in front of the parts, in order, drawn before the halo and appearing with it; none for a drawing with nothing there. */
    readonly front?: ReadonlyArray<ILine>;
    /** The circles around it, drawn before it. */
    readonly halo: ReadonlyArray<ICircle>;
    /** What is drawn over the disc, under Shrub's label, in order; none for a drawing where Shrub is only a disc. */
    readonly shapes?: ReadonlyArray<ICircle | ILine>;
}

/** Defines a drawing of an app. Only its parts depend on the app, so the rest is drawn once. */
export interface IDrawing {
    /** Shrub, at the middle of it. */
    readonly core: ICore;
    /** The middle of the app's name. */
    readonly name: IPoint;
    /** What is behind the parts, in front of the sky. It appears with Shrub. */
    readonly scenery: IScenery;
    /** The sky, behind everything else. It is there from the start. */
    readonly sky: IScenery;

    /** Draws a part for each of an app's modules, given how many it has. */
    createParts: (count: number) => ReadonlyArray<IPart>;
}

/** Defines a drawing the page can open with, as it is registered: what is known of it before its code is downloaded. */
export interface IDrawingRegistration {
    /** Its id. */
    readonly id: string;
    /** What it is called. */
    readonly name: string;
    /** What kind of drawing it is; one that no other drawing has is a new theme. */
    readonly theme: string;

    /** Imports its code, a chunk of its own, and makes it. */
    load: () => Promise<IDrawing>;
}

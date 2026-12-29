/** Defines a point in a drawing, on a canvas 1280 wide and 744 high, from its top left. */
export interface IPoint {
    /** How far across it is. */
    readonly x: number;
    /** How far down it is. */
    readonly y: number;
}

/** Defines a line in a drawing. */
export interface ILine {
    /** How strongly it is drawn, from `0` to `1`. */
    readonly opacity: number;
    /** The points it runs through, in order. */
    readonly points: ReadonlyArray<IPoint>;
    /** How thick it is. */
    readonly width: number;
}

/** Defines where a part's name goes. */
export interface ILabel extends IPoint {
    /** Which way the name grows from its point, whatever its length: `-0.5` ends there, `0` is centred on it and `0.5` starts there. */
    readonly side: number;
}

/** Defines the part of a drawing that stands for one module. */
export interface IPart {
    /** Where its name goes. */
    readonly label: ILabel;
    /** Its lines, in the order they are drawn. */
    readonly lines: ReadonlyArray<ILine>;
}

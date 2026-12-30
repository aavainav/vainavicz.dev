/** Defines cities of about the same size. */
export interface ICities {
    /** How strongly the light of each is drawn, from `0` to `1`. */
    readonly opacity: number;
    /** Where they are, the largest first: the latitude then the longitude of each, in hundredths of a degree. */
    readonly places: ReadonlyArray<number>;
    /** How wide the light of each is. */
    readonly size: number;
}

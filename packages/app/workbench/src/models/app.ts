/** Defines an app on the site. */
export interface IApp {
    /** What it is known by: the name of its module (`vainavicz-dev`). */
    readonly id: string;
    /** Its name, as the site shows it. */
    readonly title: string;
}

import { ComponentType } from "react";

/** Defines an app on the site, as its module registers it. */
export interface IApp {
    /** What it is known by: the name of its module (`vainavicz-dev`). */
    readonly id: string;
    /** What its page shows under its title; without it, the page says that there is more to come. It can use the site's services. */
    readonly page?: ComponentType;
    /** Its name, as the site shows it. */
    readonly title: string;
}

/** Defines a module an app needs. */
export interface IAppModule {
    /** Its name: `react-router`. */
    readonly name: string;
    /** Which of the site's ten module colours it is drawn in, from `0` to `9`: the same one in every app. */
    readonly tone: number;
}

/** Defines an app as the site holds it: what its module registered, and the modules it needs. */
export interface ISiteApp extends IApp {
    /** Every module it needs, and what those need in turn: the nearest first, each one once. */
    readonly modules: ReadonlyArray<IAppModule>;
}

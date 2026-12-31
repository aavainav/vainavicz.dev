/** Defines something to know about an app, shown on its page beside its name. */
export interface IAppFact {
    /** Where the fact links to, off the site; none for one that is only words. */
    readonly link?: string;
    /** What it is about: `Built with`. */
    readonly name: string;
    /** What there is to know: `React and TypeScript`. */
    readonly value: string;
}

/** Defines a piece of an app's code. */
export interface IAppSample {
    /** The code, shown as written. */
    readonly code: string;
    /** The file it is from. */
    readonly file: string;
}

/** Defines what an app gives its page to show. */
export interface IAppPage {
    /** What the app is, in a sentence or two. */
    readonly description: string;
    /** What there is to know about it, in the order shown; its modules, which the site adds, go after them. */
    readonly facts: ReadonlyArray<IAppFact>;
    /** A piece of its code; none for an app with none to show. */
    readonly sample?: IAppSample;
}

/** Defines an app on the site, as its module registers it. */
export interface IApp {
    /** What it is known by: the name of its module (`vainavicz-dev`). */
    readonly id: string;
    /** What its page shows; without it, the page says that there is more to come. */
    readonly page?: IAppPage;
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

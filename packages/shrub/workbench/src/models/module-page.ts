import { ComponentType } from "react";

/** Defines what a module gives its page to show, once it has loaded. */
export interface IModulePage {
    /** The module at work, drawn on the page; none for a module with nothing to see. It can use the site's services. */
    readonly demo?: ComponentType;
    /** What the module is for, in a sentence or two. */
    readonly description: string;
    /** The code an app uses the module with, shown as written; none for a module that needs none. */
    readonly sample?: string;
}

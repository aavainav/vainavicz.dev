import { ComponentType } from "react";

/** Defines what loading a project's preview answers: a module whose default export is the component it draws. */
export interface IPreviewModule {
    /** The component the Preview tab draws. */
    readonly default: ComponentType;
}

/** Defines a project the workspace opens: its entry in the manifest, the file the editor shows, and what running it prints and draws. */
export interface IProject {
    /** The file the editor shows. */
    readonly file: IProjectFile;
    /** Names the project in its address: `/project/<id>`. */
    readonly id: string;
    /** What the project is, as the overview's manifest names it. */
    readonly kind: ProjectKind;
    /** Where the project sits in the manifest; lower comes first. */
    readonly order?: number;
    /** What running the project prints in the Output tab, a line at a time. */
    readonly output: string[];
    /** The project's name, as the manifest lists it. */
    readonly title: string;

    /** Loads what running the project draws in the Preview tab; called the first time it shows. */
    preview: () => Promise<IPreviewModule>;
}

/** Defines a file the editor shows. */
export interface IProjectFile {
    /** The file's name, as its tab shows it: `atom-forms.project.ts`. */
    readonly name: string;
    /** The file's text. */
    readonly source: string;
}

/** Defines what a project is: an app, a library, or this site. */
export type ProjectKind = "app" | "lib" | "site";

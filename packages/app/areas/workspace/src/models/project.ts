import { ComponentType } from "react";

/** Defines what loading a project's preview answers: a module whose default export is the component it draws. */
export interface IPreviewModule {
    /** The component the preview draws. */
    readonly default: ComponentType;
}

/** Defines a project the workspace opens: its entry in the manifest, and the file and preview the editor shows side by side. */
export interface IProject {
    /** The file the editor shows: how the project's app is set up to run. */
    readonly file: IProjectFile;
    /** Names the project in its address: `/project/<id>`. */
    readonly id: string;
    /** What the project is, as the overview's manifest names it. */
    readonly kind: ProjectKind;
    /** Where the project sits in the manifest; lower comes first. */
    readonly order?: number;
    /** The project's name, as the manifest lists it. */
    readonly title: string;

    /** Loads what the project draws beside its file; called the first time it shows. */
    preview: () => Promise<IPreviewModule>;
}

/** Defines a file the editor shows. */
export interface IProjectFile {
    /** Whether the visitor can edit the file: set when the project's preview runs what they write. */
    readonly editable?: boolean;
    /** The file's name, as its tab shows it: `atom-forms/main.tsx`. */
    readonly name: string;
    /** The file's text. */
    readonly source: string;
}

/** Defines what a project is: an app, a library, this site, or a dependency it is built on, written by someone else. */
export type ProjectKind = "app" | "dep" | "lib" | "site";

import { ComponentType } from "react";

/** Defines what loading a project's preview answers: a module whose default export is the component it draws. */
export interface IPreviewModule {
    /** The component the preview draws, given the project's file as the visitor has it. */
    readonly default: ComponentType<IProjectPreviewProps>;
}

/** Defines a project the workspace opens: its entry in the manifest, and the file and preview the editor shows side by side. */
export interface IProject {
    /** The file the editor shows: how the project's app is set up to run. */
    readonly file: IProjectFile;
    /** Names the project in its address: `/project/<id>`. */
    readonly id: string;
    /** What the project is, as the overview's manifest names it. */
    readonly kind: ProjectKind;
    /** What the project does, in a sentence, as the manifest says it under its title. */
    readonly note: string;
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

/** Defines what a project's preview is drawn with. */
export interface IProjectPreviewProps {
    /** The project's file as the visitor has it: as written, or as they have edited it. */
    readonly source: string;
}

/** Defines what a project is: an app, a demo, a library, this site, or a dependency it is built on, written by someone else. */
export type ProjectKind = "app" | "demo" | "dep" | "lib" | "site";

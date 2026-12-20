/** Defines a project the workspace opens: its entry in the manifest, and the file the editor shows. */
export interface IProject {
    /** The file the editor shows. */
    readonly file: IProjectFile;
    /** Names the project in its address: `/project/<id>`. */
    readonly id: string;
    /** Where the project sits in the manifest; lower comes first. */
    readonly order?: number;
    /** The project's name, as the manifest lists it. */
    readonly title: string;
}

/** Defines a file the editor shows. */
export interface IProjectFile {
    /** The file's name, as its tab shows it: `forms.project.ts`. */
    readonly name: string;
    /** The file's text. */
    readonly source: string;
}

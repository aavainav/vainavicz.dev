/** Defines the model for a form configuration. */
export interface IFormConfiguration<TConfig> {
    readonly id: number;
    /** The agencyori the form was published under. */
    readonly agencyOri: string;
    /** The config file associated with the form configuration. */
    readonly config: TConfig;
    /** The description of the form configuration. */
    readonly description: string;
    /** An indicator that the form is disabled or not. */
    readonly disabled: boolean;
    /** An indicator that the form has been published. */
    readonly isPublished: boolean;
    /** The major version number. */
    readonly majorVersion: number;
    /** The minor version number. */
    readonly minorVersion: number;
    /** A collection of role agencies associated with the form configuration. */
    readonly roleAgencies: Array<string>;
    /** A collection of role ids. */
    readonly roleIds: Array<number>;
    /** A collection of the role names. */
    readonly roleNames: Array<string>;
    /** The title of the form configuration. */
    readonly title: string;
}
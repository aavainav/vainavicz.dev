export interface IFormConfiguration {
    /** The configuration file will come in as a json string. */
    readonly data: string;
}

export interface IGetAssignedFormConfigurationsUpdateQueryParameters {
    readonly userId: number;
    readonly agencyOri: string;
    readonly filterRoleAgency: boolean;
}

export interface IGetAssignedFormConfigurationsUpdateResponse {
    readonly configurationIds: Array<number>;
    readonly inactiveConfigurationIds: Array<number>;
    readonly lastUpdated: number;
}

export interface IGetFormConfigurationResponse {
    readonly agencyOri: string;
    readonly clientVersion: string;
    readonly configurationFiles: Array<IFormConfiguration>;
    readonly created: string;
    readonly createdBy: number;
    readonly description: string;
    readonly disabled: boolean;
    readonly formId: number;
    // TODO: figure out the type for this.
    readonly formSharedAgencies: Array<any>;
    readonly formType: string;
    readonly isPublished: boolean;
    readonly isSharedPublicly: boolean;
    readonly kibanaIndex: string;
    readonly lastUpdated: string;
    readonly lastUpdatedBy: number;
    readonly majorVersion: number;
    readonly message: string;
    readonly minorVersion: number;
    readonly name: string;
    // TODO: add type for print configuration.
    readonly printConfiguration: Array<any>;
    readonly roleAgencies: Array<string>;
    readonly roleIds: Array<number>;
    readonly roleNames: Array<string>;
    readonly serializedLocalCodeTxtPath: null;
    readonly sourceDocument: string;
    readonly title: string;
    readonly userIds: Array<number>;
}
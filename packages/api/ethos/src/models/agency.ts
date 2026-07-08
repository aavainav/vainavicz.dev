/** Defines the model of an agency. */
export interface IAgency {
    readonly additionalInfo: { readonly hideHistoricNCICResponses: boolean; }
    readonly address1: string;
    readonly address2: string;
    readonly applicationId: number;
    readonly city: string;
    readonly name: string;
    readonly ori: string;
    readonly state: string;
    readonly userCount: number;
    readonly zip: string;
}
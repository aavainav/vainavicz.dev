import { FormType } from "@forms/core"

export interface IFormCardDetails {
    readonly title: string;
    readonly description: string;
    readonly version: string;
    readonly formType: FormType;
    readonly lastUpdated: Date;
}

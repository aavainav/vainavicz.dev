import { createService, Singleton } from "@shrub/core";

export const IPublicContactOrWarningService = createService<IPublicContactOrWarningService>("forms-public-contact-or-warning-service");

/** Represents a value/description option for a gender selection. */
export interface IGenderOption {
    readonly value: string;
    readonly description: string;
}

export interface IPublicContactOrWarningService {
    getGenderOptions(): IGenderOption[];
}

@Singleton
export class PublicContactOrWarningService implements IPublicContactOrWarningService {
    getGenderOptions(): IGenderOption[] {
        return [
            { value: "M", description: "MALE" },
            { value: "F", description: "FEMALE" },
            { value: "U", description: "UNKNOWN" }
        ];
    }
}
import { Dropzone } from "@forms/core";
import { createService, Singleton } from "@shrub/core";

import { RecordPageModel } from "../models/record-page/record-page";

export const IPublicContactOrWarningService = createService<IPublicContactOrWarningService>("forms-public-contact-or-warning-service");

/** Represents a value/description option for a gender selection. */
export interface IGenderOption {
    readonly value: string;
    readonly description: string;
}

export interface IPublicContactOrWarningService {
    /** Returns a new page with the dropped person data applied to the record's person section. */
    applyPersonDropzone(page: RecordPageModel, dropzone: Dropzone): RecordPageModel;
    /** Returns a new page with the dropped vehicle data applied to the record's vehicle section. */
    applyVehicleDropzone(page: RecordPageModel, dropzone: Dropzone): RecordPageModel;
    /** Loads the options for the record's gender field. */
    getGenderOptions(): Promise<Array<IGenderOption>>;
}

@Singleton
export class PublicContactOrWarningService implements IPublicContactOrWarningService {
    applyPersonDropzone(page: RecordPageModel, dropzone: Dropzone): RecordPageModel {
        const personSection = page.getPersonSection();
        const updatedSection = dropzone.applyTo(personSection, {
            first_name: personSection.firstName,
            middle_name: personSection.middleInitial,
            last_name: personSection.lastName
        });

        return page.set(page.personSection, updatedSection).setDropzone(dropzone);
    }

    applyVehicleDropzone(page: RecordPageModel, dropzone: Dropzone): RecordPageModel {
        const vehicleSection = page.getVehicleSection();
        const updatedSection = dropzone.applyTo(vehicleSection, {
            make: vehicleSection.make,
            year: vehicleSection.year
        });

        return page.set(page.vehicleSection, updatedSection).setDropzone(dropzone);
    }

    async getGenderOptions(): Promise<Array<IGenderOption>> {
        return [
            { value: "M", description: "MALE" },
            { value: "F", description: "FEMALE" },
            { value: "U", description: "UNKNOWN" }
        ];
    }
}
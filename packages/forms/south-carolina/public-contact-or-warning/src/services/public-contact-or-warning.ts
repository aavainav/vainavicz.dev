import { Dropzone, IOptionValue, VehicleDropzoneFields } from "@forms/core";
import { counties, loadVehicleMakes, loadVehicleModels, raceEthnicities, states } from "@forms/value-lists";
import { createService, Singleton } from "@shrub/core";

import { RecordPageModel } from "../models/record-page/record-page";

export const IPublicContactOrWarningService = createService<IPublicContactOrWarningService>("forms-public-contact-or-warning-service");

/**
 * Defines the service backing the public contact/warning record.
 *
 * Every value list the record's option fields draw on is reached through here rather than imported by the
 * component that renders it, so a host can register a service of its own to serve the lists from somewhere else.
 * The loaders are asynchronous even where the data is already in hand, so that seam does not change shape the
 * day a list starts coming from an API.
 */
export interface IPublicContactOrWarningService {
    /** Returns a new page with the dropped person data applied to the record's person section. */
    applyPersonDropzone(page: RecordPageModel, dropzone: Dropzone): RecordPageModel;
    /** Returns a new page with the dropped vehicle data applied to the record's vehicle section. */
    applyVehicleDropzone(page: RecordPageModel, dropzone: Dropzone): RecordPageModel;
    /** Loads the options for the record's county fields, which the agency and stop sections share. */
    getCountyOptions(): Promise<Array<IOptionValue>>;
    /** Loads the options for the record's gender field. */
    getGenderOptions(): Promise<Array<IOptionValue>>;
    /** Loads the options for the record's race/ethnicity field. */
    getRaceOptions(): Promise<Array<IOptionValue>>;
    /** Loads the options for the record's state fields, which the person and vehicle sections share. */
    getStateOptions(): Promise<Array<IOptionValue>>;
    /** Loads the options for the record's vehicle make field. */
    getVehicleMakeOptions(): Promise<Array<IOptionValue>>;
    /** Loads the models belonging to the given make code; a blank or unrecognized code has none. */
    getVehicleModelOptions(makeCode: string): Promise<Array<IOptionValue>>;
    /**
     * Returns the dropped vehicle with its make and model turned from the names they arrived as into the codes
     * the record stores, dropping either if the value lists do not recognize it. Await this before applying the
     * dropzone to the page, so a name with no code never reaches the form.
     */
    resolveVehicleDropzone(dropzone: Dropzone): Promise<Dropzone>;
}

/** Finds the option whose description matches the given name, ignoring case and surrounding whitespace. */
function findByDescription(options: Array<IOptionValue>, name: string): IOptionValue | undefined {
    const match = name.trim().toLowerCase();

    return match ? options.find(option => option.description.toLowerCase() === match) : undefined;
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
            [VehicleDropzoneFields.make]: vehicleSection.make,
            [VehicleDropzoneFields.model]: vehicleSection.model,
            [VehicleDropzoneFields.year]: vehicleSection.year
        });

        return page.set(page.vehicleSection, updatedSection).setDropzone(dropzone);
    }

    async getCountyOptions(): Promise<Array<IOptionValue>> {
        return counties;
    }

    // the genders are the one list the record does not draw from the generated value lists; there are three of
    // them and no code list to export
    async getGenderOptions(): Promise<Array<IOptionValue>> {
        return [
            { value: "M", description: "MALE" },
            { value: "F", description: "FEMALE" },
            { value: "U", description: "UNKNOWN" }
        ];
    }

    async getRaceOptions(): Promise<Array<IOptionValue>> {
        return raceEthnicities;
    }

    async getStateOptions(): Promise<Array<IOptionValue>> {
        return states;
    }

    async getVehicleMakeOptions(): Promise<Array<IOptionValue>> {
        return loadVehicleMakes();
    }

    async getVehicleModelOptions(makeCode: string): Promise<Array<IOptionValue>> {
        return loadVehicleModels(makeCode);
    }

    async resolveVehicleDropzone(dropzone: Dropzone): Promise<Dropzone> {
        const fields = dropzone.getFields();
        const makeField = fields[VehicleDropzoneFields.make];
        const modelField = fields[VehicleDropzoneFields.model];

        // the dropzone carries the names the drop arrived with and no codes; a name the lists do not recognize
        // is cleared rather than carried onto the form, since a make the record cannot resolve is worse than
        // one the user picks themselves
        const make = makeField && findByDescription(await this.getVehicleMakeOptions(), (<IOptionValue>makeField.getValue()).description);
        const model = make && modelField && findByDescription(await this.getVehicleModelOptions(make.value), (<IOptionValue>modelField.getValue()).description);

        return dropzone.setFields({
            ...fields,
            [VehicleDropzoneFields.make]: makeField?.setValue(make ?? { value: "", description: "" }),
            [VehicleDropzoneFields.model]: modelField?.setValue(model ?? { value: "", description: "" })
        });
    }
}
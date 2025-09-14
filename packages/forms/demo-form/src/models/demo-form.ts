import { FieldDropdownModel, FieldModel, FieldType, FormModel, IForm, MaxLengthFieldRule, RequiredFieldRule } from "@forms/core";
import { FirstPageModel } from "./first-page/first-page";
import { HeaderSectionModel } from "./first-page/header-section";
import { PersonSectionModel } from "./first-page/person-section";
//import { VehicleSectionModel } from "./first-page/vehicle-section";
//import { SecondPageModel } from "./second-page/second-page";

export interface IDemoForm extends IForm {
}

export class DemoFormModel extends FormModel {
    constructor(form: IDemoForm) {
        super(form);
    }

    static create(title: string): DemoFormModel {
        const demoForm = FormModel.initialize<DemoFormModel>("demoForm", title);

        const firstPage = FirstPageModel.initialize("firstPage", "First Page");
        const headerSection = HeaderSectionModel.initialize("headerSection", "Header Section");

        const agencyOriField = FieldModel.initialize<FieldType.String>("agencyOriField", "Agency Ori", FieldType.String, [ new RequiredFieldRule(), new MaxLengthFieldRule(0, 9) ]);
        const agencyNameField = FieldModel.initialize<FieldType.String>("agencyNameField", "Agency Name", FieldType.String, [ new RequiredFieldRule() ]);
        const locationField = FieldModel.initialize<FieldType.String>("locationField", "Location", FieldType.String);
        const townshipField = FieldModel.initialize<FieldType.Boolean>("townshipField", "Township", FieldType.Boolean, [ new RequiredFieldRule() ]);
        const countyField = FieldModel.initialize<FieldType.Boolean>("countyField", "County", FieldType.Boolean);
        const cityField = FieldModel.initialize<FieldType.Boolean>("cityField", "City", FieldType.Boolean);

        headerSection.fields.set(agencyOriField.name, agencyOriField);
        headerSection.fields.set(agencyNameField.name, agencyNameField);
        headerSection.fields.set(locationField.name, locationField);
        headerSection.fields.set(townshipField.name, townshipField);
        headerSection.fields.set(countyField.name, countyField);
        headerSection.fields.set(cityField.name, cityField);

        firstPage.sections.set(headerSection.name, headerSection);
 
        const personSection = PersonSectionModel.initialize("personSection", "Person Section");

        const firstNameField = FieldModel.initialize<FieldType.String>("firstNameField", "First Name", FieldType.String);
        const lastNameField = FieldModel.initialize<FieldType.String>("lastNameField", "Last Name", FieldType.String);
        const dateOfBirthField = FieldModel.initialize<FieldType.String>("dateOfBirthField", "Date of Birth", FieldType.String);
        const raceField = FieldDropdownModel.init("raceField", "Race", undefined, [
            { code: "A", description: "Asian" },
            { code: "B", description: "Black or African American" },
            { code: "I", description: "American Indian or Alaska Native" },
            { code: "P", description: "Native Hawaiian or Other Pacific Islander" },
            { code: "W", description: "White" },
            { code: "U", description: "Unknown" }
        ], 
        [ new RequiredFieldRule() ]);

        personSection.fields.set(firstNameField.name, firstNameField);
        personSection.fields.set(lastNameField.name, lastNameField);
        personSection.fields.set(dateOfBirthField.name, dateOfBirthField);
        personSection.fields.set(raceField.name, raceField);

        firstPage.sections.set(personSection.name, personSection);

/*        const vehicleSection = VehicleSectionModel.initialize("vehicleSection", "Vehicle Section");

        const vehicleYearField = FieldModel.initialize<FieldType.Number>("vehicleYearField", "Vehicle Year", FieldType.Number);
        const vehicleMakeField = FieldModel.initialize<FieldType.String>("vehicleMakeField", "Vehicle Make", FieldType.String);
        const vehicleModelField = FieldModel.initialize<FieldType.String>("vehicleModelField", "Vehicle Model", FieldType.String);
        const vehicleColorField = FieldModel.initialize<FieldType.String>("vehicleColorField", "Vehicle Color", FieldType.String);

        vehicleSection.fields.set(vehicleYearField.name, vehicleYearField);
        vehicleSection.fields.set(vehicleMakeField.name, vehicleMakeField);
        vehicleSection.fields.set(vehicleModelField.name, vehicleModelField);
        vehicleSection.fields.set(vehicleColorField.name, vehicleColorField);

        firstPage.sections.set(vehicleSection.name, vehicleSection); */

        demoForm.pages.set(firstPage.name, firstPage);
        return demoForm;
    }
}

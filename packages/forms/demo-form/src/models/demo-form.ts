import { FieldModel, FieldType, FormModel, IForm, MaxLengthFieldRule, RequiredFieldRule } from "@forms/core";
import { FirstPageModel } from "./first-page/first-page";
import { HeaderSectionModel } from "./first-page/header-section";
import { PersonSectionModel } from "./first-page/person-section";
import { VehicleSectionModel } from "./first-page/vehicle-section";
import { SecondPageModel } from "./second-page/second-page";
import { HeaderSectionModel as SecondPageHeaderSectionModel } from "./second-page/header-section";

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

        const agencyOriField: FieldModel<FieldType.String> = FieldModel.initialize<FieldType.String>("agencyOri", "Agency Ori", FieldType.String, [ new RequiredFieldRule(), new MaxLengthFieldRule(0, 9) ]);
        const agencyNameField: FieldModel<FieldType.String> = FieldModel.initialize<FieldType.String>("agencyName", "Agency Name", FieldType.String, [ new RequiredFieldRule() ]);
        const locationField: FieldModel<FieldType.String> = FieldModel.initialize<FieldType.String>("location", "Location", FieldType.String);
        const townshipField: FieldModel<FieldType.Boolean> = FieldModel.initialize<FieldType.Boolean>("township", "Township", FieldType.Boolean, [ new RequiredFieldRule() ]);
        const countyField: FieldModel<FieldType.Boolean> = FieldModel.initialize<FieldType.Boolean>("county", "County", FieldType.Boolean);
        const cityField: FieldModel<FieldType.Boolean> = FieldModel.initialize<FieldType.Boolean>("city", "City", FieldType.Boolean);

        headerSection.fields.set(agencyOriField.name, agencyOriField);
        headerSection.fields.set(agencyNameField.name, agencyNameField);
        headerSection.fields.set(locationField.name, locationField);
        headerSection.fields.set(townshipField.name, townshipField);
        headerSection.fields.set(countyField.name, countyField);
        headerSection.fields.set(cityField.name, cityField);

        firstPage.sections.set(headerSection.name, headerSection);
 
        const personSection = PersonSectionModel.initialize("personSection", "Person Section");

        const firstNameField: FieldModel<FieldType.String> = FieldModel.initialize<FieldType.String>("firstName", "First Name", FieldType.String);
        const lastNameField: FieldModel<FieldType.String> = FieldModel.initialize<FieldType.String>("lastName", "Last Name", FieldType.String);
        const dateOfBirthField: FieldModel<FieldType.String> = FieldModel.initialize<FieldType.String>("dateOfBirth", "Date of Birth", FieldType.String);
        const raceField: FieldModel<FieldType.Dropdown> = FieldModel.initialize<FieldType.Dropdown>(
            "race", 
            "Race", 
            FieldType.Dropdown,
            [ new RequiredFieldRule() ], 
            undefined, 
            [
                { code: "A", description: "Asian" },
                { code: "B", description: "Black or African American" },
                { code: "I", description: "American Indian or Alaska Native" },
                { code: "P", description: "Native Hawaiian or Other Pacific Islander" },
                { code: "W", description: "White" },
                { code: "U", description: "Unknown" }
            ]
        );

        personSection.fields.set(firstNameField.name, firstNameField);
        personSection.fields.set(lastNameField.name, lastNameField);
        personSection.fields.set(dateOfBirthField.name, dateOfBirthField);
        personSection.fields.set(raceField.name, raceField);

        firstPage.sections.set(personSection.name, personSection);

        const vehicleSection = VehicleSectionModel.initialize("vehicleSection", "Vehicle Section");

        const vehicleYearField: FieldModel<FieldType.Number> = FieldModel.initialize<FieldType.Number>("vehicleYear", "Vehicle Year", FieldType.Number);
        const vehicleModelField: FieldModel<FieldType.Dropdown> = FieldModel.initialize<FieldType.Dropdown>(
            "vehicleModel", 
            "Vehicle Model", 
            FieldType.Dropdown,
            [],
            undefined,
            [
                { code: "1", description: "Model 1", parentCode: "1" },
                { code: "2", description: "Model 2", parentCode: "2" },
                { code: "3", description: "Model 3", parentCode: "3" }
            ]
        );
        const vehicleMakeField: FieldModel<FieldType.Dropdown> = FieldModel.initialize<FieldType.Dropdown>(
            "vehicleMake", 
            "Vehicle Make", 
            FieldType.Dropdown,
            [],
            vehicleModelField.id, 
            [
                { code: "1", description: "Make 1" },
                { code: "2", description: "Make 2" },
                { code: "3", description: "Make 3" }
            ]
        );

        const vehicleColorField: FieldModel<FieldType.String> = FieldModel.initialize<FieldType.String>("vehicleColor", "Vehicle Color", FieldType.String);

        vehicleSection.fields.set(vehicleYearField.name, vehicleYearField);
        vehicleSection.fields.set(vehicleMakeField.name, vehicleMakeField);
        vehicleSection.fields.set(vehicleModelField.name, vehicleModelField);
        vehicleSection.fields.set(vehicleColorField.name, vehicleColorField);

        firstPage.sections.set(vehicleSection.name, vehicleSection);

        demoForm.pages.set(firstPage.name, firstPage);

        const secondPage = SecondPageModel.initialize("secondPage", "Second Page");
        const secondPageHeaderSection = SecondPageHeaderSectionModel.initialize("headerSection", "Header Section");

        const agencyOriField2: FieldModel<FieldType.String> = FieldModel.initialize<FieldType.String>("agencyOri", "Agency Ori", FieldType.String, [ new RequiredFieldRule(), new MaxLengthFieldRule(0, 9) ]);
        const agencyNameField2: FieldModel<FieldType.String> = FieldModel.initialize<FieldType.String>("agencyName", "Agency Name", FieldType.String, [ new RequiredFieldRule() ]);

        secondPageHeaderSection.fields.set(agencyOriField2.name, agencyOriField2);
        secondPageHeaderSection.fields.set(agencyNameField2.name, agencyNameField2);

        secondPage.sections.set(secondPageHeaderSection.name, secondPageHeaderSection);
        demoForm.pages.set(secondPage.name, secondPage);
        
        return demoForm;
    }
}

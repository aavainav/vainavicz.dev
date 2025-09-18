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

        headerSection.fields.push(agencyOriField);
        headerSection.fields.push(agencyNameField);
        headerSection.fields.push(locationField);
        headerSection.fields.push(townshipField);
        headerSection.fields.push(countyField);
        headerSection.fields.push(cityField);

        firstPage.sections.push(headerSection);
 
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

        personSection.fields.push(firstNameField);
        personSection.fields.push(lastNameField);
        personSection.fields.push(dateOfBirthField);
        personSection.fields.push(raceField);

        firstPage.sections.push(personSection);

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

        vehicleSection.fields.push(vehicleYearField);
        vehicleSection.fields.push(vehicleMakeField);
        vehicleSection.fields.push(vehicleModelField);
        vehicleSection.fields.push(vehicleColorField);

        firstPage.sections.push(vehicleSection);

        demoForm.pages.push(firstPage);

        const secondPage = SecondPageModel.initialize("secondPage", "Second Page");
        const secondPageHeaderSection = SecondPageHeaderSectionModel.initialize("headerSection", "Header Section");

        const agencyOriField2: FieldModel<FieldType.String> = FieldModel.initialize<FieldType.String>("agencyOri", "Agency Ori", FieldType.String, [ new RequiredFieldRule(), new MaxLengthFieldRule(0, 9) ]);
        const agencyNameField2: FieldModel<FieldType.String> = FieldModel.initialize<FieldType.String>("agencyName", "Agency Name", FieldType.String, [ new RequiredFieldRule() ]);

        secondPageHeaderSection.fields.push(agencyOriField2);
        secondPageHeaderSection.fields.push(agencyNameField2);

        secondPage.sections.push(secondPageHeaderSection);
        demoForm.pages.push(secondPage);

        return demoForm;
    }
}

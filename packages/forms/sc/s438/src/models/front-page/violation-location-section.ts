import { 
    FieldModel, 
    FieldType,
    ISection,
    SectionModel } from "@forms/core";

export interface IViolationLocationSection extends ISection {
}

export class ViolationLocationSectionModel extends SectionModel implements IViolationLocationSection {
    constructor(section: IViolationLocationSection) {
        super(section);
    }

    get path(): string {
        return "demoForm.pages.firstPage.sections.violationLocationSection";
    }

    get location(): FieldModel<FieldType.String> {
        return this.fields.location as FieldModel<FieldType.String>;
    }

    get county(): FieldModel<FieldType.String> {
        return this.fields.county as FieldModel<FieldType.String>;
    }

    get latitude(): FieldModel<FieldType.String> {
        return this.fields.latitude as FieldModel<FieldType.String>;
    }

    get longitude(): FieldModel<FieldType.String> {
        return this.fields.longitude as FieldModel<FieldType.String>;
    }

    get city(): FieldModel<FieldType.String> {
        return this.fields.city as FieldModel<FieldType.String>;
    }

    static create(title: string): ViolationLocationSectionModel {
        return SectionModel.initialize<ViolationLocationSectionModel>(
            ViolationLocationSectionModel,
            {
                title,
                fields: {
                    location: FieldModel.initialize<FieldType.String>({ title: "Violation Location", type: FieldType.String }),
                    county: FieldModel.initialize<FieldType.String>({ title: "County", type: FieldType.String }),
                    latitude: FieldModel.initialize<FieldType.String>({ title: "Lat", type: FieldType.String }),
                    longitude: FieldModel.initialize<FieldType.String>({ title: "Long", type: FieldType.String }),
                    city: FieldModel.initialize<FieldType.String>({ title: "City", type: FieldType.String })
                }
            }
        );
    }
} 
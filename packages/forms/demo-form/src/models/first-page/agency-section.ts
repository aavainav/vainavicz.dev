import { ISection, FieldDefinition, FormModel, NumberFieldModel, SectionModel, StringFieldModel } from "@forms/core";
import { DemoFormSchema } from "../demo-form-schema";

export interface IAgencySection extends ISection {
    readonly agencyName: FieldDefinition<StringFieldModel>;
    readonly agencyOri: FieldDefinition<StringFieldModel>;
    readonly agencyCode: FieldDefinition<NumberFieldModel>;
    readonly agencyAddress: FieldDefinition<StringFieldModel>;
}


export interface IAgencySectionModel extends IAgencySection {
    readonly agencyName: FieldDefinition<StringFieldModel>;
    readonly agencyOri: FieldDefinition<StringFieldModel>;
    readonly agencyCode: FieldDefinition<NumberFieldModel>;
    readonly agencyAddress: FieldDefinition<StringFieldModel>;
}

export class AgencySectionModel extends SectionModel implements IAgencySectionModel {
    private schema: DemoFormSchema = FormModel.getSchema<DemoFormSchema>("demo-form-schema");

    readonly agencyName: FieldDefinition<StringFieldModel> = this.schema.agencyNameField;
    readonly agencyOri: FieldDefinition<StringFieldModel> = this.schema.agencyOriField;
    readonly agencyCode: FieldDefinition<NumberFieldModel> = this.schema.agencyCodeField;
    readonly agencyAddress: FieldDefinition<StringFieldModel> = this.schema.agencyAddressField;
}
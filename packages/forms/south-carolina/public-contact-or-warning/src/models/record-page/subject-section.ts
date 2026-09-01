import { ISection, FieldDefinition, FormModel, SectionModel, StringFieldModel } from "@forms/core";
import { PublicContactOrWarningFormSchema } from "../public-contact-or-warning-form-schema";

export interface ISubjectSection extends ISection {
}

export interface ISubjectSectionModel extends ISubjectSection {
}

/** Represents the model for the subject section (the person contacted) of the public contact/warning record. */
export class SubjectSectionModel extends SectionModel implements ISubjectSectionModel {
    private schema: PublicContactOrWarningFormSchema = FormModel.getSchema<PublicContactOrWarningFormSchema>(PublicContactOrWarningFormSchema);

    public readonly firstName: FieldDefinition<StringFieldModel> = this.schema.subjectFields.subjectFirstName;
    public readonly middleInitial: FieldDefinition<StringFieldModel> = this.schema.subjectFields.subjectMiddleInitial;
    public readonly lastName: FieldDefinition<StringFieldModel> = this.schema.subjectFields.subjectLastName;
    public readonly licensedState: FieldDefinition<StringFieldModel> = this.schema.subjectFields.subjectLicensedState;
    public readonly driverLicenseNumber: FieldDefinition<StringFieldModel> = this.schema.subjectFields.subjectDriverLicenseNumber;
    public readonly race: FieldDefinition<StringFieldModel> = this.schema.subjectFields.subjectRace;
    public readonly gender: FieldDefinition<StringFieldModel> = this.schema.subjectFields.subjectGender;
    public readonly dateOfBirth: FieldDefinition<StringFieldModel> = this.schema.subjectFields.subjectDateOfBirth;
    public readonly latitude: FieldDefinition<StringFieldModel> = this.schema.subjectFields.subjectLatitude;
    public readonly longitude: FieldDefinition<StringFieldModel> = this.schema.subjectFields.subjectLongitude;

    public getFirstName(): StringFieldModel { return this.get<StringFieldModel>(this.firstName); }
    public getMiddleInitial(): StringFieldModel { return this.get<StringFieldModel>(this.middleInitial); }
    public getLastName(): StringFieldModel { return this.get<StringFieldModel>(this.lastName); }
    public getLicensedState(): StringFieldModel { return this.get<StringFieldModel>(this.licensedState); }
    public getDriverLicenseNumber(): StringFieldModel { return this.get<StringFieldModel>(this.driverLicenseNumber); }
    public getRace(): StringFieldModel { return this.get<StringFieldModel>(this.race); }
    public getGender(): StringFieldModel { return this.get<StringFieldModel>(this.gender); }
    public getDateOfBirth(): StringFieldModel { return this.get<StringFieldModel>(this.dateOfBirth); }
    public getLatitude(): StringFieldModel { return this.get<StringFieldModel>(this.latitude); }
    public getLongitude(): StringFieldModel { return this.get<StringFieldModel>(this.longitude); }
}

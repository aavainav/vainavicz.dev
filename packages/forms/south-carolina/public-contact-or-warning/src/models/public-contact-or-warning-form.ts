import { ICitation, IForm, FormModel, PageCollection, PageDefinition } from "@forms/core";
import { PublicContactOrWarningFormSchema } from "./public-contact-or-warning-form-schema";
import { RecordPageModel } from "./record-page/record-page";

export interface IPublicContactOrWarningForm extends IForm {
}

export interface IPublicContactOrWarningFormModel extends IPublicContactOrWarningForm {
    readonly recordPage: PageDefinition<RecordPageModel>;
}

/** Represents the model for South Carolina Form 432 - Public Contact / Warning. */
export class PublicContactOrWarningFormModel extends FormModel implements IPublicContactOrWarningFormModel {
    public readonly type: "none" = "none";

    private schema: PublicContactOrWarningFormSchema = FormModel.getSchema<PublicContactOrWarningFormSchema>(PublicContactOrWarningFormSchema);
    public readonly recordPage: PageDefinition<RecordPageModel> = this.schema.recordPage;

    public async initialize(): Promise<this> {
        const form = await super.initialize();
        return form.addRuleCollection(this.schema.ruleCollection);
    }

    /** Retrieves the collection of record pages for the form. */
    public getRecordPageCollection(): PageCollection {
        return this.get<PageCollection>(this.recordPage);
    }

    /**
     * Populates the record's agency, subject, stop, and vehicle sections from the given citation-shaped data.
     * `ICitation` is the cross-state citation data shape (e.g. from a CAD/RMS integration) and has no counterpart
     * for this form's route/officer/nature-of-contact/primary-reason/searches fields, so only the fields with a
     * genuine match are applied; each is guarded so untouched fields keep their defaults.
     */
    public populate(data: ICitation): this {
        let page = this.getRecordPageCollection().getFirstPage<RecordPageModel>();

        if (data.agencyName !== undefined) {
            let agency = page.getAgencySection();
            agency = agency.set(agency.agencyName, agency.getAgencyName().setValue(data.agencyName));
            page = page.set(page.agencySection, agency);
        }

        let subject = page.getSubjectSection();
        if (data.violatorFirstName !== undefined) {
            subject = subject.set(subject.firstName, subject.getFirstName().setValue(data.violatorFirstName));
        }

        if (data.violatorMiddleName !== undefined) {
            subject = subject.set(subject.middleInitial, subject.getMiddleInitial().setValue(data.violatorMiddleName));
        }

        if (data.violatorLastName !== undefined) {
            subject = subject.set(subject.lastName, subject.getLastName().setValue(data.violatorLastName));
        }

        if (data.violatorDateOfBirth !== undefined) {
            subject = subject.set(subject.dateOfBirth, subject.getDateOfBirth().setValue(data.violatorDateOfBirth));
        }

        if (data.violatorGender !== undefined) {
            subject = subject.set(subject.gender, subject.getGender().setValue(data.violatorGender));
        }

        page = page.set(page.subjectSection, subject);

        if (data.issuedDate !== undefined || data.issuedTime !== undefined) {
            let stop = page.getStopSection();
            if (data.issuedDate !== undefined) {
                stop = stop.set(stop.date, stop.getDate().setValue(data.issuedDate));
            }

            if (data.issuedTime !== undefined) {
                stop = stop.set(stop.time, stop.getTime().setValue(data.issuedTime));
            }

            page = page.set(page.stopSection, stop);
        }

        if (data.vehicleMake !== undefined || data.vehicleYear !== undefined) {
            let vehicle = page.getVehicleSection();
            if (data.vehicleMake !== undefined) {
                vehicle = vehicle.set(vehicle.make, vehicle.getMake().setValue(data.vehicleMake));
            }

            if (data.vehicleYear !== undefined) {
                vehicle = vehicle.set(vehicle.year, vehicle.getYear().setValue(data.vehicleYear));
            }

            page = page.set(page.vehicleSection, vehicle);
        }

        const updatedCollection = this.getRecordPageCollection().replace(0, page);
        return this.set(this.recordPage, updatedCollection);
    }
}

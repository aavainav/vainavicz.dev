import { ICitation, IForm, CitationForm, FormModel, PageDefinition, PageCollection } from "@forms/core";
import { S438FormSchema } from "./s438-form-schema";
import { FrontPageModel } from "./front-page/front-page";
import { NoticePageModel } from "./notice-page/notice-page";

export interface IS438Form extends IForm {
}

export interface IS438FormModel extends IS438Form {
    readonly frontPage: PageDefinition<FrontPageModel>;
    readonly noticePage: PageDefinition<NoticePageModel>;
}

/** Represents the S438 form model, providing access to its schema and its front and notice pages. */
export class S438FormModel extends CitationForm implements IS438Form {
    private schema: S438FormSchema = FormModel.getSchema<S438FormSchema>(S438FormSchema);
    public readonly frontPage: PageDefinition<FrontPageModel> = this.schema.frontPage;
    public readonly noticePage: PageDefinition<NoticePageModel> = this.schema.noticePage;

    public async initialize(): Promise<this> {
        const form = await super.initialize();
        return form.addRuleCollection(this.schema.ruleCollection);
    }

    /** Retrieves the collection of front pages for the form. */
    public getFrontPageCollection(): PageCollection {
        return this.get<PageCollection>(this.frontPage);
    }

    /** Retrieves the collection of notice pages for the form. */
    public getNoticePageCollection(): PageCollection {
        return this.get<PageCollection>(this.noticePage);
    }

    /** Retrieves the citation data associated with the form. */
    public getCitationData(): ICitation {
        throw new Error("Method not implemented.");
    }

    /**
     * Populates the front page's violator, owner, vehicle, violation and footer sections from the given citation
     * data. This is necessarily a partial projection: `ICitation` models violations as an array and covers fields
     * (e.g. vehicle model/color) that this form's schema has no counterpart for, so only the first violation and
     * the fields with a matching S438 field are applied.
     */
    public populate(data: ICitation): this {
        let page = this.getFrontPageCollection().getFirstPage<FrontPageModel>();

        let violator = page.getViolatorSection();
        if (data.violatorFirstName !== undefined) {
            violator = violator.set(violator.firstName, violator.getFirstName().setValue(data.violatorFirstName));
        }
        if (data.violatorLastName !== undefined) {
            violator = violator.set(violator.lastName, violator.getLastName().setValue(data.violatorLastName));
        }
        if (data.violatorMiddleName !== undefined) {
            violator = violator.set(violator.middleName, violator.getMiddleName().setValue(data.violatorMiddleName));
        }
        if (data.violatorDateOfBirth !== undefined) {
            violator = violator.set(violator.dateOfBirth, violator.getDateOfBirth().setValue(data.violatorDateOfBirth));
        }
        if (data.violatorGender !== undefined) {
            violator = violator.set(violator.sex, violator.getSex().setValue(data.violatorGender));
        }
        if (data.violatorStreet !== undefined) {
            violator = violator.set(violator.streetAddress, violator.getStreetAddress().setValue(data.violatorStreet));
        }
        if (data.violatorCity !== undefined) {
            violator = violator.set(violator.city, violator.getCity().setValue(data.violatorCity));
        }
        if (data.violatorState !== undefined) {
            violator = violator.set(violator.state, violator.getState().setValue(data.violatorState));
        }
        if (data.violatorZip !== undefined) {
            violator = violator.set(violator.zipCode, violator.getZipCode().setValue(data.violatorZip));
        }
        page = page.set(page.violatorSection, violator);

        if (data.ownerFirstName !== undefined || data.ownerLastName !== undefined) {
            let owner = page.getOwnerSection();
            if (data.ownerFirstName !== undefined) {
                owner = owner.set(owner.firstName, owner.getFirstName().setValue(data.ownerFirstName));
            }
            if (data.ownerMiddleName !== undefined) {
                owner = owner.set(owner.middleName, owner.getMiddleName().setValue(data.ownerMiddleName));
            }
            if (data.ownerLastName !== undefined) {
                owner = owner.set(owner.lastName, owner.getLastName().setValue(data.ownerLastName));
            }
            if (data.ownerStreet !== undefined) {
                owner = owner.set(owner.streetAddress, owner.getStreetAddress().setValue(data.ownerStreet));
            }
            if (data.ownerCity !== undefined) {
                owner = owner.set(owner.city, owner.getCity().setValue(data.ownerCity));
            }
            if (data.ownerState !== undefined) {
                owner = owner.set(owner.state, owner.getState().setValue(data.ownerState));
            }
            if (data.ownerZip !== undefined) {
                owner = owner.set(owner.zipCode, owner.getZipCode().setValue(data.ownerZip));
            }
            page = page.set(page.ownerSection, owner);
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

        const firstViolation = data.violations?.[0];
        if (firstViolation) {
            let violation = page.getViolationSection();
            if (firstViolation.code !== undefined) {
                violation = violation.set(violation.sectionNumber, violation.getSectionNumber().setValue(firstViolation.code));
            }
            if (firstViolation.description !== undefined) {
                violation = violation.set(violation.description, violation.getDescription().setValue(firstViolation.description));
            }
            page = page.set(page.violationSection, violation);

            if (firstViolation.ticketNumber !== undefined) {
                let footer = page.getFooterSection();
                footer = footer.set(footer.ticketNumber, footer.getTicketNumber().setValue(firstViolation.ticketNumber));
                page = page.set(page.footerSection, footer);
            }
        }

        const updatedCollection = this.getFrontPageCollection().replace(0, page);
        return this.set(this.frontPage, updatedCollection);
    }

    /** Sets the date of violation in the citation form. */
    public setDateOfViolation(): void {
        // TODO: Move date formatting to a utility function
        const date = new Date();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const year = date.getFullYear();
        const formattedDate = `${month}/${day}/${year}`;
        const violationDateField = this.getFirstField(this.schema.violationFields.violationDateOfViolation);

        violationDateField.setIsEnabled(false);
        violationDateField.setValue(formattedDate);
    }

    /** Sets the time of violation in the citation form. */
    public setTimeOfViolation(): void {
        this.getFirstField(this.schema.violationFields.violationTimeOfViolation).setValue(new Date().toLocaleTimeString());
    }

    /** Sets the issued date in the citation form. */
    public setIssuedDate(): void {
    }

    /** Sets the issued time in the citation form. */
    public setIssuedTime(): void {
    }

    /** Sets the ticket number in the citation form. */
    public setTicketNumber(): void {
        const ticketNumberField = this.getFirstField(this.schema.footerFields.footerTicketNumber);

        ticketNumberField.setIsEnabled(false);
        ticketNumberField.setValue("20250000000000");
    }
}

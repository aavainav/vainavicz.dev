import { IForm, FormModel, FormType } from "./form";
import { ICitation } from "../mapping/data/citation";

/** Defines the citation form. */
export interface ICitationForm extends IForm {
    /** Gets the mapped citation data. */
    getCitationData(): ICitation;
    /** Populate the citation form with the provided data. */
    populate(data: ICitation): this;
    /** Sets the date of violation. */
    setDateOfViolation(): void;
    /** Sets the time of violation. */
    setTimeOfViolation(): void;
    /** Sets the date the citation was issued. */
    setIssuedDate(): void;
    /** Sets the time the citation was issued. */
    setIssuedTime(): void;
    /** Sets the ticket number for the citation. */
    setTicketNumber(): void;
}

/** Represents an abstract base class for a citation form. */
export abstract class CitationForm extends FormModel implements ICitationForm {
    readonly type: FormType = "citation";

    public async initialize(): Promise<this> {
        const form = await super.initialize();

        form.setDateOfViolation();
        form.setTicketNumber();

        return form;
    }

    abstract getCitationData(): ICitation;
    abstract populate(data: ICitation): this;
    abstract setDateOfViolation(): void;
    abstract setTimeOfViolation(): void;
    abstract setIssuedDate(): void;
    abstract setIssuedTime(): void;
    abstract setTicketNumber(): void;
}

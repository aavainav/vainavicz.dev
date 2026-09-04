import { IForm, FormModel, FormType } from "./form";

/** Defines the citation form. */
export interface ICitationForm extends IForm {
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

    abstract setDateOfViolation(): void;
    abstract setTimeOfViolation(): void;
    abstract setIssuedDate(): void;
    abstract setIssuedTime(): void;
    abstract setTicketNumber(): void;
}

import { FormModel, IForm, TFormType } from "./form";
import { ICitation } from "../mapping/data/citation";

export interface ICitationForm extends IForm {
    getCitationData(): ICitation;

    setDateOfViolation(): void;
    setTimeOfViolation(): void;
    setIssuedDate(): void;
    setIssuedTime(): void;
    setTicketNumber(): void;
}

/** Represents an abstract base class for a citation form. */
export abstract class CitationForm extends FormModel implements ICitationForm {
    readonly type: TFormType = "citation";

    public async initialize(): Promise<this> {
        const form = await super.initialize();

        form.setDateOfViolation();
        form.setTicketNumber();

        return form;
    }

    abstract getCitationData(): ICitation;
    abstract setDateOfViolation(): void;
    abstract setTimeOfViolation(): void;
    abstract setIssuedDate(): void;
    abstract setIssuedTime(): void;
    abstract setTicketNumber(): void;
}

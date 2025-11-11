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

/**
 * Represents an abstract base class for a citation form, extending the `FormModel` class
 * and implementing the `ICitationForm` interface. This class provides a structure for
 * handling citation-related data and operations.
 *
 * @abstract
 * @extends FormModel
 * @implements ICitationForm
 */
export abstract class CitationForm extends FormModel implements ICitationForm {
    readonly type: TFormType = "citation";

    /**
     * Initializes the citation form by performing any necessary setup.
     * Calls the parent class's `initialize` method to ensure proper initialization.
     *
     * @returns A promise that resolves when the initialization is complete.
     */
    public async initialize(): Promise<void> {
        await super.initialize();

        this.setDateOfViolation();
        this.setTicketNumber();
    }

    /**
     * Retrieves the citation data associated with the form.
     *
     * @returns {ICitation} The citation data object.
     */
    abstract getCitationData(): ICitation;

    /**
     * Sets the date of the violation in the citation form.
     */
    abstract setDateOfViolation(): void;

    /**
     * Sets the time of the violation in the citation form.
     */
    abstract setTimeOfViolation(): void;

    /**
     * Sets the issued date in the citation form.
     */
    abstract setIssuedDate(): void;

    /**
     * Sets the issued time in the citation form.
     */
    abstract setIssuedTime(): void;

    /**
     * Sets the ticket number in the citation form.
     */
    abstract setTicketNumber(): void;
}
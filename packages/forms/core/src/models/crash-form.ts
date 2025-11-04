import { FormModel, IForm, TFormType } from "./form";
import { ICrash } from "../mapping/data/crash";

export interface ICrashForm extends IForm {
    getCrashData(): ICrash;
    
    setCrashNumber(): void;
    setDateOfCrash(): void;
    setTimeOfCrash(): void;
}

/**
 * Represents an abstract model for a crash form, extending the base `FormModel` class
 * and implementing the `ICrashForm` interface. This class provides a structure for
 * handling crash-related data and operations.
 *
 * @abstract
 * @extends FormModel
 * @implements ICrashForm
 */
export abstract class CrashForm extends FormModel implements ICrashForm {
    readonly type: TFormType = "crash";

    /**
     * Retrieves the crash data associated with the form.
     *
     * @returns {ICrash} The crash data object.
     */
    abstract getCrashData(): ICrash;

    /**
     * Sets the crash number in the crash form.
     */
    abstract setCrashNumber(): void;

    /**
     * Sets the date of the crash in the crash form.
     */
    abstract setDateOfCrash(): void;

    /**
     * Sets the time of the crash in the crash form.
     */
    abstract setTimeOfCrash(): void;
}
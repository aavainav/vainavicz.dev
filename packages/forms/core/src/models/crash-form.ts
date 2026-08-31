import { IForm, FormModel, FormType } from "./form";
import { ICrash } from "../mapping/data/crash";

/** Defines the crash form. */
export interface ICrashForm extends IForm {
    /** Gets the mapped crash data. */
    getCrashData(): ICrash;

    /** Sets the crash number. */
    setCrashNumber(): void;
    /** Sets the date of the crash. */
    setDateOfCrash(): void;
    /** Sets the time of the crash. */
    setTimeOfCrash(): void;
}

/** Represents an abstract base class for a crash form. */
export abstract class CrashForm extends FormModel implements ICrashForm {
    readonly type: FormType = "crash";

    abstract getCrashData(): ICrash;
    abstract setCrashNumber(): void;
    abstract setDateOfCrash(): void;
    abstract setTimeOfCrash(): void;
}

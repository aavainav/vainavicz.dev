import { FormModel, IForm, TFormType } from "./form";
import { ICrash } from "../mapping/data/crash";

export interface ICrashForm extends IForm {
    getCrashData(): ICrash;

    setCrashNumber(): void;
    setDateOfCrash(): void;
    setTimeOfCrash(): void;
}

/** Represents an abstract base class for a crash form. */
export abstract class CrashForm extends FormModel implements ICrashForm {
    readonly type: TFormType = "crash";

    abstract getCrashData(): ICrash;
    abstract setCrashNumber(): void;
    abstract setDateOfCrash(): void;
    abstract setTimeOfCrash(): void;
}

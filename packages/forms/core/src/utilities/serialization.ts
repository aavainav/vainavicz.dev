import { FormModel } from "../models/form";

export function serializeFormData(form: FormModel): string {
    // Implementation of serialization logic
    return JSON.stringify(form);
}
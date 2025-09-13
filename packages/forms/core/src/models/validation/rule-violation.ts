import { IField } from "../field";

export interface IRuleViolation {
    readonly field: IField<any>;
    readonly message: string;
}
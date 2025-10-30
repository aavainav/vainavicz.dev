import { IForm } from "../../models/form";
import { IRule } from "./rule";
import { IRuleViolation } from "./rule-violation";

export interface IRulesCollection {
    [key: string]: IRule;
}

export interface IRulesManager {
    readonly form: IForm;
    readonly violations: Array<IRuleViolation>;
    readonly rules: Array<IRule>;

    //addViolations(violations: Array<IRuleViolation>): void;
    //clearViolations(): void;
    //getViolations(): Array<IRuleViolation>;
    //getViolationsByFieldId(id: string): Array<IRuleViolation>;
    //hasViolations(field: IField<any>): boolean;
    validate(): void;
    //verify(field: IField<any>, violations: Array<IRuleViolation>): void;
}

/**
 * The `RulesManager` class is responsible for managing validation rules and their associated violations
 * for a given form. It provides methods to validate fields, manage rule violations, and interact with
 * the form's structure.
 *
 * @implements {IRulesManager}
 */
export default class RulesManager implements IRulesManager {
    readonly form: IForm;
    readonly violations: Array<IRuleViolation>;
    readonly rules: Array<IRule>;

    /**
     * Initializes a new instance of the RulesManager class.
     *
     * @param form - The form instance to which the rules manager is associated.
     */
    constructor(form: IForm) {
        this.form = form;

        this.violations = [];
        this.rules = [];
    }
/* 
    addViolations(violations: Array<IRuleViolation>): void {
        // Only add violations that do not already exist.
        violations.forEach(violation => {
            const exists = this.violations.some(existing => existing.field.id === violation.field.id);
            if (!exists) {
                this.violations.push(violation);
            }
        });
    }

    clearViolations(): void {
        this.violations.splice(0, this.violations.length);
    }

    getViolations(): Array<IRuleViolation> { 
        return this.violations;
    }

    getViolationsByFieldId(id: string): Array<IRuleViolation> {
        return this.violations
            .filter(violation => violation.field.id === id)
            .sort((a, b) => a.severity - b.severity);
    }

    hasViolations(field: IField<FieldTypeMap[FieldType]>): boolean {
        return this.violations.some(violation => violation.field.id === field.id);
    }
 */
    validate(): void {
        // To be implemented in the future.
    }

    /* verify(field: IField<FieldTypeMap[FieldType]>, violations: Array<IRuleViolation>): void {
        for (let i = this.violations.length - 1; i >= 0; i--) {
            const violation = this.violations[i];
            if (violation.field.id === field.id &&
                !violations.some(newViolation => newViolation.field.id === violation.field.id && newViolation.message === violation.message)) {
                this.violations.splice(i, 1);
            }
        }

        violations.forEach(newViolation => {
            const exists = this.violations.some(existing =>
                existing.field.id === newViolation.field.id && existing.message === newViolation.message);
            if (!exists) {
                this.addViolations([newViolation]);
            }
        });
    } */
}
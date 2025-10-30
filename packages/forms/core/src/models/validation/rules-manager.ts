import { FieldType, FieldTypeMap, IField } from "../../models/field";
import { IForm } from "../../models/form";
import { IRuleViolation } from "./rule-violation";

export interface IRulesManager {
    readonly form: IForm;
    readonly violations: Array<IRuleViolation>;

    addViolations(violations: Array<IRuleViolation>): void;
    clearViolations(): void;
    getViolations(): Array<IRuleViolation>;
    getViolationsByFieldId(id: string): Array<IRuleViolation>;
    hasViolations(field: IField<any>): boolean;
    validate(): void;
    verify(field: IField<any>, violations: Array<IRuleViolation>): void;
}

export default class RulesManager implements IRulesManager {
    readonly form: IForm;
    readonly violations: Array<IRuleViolation>;

    constructor(form: IForm) {
        this.form = form;
        this.violations = [];
    }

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

    validate(): void {
        Object.values(this.form.pages).forEach(page => {
            Object.values(page.sections).forEach(section => {
                Object.values(section.fields).forEach(field => {
                    const fieldViolations = field.rules.flatMap(rule => rule.validate(field));
                    this.addViolations(fieldViolations);
                });
            }); 
        });
    }

    verify(field: IField<FieldTypeMap[FieldType]>, violations: Array<IRuleViolation>): void {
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
    }
}
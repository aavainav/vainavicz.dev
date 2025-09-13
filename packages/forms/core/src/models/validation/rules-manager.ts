import { IField } from "../../models/field";
import FormModel from "../../models/form";
import { IRuleViolation } from "./rule-violation";

export interface IRulesManager {
    readonly form: FormModel;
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
    readonly form: FormModel;
    readonly violations: Array<IRuleViolation>;

    constructor(form: FormModel) {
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
        return this.violations.filter(violation => violation.field.id === id);
    }

    hasViolations(field: IField<any>): boolean {
        return this.violations.some(violation => violation.field.id === field.id);
    }

    validate(): void {
        this.form.pages.forEach(page => {
            page.sections.forEach(section => {
                section.fields.forEach(field => {
                    const fieldViolations = field.rules.flatMap(rule => rule.validate(field));                    
                    this.addViolations(fieldViolations);
                });
            }); 
        });
    }

    verify(field: IField<any>, violations: Array<IRuleViolation>): void {
        if (violations.length === 0) {
            const existing = this.violations.filter(violation => violation.field.id === field.id);
            existing.forEach(violation => {
                const index = this.violations.indexOf(violation);
                if (index !== -1) {
                    this.violations.splice(index, 1);
                }
            });

            return;
        }

        if (violations.length > 0) {
            const existing = this.violations.filter(violation => violation.field.id === field.id);
            
            if (existing.length === 0) {
                this.addViolations(violations);
            } 
        }
    }
}
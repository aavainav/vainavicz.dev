import FormModel from "../../models/form";
import { IRuleViolation } from "./rule-violation";

export interface IRulesManager {
    readonly form: FormModel;
    readonly violations: Array<IRuleViolation>;

    validate(): Array<IRuleViolation>;
}

export default class RulesManager implements IRulesManager {
    readonly form: FormModel;
    readonly violations: Array<IRuleViolation>;

    constructor(form: FormModel) {
        
        this.form = form;
        this.violations = [];
    }

    // TODO: Return all violations found.
    validate(): Array<IRuleViolation> {
        this.form.pages.forEach(page => {
            page.sections.forEach(section => {
                section.fields.forEach(field => {   
                    field.rules.forEach(rule => {
                        const violations = rule.validate(field.value);
                        this.violations.push(...violations);
                    });
                });
            });
        });
        
        return this.violations;
    }
}
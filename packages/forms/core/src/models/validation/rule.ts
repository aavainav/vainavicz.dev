import { IRuleViolation, RuleViolationSeverity } from "./rule-violation";

export interface IRule {
    readonly message: string;
    readonly severity: RuleViolationSeverity
}

export default abstract class RuleModel implements IRule  {
    static readonly defaultMessage: string;
    readonly name: string;
    readonly message: string;
    readonly severity: RuleViolationSeverity;

    constructor(name: string, message?: string, severity?: RuleViolationSeverity) {
        this.name = name;
        // TODO: 'The field is invalid' doesn't sound like a good default message.
        this.message = message ?? "The field is invalid";
        this.severity = severity ?? RuleViolationSeverity.Error;
    }

    abstract validate(value: any): Array<IRuleViolation>;
}
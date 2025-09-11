import { IRuleViolation } from "./rule-violation";

export interface IRule {
    
    readonly message: string;
}

export default abstract class RuleModel implements IRule  {
    abstract readonly defaultMessage: string;
    readonly message: string;

    constructor(message?: string) {
        // TODO: Should I check if message is null or undefined? 'The field is invalid' doesn't sound like a good default message.
        this.message = message ?? "The field is invalid";
    }

    abstract validate(value: any): Array<IRuleViolation>;
}
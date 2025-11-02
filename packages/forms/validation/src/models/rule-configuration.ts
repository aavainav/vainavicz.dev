// TODO: Better way than an enum for rule types?
export enum RuleType {
    maxLengthRule = "max_length_rule",
    requiredRule = "required_rule"
}

export interface IRuleConfiguration {
    type: RuleType;
    [key: string]: any;
}

export class RuleConfiguration implements IRuleConfiguration {
    constructor(public type: RuleType, public params: { [key: string]: any } = {}) {

    }
}
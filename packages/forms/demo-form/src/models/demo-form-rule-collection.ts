import { RuleCollection, MaxLengthFieldRule } from "@forms/core";

export class DemoFormRuleCollection extends RuleCollection {
    constructor() {
        super(DemoFormRuleCollection.getRules());
    }

    private static getRules(): Array<MaxLengthFieldRule> {
        return [
            new MaxLengthFieldRule(10, 30, "Field cannot exceed 10 characters."),
            new MaxLengthFieldRule(20, 30, "Field cannot exceed 20 characters."),
        ];
    }
}
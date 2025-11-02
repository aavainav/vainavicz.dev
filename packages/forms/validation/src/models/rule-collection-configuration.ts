import { IField } from "@forms/core";
import { IRuleConfiguration } from "./rule-configuration";

export interface IRuleCollectionConfiguration {
    field: IField;
    rules: Array<IRuleConfiguration>;
}

export class RuleCollectionConfiguration implements IRuleCollectionConfiguration {
    field: IField;
    rules: Array<IRuleConfiguration>;
    
    
}
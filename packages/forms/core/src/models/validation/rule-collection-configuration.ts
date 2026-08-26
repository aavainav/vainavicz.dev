export interface IRuleConfiguration<TParams = Record<string, any>> {
    type: string;
    parameters: TParams;
}

export interface IRuleCollectionConfiguration {
    field: string;
    rules: Array<IRuleConfiguration>;
}

import { IEthosResponse } from "./response";

/** Defines the model for a code list, which contains a collection of code list values. */
export interface ICodeList {
    readonly name: string;
    readonly description: string;
    readonly disabled: boolean;
    readonly parentCodeListId: number;
    readonly formId?: number;
    readonly metadata: object;
    readonly codeListValues: Array<ICodeListValue>;
}

/** Defines the model for a code list value. */
export interface ICodeListValue {
    readonly codeListId: number;
    readonly name: string;
    readonly value: string;
    readonly parentCodeListValueId?: number;
    readonly disabled: boolean;
    readonly sortOrder?: number;
    readonly disabledDate?: string;
}

/** Defines the get code lists response model. */
export interface IGetCodeListsResponse extends IEthosResponse<any> {
    /** A collection of code lists. */
    readonly codeLists: Array<ICodeList>;
}
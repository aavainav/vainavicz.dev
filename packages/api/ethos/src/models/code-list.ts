import { IEthosFlatRequest } from "./request";
import { IEthosFlatResponse } from "./response";

/** Defines the model for a code list, which contains a collection of code list values. */
export interface ICodeList {
    readonly id: number;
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
    readonly id: number;
    readonly codeListId: number;
    readonly name: string;
    readonly value: string;
    readonly parentCodeListValueId?: number;
    readonly disabled: boolean;
    readonly sortOrder?: number;
    readonly disabledDate?: string;
}

/** Defines the get code lists response model. */
export interface IGetCodeListsResponsePayload {
    /** A collection of code lists. */
    readonly codeLists: Array<ICodeList>;
    readonly lastUpdated?: number;
}

/** Defines the get code list values by id request model. */
export type IGetCodeListValuesByIdRequest = IEthosFlatRequest<IGetCodeListValuesByIdRequestPayload>;
/** Defines the get code list values by id request payload model. */
export interface IGetCodeListValuesByIdRequestPayload {
    /** The id of the code list to fetch the values for. */
    readonly codeListId: number;
    readonly lastUpdateDate?: number;
}

/** Defines the get code list values by id response model. */
export type IGetCodeListValuesByIdResponse = IEthosFlatResponse<IGetCodeListValuesByIdResponsePayload>;
/** Defines the get code list values by id response payload model. */
export interface IGetCodeListValuesByIdResponsePayload {
    /** A collection of code list values. */
    readonly codeListValues: Array<ICodeListValue>;
    /** The number of items in the code list value collection. */
    readonly codeListValuesCount: number;
}
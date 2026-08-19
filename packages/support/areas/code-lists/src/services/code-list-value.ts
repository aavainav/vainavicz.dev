import { createService, Singleton } from "@shrub/core";

export const ICodeListValueService = createService<ICodeListValueService>("area-code-list-value-service");

export interface ICodeListValueService {

}

@Singleton
export class CodeListValueService implements ICodeListValueService {
}
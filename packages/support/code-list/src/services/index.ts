import { createService, Singleton } from "@shrub/core";

export const ICodeListService = createService<ICodeListService>("support-code-list-service");

export interface ICodeListService {

}

@Singleton
export class CodeListService implements ICodeListService {
}
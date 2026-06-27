import { createService, Singleton } from "@shrub/core";

export const IGeneralService = createService<IGeneralService>("general-service");

export interface IGeneralService {

}

@Singleton
export class GeneralService implements IGeneralService {
}
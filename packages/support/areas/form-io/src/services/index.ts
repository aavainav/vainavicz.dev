import { createService, Singleton } from "@shrub/core";

export const IFormIOService = createService<IFormIOService>("area-form-io-service");

export interface IFormIOService {

}

@Singleton
export class FormIOService implements IFormIOService {
}
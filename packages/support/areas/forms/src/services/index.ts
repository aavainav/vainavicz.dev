import { createService, Singleton } from "@shrub/core";

export const IFormService = createService<IFormService>("area-form-service");

export interface IFormService {

}

@Singleton
export class FormService implements IFormService {
}
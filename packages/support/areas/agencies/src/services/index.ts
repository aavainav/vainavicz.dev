import { createService, Singleton } from "@shrub/core";

export const IAgencyService = createService<IAgencyService>("area-agency-service");

export interface IAgencyService {

}

@Singleton
export class AgencyService implements IAgencyService {
}
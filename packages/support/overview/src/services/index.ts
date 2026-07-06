import { createService, Singleton } from "@shrub/core";

export const IOverviewService = createService<IOverviewService>("support-overview-service");

export interface IOverviewService {

}

@Singleton
export class OverviewService implements IOverviewService {
}
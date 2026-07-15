import { createService, Singleton } from "@shrub/core";

export const IOverviewService = createService<IOverviewService>("area-overview-service");

export interface IOverviewService {

}

@Singleton
export class OverviewService implements IOverviewService {
}
import { createService, Singleton } from "@shrub/core";

export const IScionTabService = createService<IScionTabService>("area-report-scion-tab-service");

export interface IScionTabService {
}


@Singleton
export class ScionTabService implements IScionTabService {

}
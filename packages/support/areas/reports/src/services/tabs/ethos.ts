import { createService, Singleton } from "@shrub/core";

export const IEthosTabService = createService<IEthosTabService>("area-report-ethos-tab-service");

export interface IEthosTabService {
}

@Singleton
export class EthosTabService implements IEthosTabService {
    
}
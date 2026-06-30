import { createService, Singleton } from "@shrub/core";

export const IEthosService = createService<IEthosService>("support-ethos-service");

export interface IEthosService {

}

@Singleton
export class EthosService implements IEthosService {
}
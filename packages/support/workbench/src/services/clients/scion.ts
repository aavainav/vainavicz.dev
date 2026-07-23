import { createService, Transient } from "@shrub/core";

export const IScionClientService = createService<IScionClientService>("workbench-scion-client-service");

export interface IScionClientService {
}

@Transient
export class ScionClientService implements IScionClientService {
}
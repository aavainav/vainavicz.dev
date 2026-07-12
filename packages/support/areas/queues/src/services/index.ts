import { createService, Singleton } from "@shrub/core";

export const IQueueService = createService<IQueueService>("support-queue-service");

export interface IQueueService {

}

@Singleton
export class QueueService implements IQueueService {
}
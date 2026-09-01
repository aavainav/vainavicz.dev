import { createService, Singleton } from "@shrub/core";

export const IPublicContactOrWarningService = createService<IPublicContactOrWarningService>("forms-public-contact-or-warning-service");

export interface IPublicContactOrWarningService {
}

@Singleton
export class PublicContactOrWarningService implements IPublicContactOrWarningService {
}
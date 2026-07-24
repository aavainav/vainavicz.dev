import { createService, Singleton } from "@shrub/core";

export const ISessionService = createService<ISessionService>("workbench-session-service");

export interface ISessionService {
}

@Singleton
export class SessionService implements ISessionService {

}
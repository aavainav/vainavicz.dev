import { createService, Transient } from "@shrub/core";

export const ISessionService = createService<ISessionService>("workbench-session-service");

export interface ISessionService {
}

@Transient
export class SessionService implements ISessionService {

}
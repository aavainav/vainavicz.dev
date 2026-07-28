import { createService, Singleton } from "@shrub/core";

export const ILogoutService = createService<ILogoutService>("workbench-logout-service");

export interface ILogoutService {
}

@Singleton
export class LogoutService implements ILogoutService {
}
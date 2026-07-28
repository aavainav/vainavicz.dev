import { createService, Singleton } from "@shrub/core";

export const ILogoutService = createService<ILogoutService>("workbench-logout-service");

export interface ILogoutService {
    logout: () => Promise<void>;
}

@Singleton
export class LogoutService implements ILogoutService {
    async logout(): Promise<void> {
        
    }
}
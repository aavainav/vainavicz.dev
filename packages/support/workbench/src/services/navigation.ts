import { createService, Singleton } from "@shrub/core";

export const INavigationService = createService<INavigationService>("workbench-navigation-service");
export const INavigationRegistrationService = createService<INavigationRegistrationService>("workbench-navigation-registration-service");

export interface INavigationService {
    navigateTo(link: string | IWorkbenchLink): void;
}

export interface INavigationRegistrationService {
    registerRoute(route: IWorkbenchRouteConfig): void;
}

@Singleton
export class NavigationService implements INavigationService {

}
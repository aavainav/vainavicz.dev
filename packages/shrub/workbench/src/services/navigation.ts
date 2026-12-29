import { createService, Singleton } from "@shrub/core";
import { IEvent, EventEmitter } from "@common/event-emitter";
import { IReactRouterService } from "@common/react-router";

export const INavigationService = createService<INavigationService>("workbench-navigation-service");

/** Defines the service following where on the site the visitor is, and how they got there. */
export interface INavigationService {
    /** Whether a link opened the page, rather than the site starting at it, or the browser going back or forward to it. */
    readonly isFollowed: boolean;
    /** The name in the page's address, of the module it is about; none on any other page. */
    readonly module?: string;
    /** Raised with the page's address each time one opens, by a link or by going back or forward. */
    readonly onNavigated: IEvent<string>;
    /** The page's address on the site, as in `/module/<name>`. */
    readonly path: string;

    /** Loads the whole site again, at the page open, as the browser's own reload does. */
    reload: () => void;
}

/** Follows where the visitor is, read from the router, which has to be created first. */
@Singleton
export class NavigationService implements INavigationService {
    /** The router's key for the page open: each opening has its own, even of the same page. */
    private key: string;
    private readonly navigated = new EventEmitter<string>("navigated");

    constructor(
        @IReactRouterService private readonly routerService: IReactRouterService) {
        this.key = this.routerService.router.state.location.key;
        // the router says so as a page starts to open too, before the address has changed
        this.routerService.router.subscribe(({ location }) => {
            if (location.key !== this.key) {
                this.key = location.key;
                void this.navigated.emit(this.path);
            }
        });
    }

    get isFollowed(): boolean { return this.routerService.router.state.historyAction === "PUSH"; }

    get module(): string | undefined {
        const { matches } = this.routerService.router.state;
        return matches[matches.length - 1]?.params.name;
    }

    get onNavigated(): IEvent<string> { return this.navigated.event; }

    get path(): string { return this.routerService.router.state.location.pathname; }

    reload(): void {
        // a browser can remember that a chunk failed, and answer its next import() without asking for it again
        location.reload();
    }
}

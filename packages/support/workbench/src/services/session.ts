import { IEvent, EventEmitter } from "@common/event-emitter";
import { createService, Singleton, Transient } from "@shrub/core";

import { IWorkbenchOptions } from "../options";

/** @internal */
export const ISessionManager = createService<ISessionManager>("workbench-session-manager");
export const ISessionService = createService<ISessionService>("workbench-session-service");
export const ISessionStateService = createService<ISessionStateService>("workbench-session-state-service");

/** Defines a public service that provides access to the current user session. */
export interface ISessionService {
    /** An event that is raised when the session has changed. */
    readonly onSessionChanged: IEvent;
    /** The user session for the currently logged in user. */
    readonly currentSession?: IUserSession;
}

/** 
 * @internal
 * Handles managing the current user's session for a client. Note: the session manager
 * is used internally whereas the ISessionService is a wrapper intended to be exposed
 * publicly for other modules.
 */
export interface ISessionManager extends ISessionService {
    /** Gets the access token issued to the user and used when invoking the internal APIs. */
    readonly accessToken: string;
    /** Gets the current user session claims or throws if a user has not logged in. */
    readonly currentUser: IUserSession;
    /** True if the current request has been authenticated. */
    readonly isAuthenticated: boolean;
    /** Updates the access token saved in the current user session. */
    setAccessToken(accessToken: string): void;
    logout(): void;
}

/** Defines a service responsible for loading the session state for the current workbench instance. */
export interface ISessionStateService {
    load(): Promise<ISessionState>;
}

/** Defines the session state for the workbench. */
export interface ISessionState {
    readonly session: IUserSession;
}

/** Defines the state for the current user session. */
export interface IUserSession {
    readonly id: string;
    readonly userId: string;
    readonly roleId?: string;
    readonly email: string;
    readonly firstName?: string;
    readonly middleName?: string;
    readonly lastName?: string;
    readonly locale: string;
    readonly timeZone: string;
    readonly isSystemUser?: boolean;
}

/** @internal */
@Transient
export class SessionStorageStateService implements ISessionStateService {
    constructor(@IWorkbenchOptions private readonly options: IWorkbenchOptions) {
    }

    load(): Promise<ISessionState> {
        if (typeof window === "undefined") {
            throw new Error("Workbench currently not running in browser");
        }

        const key = this.options.sessionStateKey;
        const stateValue = sessionStorage.getItem(key);

        if (!stateValue) {
            throw new Error("Session state not found session storage.");
        }

        let state: ISessionState;
        try {
            state = JSON.parse(stateValue) as ISessionState;
        } catch (error) {
            throw new Error(`Failed to parse key "${key}" from sessionStorage: ${error}`);
        }

        if (!this.isUserSession(state.session)) {
            throw new Error("Invalid user found in session state");
        }

        return Promise.resolve(state);
    }

    private isUserSession(data: any): data is IUserSession {
        if (data) {
            if (!(<IUserSession>data).userId || !(<IUserSession>data).email ||
                !(<IUserSession>data).locale || !(<IUserSession>data).timeZone) {
                return false;
            }

            return true;
        }

        return false;
    }
}

/** @internal */
@Transient
export class SessionService implements ISessionService {
    constructor(@ISessionManager private readonly manager: ISessionManager) {
    }

    get onSessionChanged(): IEvent {
        return this.manager.onSessionChanged;
    }

    get currentSession(): IUserSession | undefined {
        return this.manager.currentSession;
    }
}

/** @internal */
@Singleton
export class SessionManager implements ISessionManager {
    private readonly sessionChanged = new EventEmitter("session-changed");
    private state?: ISessionState;

    constructor(
        @ISessionStateService private readonly stateService: ISessionStateService) {
    }

    get onSessionChanged(): IEvent {
        return this.sessionChanged.event;
    }

    get currentSession(): IUserSession | undefined {
        return this.state && this.state.session;
    }

    async loadSession(): Promise<void> {
        if (this.state) {
            return;
        }

        // TODO: need to handle failures trying to load session - instead of throwing errors redirect user back to login screen?
        this.state = await this.stateService.load();
        this.sessionChanged.emit();
    }

    logout(): void {
        // TODO: logout.
    }
}
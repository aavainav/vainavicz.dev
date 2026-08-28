import { IEvent, EventEmitter } from "@common/event-emitter";
import { createService, Singleton, Transient } from "@shrub/core";

import { IWorkbenchOptions } from "../options";

/** 
 * @internal
 * Handles managing the current user's session for a client. 
 * */
export type ISessionManager = ISessionManagerImplementation;
export const ISessionManager = createService<ISessionManager>("workbench-session-manager");
export const ISessionService = createService<ISessionService>("workbench-session-service");
export const ISessionStateService = createService<ISessionStateService>("workbench-session-state-service");

/** Defines a public service that provides access to the current user session. */
export interface ISessionService {
    /** An event that is raised when the session has changed. */
    readonly onSessionChanged: IEvent;
    /** The user session for the currently logged in user. */
    readonly currentSession?: IUserSession;
    /** Clears the current session for the user. */
    clearSession: () => Promise<void>;
    /** Creates a session based on the provided user session details. */
    createSession: (userSession: IUserSession) => Promise<void>;
}

interface ISessionManagerImplementation extends ISessionService {
    loadSession: () => Promise<void>;
    logout: () => void;
}

/** Defines a service responsible for loading and creating the session state for the current workbench instance. */
export interface ISessionStateService {
    /** A function for clearing the session from the user's session storage. */
    clearSession: () => Promise<void>;
    /** A function for trying to create the user session. */
    tryCreate: (userSession: IUserSession) => Promise<ISessionState | undefined>;
    /** A function for trying to load the user session. If it fails return undefined and let the router navigate back to login. */
    tryLoad: () => Promise<ISessionState | undefined>;
}
 
/** Defines the session state for the workbench. */
export interface ISessionState {
    readonly session: IUserSession;
}

/** Defines the state for the current user session. */
export interface IUserSession {
    readonly id: string;
    /** The jwt token returned from the ethos system used to allow access to the app. */
    readonly accessToken: string;
    readonly refreshToken: string;
    readonly applicationId: number;
    readonly userId: string;
    readonly agencyOri: string;
    readonly agencyName: string;
    readonly email: string;
    readonly firstName?: string;
    readonly middleName?: string;
    readonly lastName?: string;
    readonly fullName?: string;
    readonly roleIds?: Array<number>;
}

/** @internal */
@Transient
export class SessionStorageStateService implements ISessionStateService {
    constructor(@IWorkbenchOptions private readonly options: IWorkbenchOptions) {
    }

    async clearSession(): Promise<void> {
        sessionStorage.removeItem(this.options.sessionStateKey);
    }

    async tryCreate(userSession: IUserSession): Promise<ISessionState | undefined> {
        const state: ISessionState | undefined = {
            session: userSession
        }

        try {
            sessionStorage.setItem(this.options.sessionStateKey, JSON.stringify(state));
        } catch (error) {
            throw new Error("There was an error trying to create the user session.");
        }
        
        return Promise.resolve(state);
    }

    async tryLoad(): Promise<ISessionState | undefined> {
        if (typeof window === "undefined") {
            throw new Error("Workbench currently not running in browser");
        }

        const key = this.options.sessionStateKey;
        const stateValue = sessionStorage.getItem(key);

        // If a session was not found in the session storage, return and let the route guard navigate back to login.
        if (!stateValue) return Promise.resolve(undefined);

        let state: ISessionState;
        try {
            state = <ISessionState>JSON.parse(stateValue);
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
            if (!(<IUserSession>data).userId || !(<IUserSession>data).email) {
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

    async clearSession(): Promise<void> {
        await this.manager.clearSession();
    }

    async createSession(userSession: IUserSession): Promise<void> {
        await this.manager.createSession(userSession);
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

    async clearSession(): Promise<void> {
        await this.stateService.clearSession();
        // clear the user's session state.
        this.state = undefined;
        this.sessionChanged.emit();
    }

    async createSession(userSession: IUserSession): Promise<void> {
        this.state = await this.stateService.tryCreate(userSession);

        this.sessionChanged.emit();
    }

    async loadSession(): Promise<void> {
        if (this.state) {
            return;
        }

        // TODO: need to handle failures trying to load session - instead of throwing errors redirect user back to login screen?
        this.state = await this.stateService.tryLoad();
        this.sessionChanged.emit();
    }

    logout(): void {
        // TODO: logout.
    }
}
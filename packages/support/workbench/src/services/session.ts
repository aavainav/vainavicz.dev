import { IEvent, EventEmitter } from "@common/event-emitter";
import { createService, Singleton, Transient } from "@shrub/core";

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
    loadSession(): Promise<void>;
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
    readonly scopes: string[];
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